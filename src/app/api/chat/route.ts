import { NextResponse } from "next/server";
import { fetchLiveMenu, formatMenuForPrompt } from "@/lib/menu";
import { BUSINESS_FACTS, buildSystemInstruction } from "@/lib/prompts";

export const dynamic = "force-dynamic";

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestBody {
  messages?: unknown;
}

const MAX_HISTORY_MESSAGES = 10;
const MAX_USER_MESSAGE_CHARS = 600;
const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";

function sanitizeMessages(raw: unknown): IncomingMessage[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw
    .filter((item): item is { role: unknown; content: unknown } => {
      return typeof item === "object" && item !== null;
    })
    .filter((item) => item.role === "user" || item.role === "assistant")
    .map((item) => ({
      role: item.role as "user" | "assistant",
      content:
        typeof item.content === "string"
          ? item.content.trim().slice(0, MAX_USER_MESSAGE_CHARS)
          : "",
    }))
    .filter((item) => item.content.length > 0)
    .slice(-MAX_HISTORY_MESSAGES);
}

interface GeminiResponsePayload {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
    finishReason?: string;
  }>;
  error?: {
    code?: number;
    message?: string;
    status?: string;
  };
}

export async function POST(request: Request) {
  let body: ChatRequestBody;
  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const messages = sanitizeMessages(body.messages);
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json(
      { error: "Please enter a question for Ask Ewa." },
      { status: 400 }
    );
  }

  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (!geminiApiKey) {
    return NextResponse.json(
      {
        error: `Ask Ewa is not configured yet (missing GEMINI_API_KEY). For live menu or catering enquiries, please WhatsApp or call Mama Funmi on ${BUSINESS_FACTS.phone}.`,
      },
      { status: 503 }
    );
  }

  // 1. Fetch live menu_items from Supabase so every response is strictly grounded.
  let menuContext: string;
  let menuCount = 0;
  try {
    const liveMenu = await fetchLiveMenu();
    menuCount = liveMenu.length;
    menuContext = formatMenuForPrompt(liveMenu);
  } catch (err) {
    console.error("Ask Ewa Supabase grounding error:", err);
    return NextResponse.json(
      {
        error: `We couldn't reach our live kitchen menu right now, so I won't guess dishes or prices. Please try again shortly or WhatsApp Mama Funmi on ${BUSINESS_FACTS.phone}.`,
      },
      { status: 503 }
    );
  }

  // 2. Call Google Gemini Free-Tier API strictly on the server.
  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;
  const systemInstruction = buildSystemInstruction(menuContext);

  const geminiContents = messages.map((msg) => ({
    role: msg.role === "assistant" ? "model" : "user",
    parts: [{ text: msg.content }],
  }));

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent`;

    const requestBody = JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemInstruction }],
      },
      contents: geminiContents,
      generationConfig: {
        temperature: 0.2,
        topP: 0.9,
        maxOutputTokens: 700,
      },
    });

    const callGemini = () =>
      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": geminiApiKey,
        },
        body: requestBody,
        cache: "no-store",
      });

    let geminiRes = await callGemini();
    if (geminiRes.status === 503) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      geminiRes = await callGemini();
    }

    const payload = (await geminiRes.json()) as GeminiResponsePayload;

    if (!geminiRes.ok) {
      console.error("Gemini API error:", geminiRes.status, payload.error);
      if (geminiRes.status === 429) {
        return NextResponse.json(
          {
            error: `Ask Ewa is experiencing high demand on the free-tier AI limit right now. Please wait a moment and try again, or WhatsApp Mama Funmi on ${BUSINESS_FACTS.phone}.`,
          },
          { status: 429 }
        );
      }
      return NextResponse.json(
        {
          error: `Ask Ewa couldn't complete your request right now. Please try again or contact Mama Funmi on ${BUSINESS_FACTS.phone}.`,
        },
        { status: 502 }
      );
    }

    const replyText =
      payload.candidates?.[0]?.content?.parts
        ?.map((part) => part.text ?? "")
        .join("")
        .trim() ?? "";

    if (!replyText) {
      return NextResponse.json(
        {
          error: `I couldn't generate a response for that question. Please try rephrasing, or contact Mama Funmi on ${BUSINESS_FACTS.phone}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      reply: replyText,
      groundedItemCount: menuCount,
    });
  } catch (err) {
    console.error("Ask Ewa Gemini network error:", err);
    return NextResponse.json(
      {
        error: `Unable to reach the AI assistant right now. Please call or WhatsApp Mama Funmi on ${BUSINESS_FACTS.phone}.`,
      },
      { status: 502 }
    );
  }
}
