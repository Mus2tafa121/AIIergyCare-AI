import { useCallback, useRef, useState } from "react";
import { AllergensView } from "./components/AllergensView";
import { ChatWorkspace, type ChatMessage } from "./components/ChatWorkspace";
import { EmergencyModal } from "./components/EmergencyModal";
import { Header, type AppSection } from "./components/Header";
import { PreventionView } from "./components/PreventionView";
import { SymptomsView } from "./components/SymptomsView";
import { detectEmergencySymptoms, type Language } from "./shared/safety";

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [activeSection, setActiveSection] = useState<AppSection>("assistant");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const handleStopStreaming = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
  }, []);

  const handleClearChat = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
    setMessages([]);
  }, []);

  const streamAssistantReply = useCallback(
    async (
      assistantId: string,
      conversationPayload: { role: "user" | "assistant"; content: string }[]
    ) => {
      setIsStreaming(true);
      const controller = new AbortController();
      abortControllerRef.current = controller;

      let receivedText = false;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: conversationPayload,
            language,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          let errText = `Server error (${response.status})`;
          try {
            const errJson = (await response.json()) as { error?: string };
            if (errJson?.error) errText = errJson.error;
          } catch {
            // Keep HTTP status fallback
          }
          throw new Error(errText);
        }

        if (!response.body) {
          throw new Error("Streaming response body is unavailable.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let sseBuffer = "";

        const processEventBlock = (rawEvent: string) => {
          const lines = rawEvent.split(/\r?\n/);
          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const jsonStr = line.slice(6).trim();
            if (!jsonStr) continue;

            const payload = JSON.parse(jsonStr) as {
              type: "meta" | "chunk" | "done" | "error";
              isEmergency?: boolean;
              text?: string;
              error?: string;
            };

            if (payload.type === "meta" && payload.isEmergency) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, isEmergency: true } : m
                )
              );
            } else if (payload.type === "chunk" && payload.text) {
              receivedText = true;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: m.content + payload.text }
                    : m
                )
              );
            } else if (payload.type === "error") {
              throw new Error(
                payload.error || "Unable to complete response."
              );
            }
          }
        };

        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            if (sseBuffer.trim()) {
              processEventBlock(sseBuffer);
            }
            break;
          }

          sseBuffer += decoder.decode(value, { stream: true });
          const events = sseBuffer.split(/\r?\n\r?\n/);
          sseBuffer = events.pop() ?? "";

          for (const rawEvent of events) {
            if (rawEvent.trim()) {
              processEventBlock(rawEvent);
            }
          }
        }

        if (!receivedText) {
          throw new Error(
            language === "ar"
              ? "لم يتم استلام رد من الخادم. يرجى المحاولة مرة أخرى."
              : "No response text was received from the assistant. Please try again."
          );
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === "AbortError") {
          if (!receivedText) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      content:
                        language === "ar"
                          ? "تم إيقاف المحادثة قبل وصول الرد."
                          : "Response stopped before completion.",
                      isError: true,
                    }
                  : m
              )
            );
          }
          return;
        }
        const errorMessage =
          err instanceof Error
            ? err.message
            : "An unexpected error occurred while contacting AllergyCare AI.";

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content: errorMessage,
                  isError: true,
                }
              : m
          )
        );
      } finally {
        abortControllerRef.current = null;
        setIsStreaming(false);
      }
    },
    [language]
  );

  const handleSendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || isStreaming) return;

      setActiveSection("assistant");

      const clientEmergency = detectEmergencySymptoms(text);
      const userMsg: ChatMessage = {
        id: createId(),
        role: "user",
        content: text,
      };
      const assistantId = createId();
      const placeholderAssistant: ChatMessage = {
        id: assistantId,
        role: "assistant",
        content: "",
        isEmergency: clientEmergency,
      };

      const conversationPayload = [...messages, userMsg]
        .filter((m) => !m.isError && m.content.trim().length > 0)
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      setMessages((prev) => [...prev, userMsg, placeholderAssistant]);
      await streamAssistantReply(assistantId, conversationPayload);
    },
    [isStreaming, messages, streamAssistantReply]
  );

  const handleRetryMessage = useCallback(
    async (errorMessageId: string) => {
      if (isStreaming) return;
      const errIdx = messages.findIndex((m) => m.id === errorMessageId);
      if (errIdx <= 0) return;

      const historyUpToPrompt = messages
        .slice(0, errIdx)
        .filter((m) => !m.isError && m.content.trim().length > 0);

      const lastUser = [...historyUpToPrompt]
        .reverse()
        .find((m) => m.role === "user");
      if (!lastUser) return;

      const clientEmergency = detectEmergencySymptoms(lastUser.content);
      const newAssistantId = createId();

      setMessages((prev) =>
        prev.map((m) =>
          m.id === errorMessageId
            ? {
                id: newAssistantId,
                role: "assistant",
                content: "",
                isEmergency: clientEmergency,
                isError: false,
              }
            : m
        )
      );

      await streamAssistantReply(
        newAssistantId,
        historyUpToPrompt.map((m) => ({ role: m.role, content: m.content }))
      );
    },
    [isStreaming, messages, streamAssistantReply]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B2545]">
      <Header
        language={language}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onOpenEmergency={() => setEmergencyModalOpen(true)}
      />

      <main className="flex-1">
        {activeSection === "assistant" && (
          <ChatWorkspace
            language={language}
            onChangeLanguage={setLanguage}
            messages={messages}
            isStreaming={isStreaming}
            onSendMessage={handleSendMessage}
            onRetryMessage={handleRetryMessage}
            onStopStreaming={handleStopStreaming}
            onClearChat={handleClearChat}
            onOpenEmergency={() => setEmergencyModalOpen(true)}
            onNavigateSection={setActiveSection}
          />
        )}

        {activeSection === "allergens" && (
          <AllergensView
            language={language}
            onAskQuestion={handleSendMessage}
          />
        )}

        {activeSection === "symptoms" && (
          <SymptomsView
            language={language}
            onAskQuestion={handleSendMessage}
            onOpenEmergency={() => setEmergencyModalOpen(true)}
          />
        )}

        {activeSection === "prevention" && (
          <PreventionView
            language={language}
            onAskQuestion={handleSendMessage}
          />
        )}
      </main>

      <EmergencyModal
        isOpen={emergencyModalOpen}
        language={language}
        onClose={() => setEmergencyModalOpen(false)}
      />
    </div>
  );
}
