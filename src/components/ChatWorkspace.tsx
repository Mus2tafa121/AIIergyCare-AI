import {
  AlertTriangle,
  ArrowUp,
  BookOpen,
  RotateCcw,
  ShieldAlert,
  Square,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { QUICK_PROMPTS, UI_COPY, WELCOME_MESSAGE } from "../data/allergyData";
import { detectArabicText, type Language } from "../shared/safety";
import type { AppSection } from "./Header";
import { Logo } from "./Logo";
import { MarkdownContent } from "./MarkdownContent";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  isEmergency?: boolean;
  isError?: boolean;
}

interface ChatWorkspaceProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  messages: ChatMessage[];
  isStreaming: boolean;
  onSendMessage: (text: string) => void;
  onRetryMessage: (errorMessageId: string) => void;
  onStopStreaming: () => void;
  onClearChat: () => void;
  onOpenEmergency: () => void;
  onNavigateSection: (section: AppSection) => void;
}

export function ChatWorkspace({
  language,
  onChangeLanguage,
  messages,
  isStreaming,
  onSendMessage,
  onRetryMessage,
  onStopStreaming,
  onClearChat,
  onOpenEmergency,
  onNavigateSection,
}: ChatWorkspaceProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const copy = UI_COPY[language];
  const isAr = language === "ar";
  const hasUserMessages = messages.some((m) => m.role === "user");

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 144)}px`;
  }, [input]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;
    setInput("");
    onSendMessage(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[288px_minmax(0,1fr)] gap-6 items-start">
        {/* Left Clinical Reference Rail (Desktop) */}
        <aside className="hidden lg:flex flex-col gap-5 sticky top-22">
          {/* Language Switcher */}
          <div className="p-4 rounded-xl bg-[#F8FBFF] border border-[#DCE8F6] space-y-2.5">
            <p className="text-xs font-semibold text-[#0B2545]">
              {copy.languageLabel}
            </p>
            <div
              role="group"
              aria-label="Interface language"
              className="grid grid-cols-2 gap-1 p-1 bg-[#E6F0FA] rounded-lg"
            >
              <button
                type="button"
                onClick={() => onChangeLanguage("en")}
                className={`py-2 px-3 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  language === "en"
                    ? "bg-white text-[#0B2545] shadow-xs"
                    : "text-[#4A6583] hover:text-[#0B2545]"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage("ar")}
                className={`py-2 px-3 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  language === "ar"
                    ? "bg-white text-[#0B2545] shadow-xs"
                    : "text-[#4A6583] hover:text-[#0B2545]"
                }`}
              >
                العربية
              </button>
            </div>
          </div>

          {/* Quick Educational Topics */}
          <div className="p-4 rounded-xl bg-white border border-[#DCE8F6] space-y-3">
            <div>
              <h2 className="text-sm font-bold text-[#0B2545]">
                {copy.sidebarTitle}
              </h2>
              <p className="text-xs text-[#4A6583] mt-0.5 leading-relaxed">
                {copy.sidebarSubtitle}
              </p>
            </div>

            <div className="divide-y divide-[#EFF6FF]">
              {QUICK_PROMPTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={isStreaming}
                  onClick={() => onSendMessage(item.prompt[language])}
                  className="w-full text-start py-2.5 first:pt-1 last:pb-1 group disabled:opacity-50 cursor-pointer"
                >
                  <span className="block text-[11px] font-medium text-[#1D4ED8]">
                    {item.category[language]}
                  </span>
                  <span className="block text-sm font-medium text-[#0B2545] group-hover:text-[#1D4ED8] transition-colors mt-0.5 leading-snug">
                    {item.label[language]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Reference Guides & Safety Scope */}
          <div className="p-4 rounded-xl bg-[#F0F7FF] border border-[#BFDBFE] space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0B2545]">
              <BookOpen className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
              <span>{isAr ? "أدلة مرجعية" : "Reference Modules"}</span>
            </div>
            <div className="flex flex-col gap-1.5 text-sm">
              <button
                type="button"
                onClick={() => onNavigateSection("allergens")}
                className="text-start text-[#1E3A5F] hover:text-[#1D4ED8] font-medium transition-colors cursor-pointer py-1"
              >
                {copy.nav.allergens}
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection("symptoms")}
                className="text-start text-[#1E3A5F] hover:text-[#1D4ED8] font-medium transition-colors cursor-pointer py-1"
              >
                {copy.nav.symptoms}
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection("prevention")}
                className="text-start text-[#1E3A5F] hover:text-[#1D4ED8] font-medium transition-colors cursor-pointer py-1"
              >
                {copy.nav.prevention}
              </button>
            </div>
            <p className="pt-2 border-t border-[#BFDBFE] text-xs leading-relaxed text-[#334E68]">
              {copy.disclaimerLine}
            </p>
          </div>
        </aside>

        {/* Main Chat Focal Stage */}
        <section
          aria-label={isAr ? "محادثة المساعد التثقيفي" : "AllergyCare AI Chat"}
          className="flex flex-col rounded-xl border border-[#DCE8F6] bg-white overflow-hidden min-h-[calc(100vh-118px)] lg:h-[calc(100vh-118px)]"
        >
          {/* Workspace Toolbar */}
          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-[#DCE8F6] bg-[#F8FBFF]">
            <p className="text-xs font-medium text-[#4A6583] truncate">
              {copy.referencesLine}
            </p>

            <div className="flex items-center gap-2 shrink-0">
              {/* Mobile/Tablet Language Toggle */}
              <div
                role="group"
                aria-label="Language switch"
                className="lg:hidden flex items-center p-0.5 bg-[#E6F0FA] rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => onChangeLanguage("en")}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap cursor-pointer ${
                    language === "en"
                      ? "bg-white text-[#0B2545]"
                      : "text-[#4A6583]"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLanguage("ar")}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap cursor-pointer ${
                    language === "ar"
                      ? "bg-white text-[#0B2545]"
                      : "text-[#4A6583]"
                  }`}
                >
                  عربي
                </button>
              </div>

              {hasUserMessages && (
                <button
                  type="button"
                  onClick={onClearChat}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border border-[#CBD5E1] bg-white hover:bg-[#F0F7FF] text-xs font-semibold text-[#0B2545] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.clearChat}</span>
                </button>
              )}
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6">
            {/* Welcome Message Block */}
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center shrink-0 mt-0.5">
                <Logo className="w-6 h-6" />
              </div>
              <div className="space-y-2 flex-1">
                <p className="text-xs font-semibold text-[#0B2545]">
                  {copy.brand}
                </p>
                <div className="p-4 sm:p-5 rounded-xl bg-[#F8FBFF] border border-[#DCE8F6] text-[15px] sm:text-base leading-[1.65] text-[#0B2545]">
                  {WELCOME_MESSAGE[language]}
                </div>
              </div>
            </div>

            {/* Initial Quick-Start Questions (shown before first user turn) */}
            {!hasUserMessages && (
              <div className="ps-0 sm:ps-12 space-y-3 max-w-3xl">
                <p className="text-xs font-semibold text-[#4A6583]">
                  {copy.suggestedTitle}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {QUICK_PROMPTS.slice(0, 4).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSendMessage(item.prompt[language])}
                      className="text-start p-3.5 rounded-xl border border-[#DCE8F6] bg-white hover:bg-[#F0F7FF] hover:border-[#93C5FD] transition-colors cursor-pointer"
                    >
                      <span className="block text-[11px] font-semibold text-[#1D4ED8]">
                        {item.category[language]}
                      </span>
                      <span className="block text-sm font-medium text-[#0B2545] mt-1 leading-snug">
                        {item.label[language]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Conversation History */}
            {messages.map((msg, idx) => {
              const msgIsAr = detectArabicText(msg.content);
              const msgDir = msgIsAr ? "rtl" : "ltr";
              const isActivelyStreaming =
                isStreaming && idx === messages.length - 1 && msg.role === "assistant";

              if (msg.role === "user") {
                return (
                  <div
                    key={msg.id}
                    dir={msgDir}
                    className="flex justify-end"
                  >
                    <div className="max-w-[85%] sm:max-w-[75%] px-4 py-3 rounded-xl bg-[#0B2545] text-white text-[15px] leading-relaxed whitespace-pre-wrap">
                      {msg.content}
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={msg.id}
                  dir={msgDir}
                  className="flex items-start gap-3.5 max-w-3xl"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center shrink-0 mt-0.5">
                    <Logo className="w-6 h-6" />
                  </div>

                  <div className="flex-1 min-w-0 space-y-3">
                    <p className="text-xs font-semibold text-[#0B2545]">
                      {copy.brand}
                    </p>

                    {msg.isEmergency && (
                      <div
                        role="alert"
                        className="p-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626] space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-3 flex-wrap">
                          <div className="flex items-center gap-2 text-[#991B1B]">
                            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span className="text-xs font-bold tracking-wide">
                              {msgIsAr
                                ? UI_COPY.ar.emergencyBannerTitle
                                : UI_COPY.en.emergencyBannerTitle}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={onOpenEmergency}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                          >
                            <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {msgIsAr
                                ? UI_COPY.ar.openActionPlan
                                : UI_COPY.en.openActionPlan}
                            </span>
                          </button>
                        </div>
                        <p className="text-sm leading-relaxed text-[#7F1D1D]">
                          {msgIsAr
                            ? UI_COPY.ar.emergencyBannerBody
                            : UI_COPY.en.emergencyBannerBody}
                        </p>
                      </div>
                    )}

                    {msg.isError ? (
                      <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] space-y-3">
                        <p className="text-sm text-[#991B1B] leading-relaxed">
                          {msg.content}
                        </p>
                        <button
                          type="button"
                          disabled={isStreaming}
                          onClick={() => onRetryMessage(msg.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg bg-white border border-[#FCA5A5] hover:bg-[#FEF2F2] text-xs font-semibold text-[#991B1B] whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isAr ? "إعادة المحاولة" : "Retry"}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="p-4 sm:p-5 rounded-xl bg-[#F8FBFF] border border-[#DCE8F6]">
                        {msg.content ? (
                          <MarkdownContent content={msg.content} />
                        ) : isActivelyStreaming ? (
                          <p className="text-sm text-[#4A6583]">
                            {copy.sending}...
                          </p>
                        ) : (
                          <p className="text-sm text-[#4A6583]">
                            {isAr
                              ? "تم إيقاف الرد قبل اكتماله."
                              : "Response was stopped before completion."}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Area */}
          <div className="border-t border-[#DCE8F6] bg-white px-4 sm:px-6 py-3.5 space-y-2.5">
            <p className="text-[11px] sm:text-xs text-[#4A6583]">
              {copy.disclaimerLine}
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex items-end gap-2.5 p-2 rounded-xl border border-[#CBD5E1] bg-[#F8FBFF] focus-within:border-[#1D4ED8] focus-within:bg-white transition-colors"
            >
              <label htmlFor="allergycare-chat-input" className="sr-only">
                {copy.inputPlaceholder}
              </label>
              <textarea
                id="allergycare-chat-input"
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={copy.inputPlaceholder}
                dir="auto"
                className="flex-1 resize-none bg-transparent px-2 py-2 text-[15px] text-[#0B2545] placeholder:text-[#64748B] focus:outline-none max-h-36 leading-relaxed"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={onStopStreaming}
                  aria-label={copy.stop}
                  className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-lg bg-[#0B2545] hover:bg-[#133863] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>{copy.stop}</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label={copy.send}
                  className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:bg-[#CBD5E1] disabled:text-[#64748B] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowUp className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.send}</span>
                </button>
              )}
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
