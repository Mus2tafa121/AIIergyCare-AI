import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import {
  detectEmergencySymptoms,
  SYSTEM_INSTRUCTION,
  type ChatTurn,
  type Language,
} from "./src/shared/safety.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGenAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment secrets.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function normalizeContents(turns: ChatTurn[]) {
  const normalized: { role: "user" | "model"; parts: { text: string }[] }[] = [];
  for (const turn of turns) {
    const role: "user" | "model" = turn.role === "assistant" ? "model" : "user";
    const text = turn.content.trim();
    if (!text) continue;
    const prev = normalized[normalized.length - 1];
    if (prev && prev.role === role) {
      prev.parts[0].text += `\n\n${text}`;
    } else {
      normalized.push({ role, parts: [{ text }] });
    }
  }
  return normalized;
}

function extractStatusCode(err: unknown): number {
  if (typeof (err as { status?: unknown })?.status === "number") {
    return (err as { status: number }).status;
  }
  const msg = err instanceof Error ? err.message : String(err ?? "");
  if (/\b503\b|UNAVAILABLE|Service Unavailable/i.test(msg)) return 503;
  if (/\b429\b|RESOURCE_EXHAUSTED/i.test(msg)) return 429;
  if (/\b403\b|PERMISSION_DENIED/i.test(msg)) return 403;
  if (/\b400\b|INVALID_ARGUMENT|API_KEY_INVALID/i.test(msg)) return 400;
  if (/\b404\b|NOT_FOUND/i.test(msg)) return 404;
  return 500;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "AllergyCare AI",
      configured: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const body = req.body as {
        messages?: ChatTurn[];
        language?: Language;
      };

      const messages = Array.isArray(body?.messages) ? body.messages : [];
      const language: Language = body?.language === "ar" ? "ar" : "en";

      const validMessages = messages.filter(
        (m) =>
          m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0
      );

      const latestUserMessage = [...validMessages]
        .reverse()
        .find((m) => m.role === "user");

      if (!latestUserMessage) {
        res.status(400).json({
          error: "A user message is required.",
        });
        return;
      }

      const preDetectedEmergency = detectEmergencySymptoms(latestUserMessage.content);
      const ai = getGenAIClient();
      const contents = normalizeContents(validMessages);

      const languageHint =
        language === "ar"
          ? "The user's interface is set to Arabic. Match the language of their latest message (Arabic if Arabic, English if English)."
          : "The user's interface is set to English. Match the language of their latest message (Arabic if Arabic, English if English).";

      const emergencyDirective = preDetectedEmergency
        ? "\n\nCRITICAL OVERRIDE: The user's latest message mentions potential severe allergic or anaphylaxis symptoms. Immediately begin with [EMERGENCY_ALERT] and provide urgent emergency guidance only—instructing them to seek emergency medical services immediately and use prescribed epinephrine according to their emergency action plan without delaying treatment to continue chatting."
        : "";

      const fullSystemInstruction = `${SYSTEM_INSTRUCTION}\n\n${languageHint}${emergencyDirective}`;

      res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-transform");
      res.setHeader("Connection", "keep-alive");
      res.flushHeaders?.();

      const sendEvent = (payload: Record<string, unknown>) => {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      };

      if (preDetectedEmergency) {
        sendEvent({ type: "meta", isEmergency: true });
      }

      const candidates: {
        model: string;
        thinkingLevel?: ThinkingLevel;
      }[] = [
        { model: "gemini-4-hydrogen", thinkingLevel: ThinkingLevel.LOW },
        { model: "gemini-4-hydrogen", thinkingLevel: ThinkingLevel.LOW },
        { model: "gemini-3.1-flash-lite" },
        { model: "gemini-3.1-flash-lite" },
      ];

      let deliveredAnyChunk = false;
      let lastError: unknown = null;

      for (let i = 0; i < candidates.length; i++) {
        const candidate = candidates[i];
        try {
          const stream = await ai.models.generateContentStream({
            model: candidate.model,
            contents,
            config: {
              systemInstruction: fullSystemInstruction,
              ...(candidate.thinkingLevel
                ? { thinkingConfig: { thinkingLevel: candidate.thinkingLevel } }
                : {}),
            },
          });

          let buffer = "";
          let checkedAlertPrefix = false;

          for await (const chunk of stream) {
            const text = chunk.text ?? "";
            if (!text) continue;

            if (!checkedAlertPrefix) {
              buffer += text;
              if (buffer.includes("[EMERGENCY_ALERT]")) {
                sendEvent({ type: "meta", isEmergency: true });
                const cleaned = buffer
                  .replace("[EMERGENCY_ALERT]", "")
                  .replace(/^\s+/, "");
                if (cleaned) {
                  deliveredAnyChunk = true;
                  sendEvent({ type: "chunk", text: cleaned });
                }
                buffer = "";
                checkedAlertPrefix = true;
              } else if (buffer.length >= 24 || buffer.includes("\n")) {
                checkedAlertPrefix = true;
                deliveredAnyChunk = true;
                sendEvent({ type: "chunk", text: buffer });
                buffer = "";
              }
            } else {
              deliveredAnyChunk = true;
              sendEvent({ type: "chunk", text });
            }
          }

          if (buffer) {
            if (buffer.includes("[EMERGENCY_ALERT]")) {
              sendEvent({ type: "meta", isEmergency: true });
            }
            const cleaned = buffer
              .replace("[EMERGENCY_ALERT]", "")
              .replace(/^\s+/, "");
            if (cleaned) {
              deliveredAnyChunk = true;
              sendEvent({ type: "chunk", text: cleaned });
            }
          }

          if (!deliveredAnyChunk) {
            throw new Error("Model returned an empty response.");
          }

          sendEvent({ type: "done" });
          res.end();
          return;
        } catch (err: unknown) {
          lastError = err;
          if (deliveredAnyChunk) {
            throw err;
          }
          const status = extractStatusCode(err);
          const canRetryOrFallback =
            status === 503 || status === 429 || status === 404 || status === 500;
          if (!canRetryOrFallback || i === candidates.length - 1) {
            throw err;
          }
          const backoffMs = 500 * Math.pow(2, i);
          await new Promise((resolve) => setTimeout(resolve, backoffMs));
        }
      }

      throw lastError ?? new Error("Unable to generate AI response.");
    } catch (err: unknown) {
      let message =
        err instanceof Error
          ? err.message
          : "Failed to generate medical educational response.";
      const status = extractStatusCode(err);

      if (status === 503) {
        message =
          "The AI medical assistant is experiencing temporary high demand. Please try again in a moment.";
      } else if (status === 429) {
        message =
          "Rate limit reached on the AI service. Please wait a moment and retry, or check your API key quota in Settings > Secrets.";
      } else if (status === 400 || status === 403) {
        message =
          "Unable to authenticate with the AI service. Please verify your GEMINI_API_KEY in Settings > Secrets.";
      }

      if (!res.headersSent) {
        res.status(status >= 400 && status < 600 ? status : 500).json({
          error: message,
        });
      } else {
        res.write(`data: ${JSON.stringify({ type: "error", error: message })}\n\n`);
        res.end();
      }
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== "true",
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AllergyCare AI server running on http://localhost:${PORT}`);
  });
}

startServer();
