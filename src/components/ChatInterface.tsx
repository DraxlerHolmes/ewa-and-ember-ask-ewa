"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Clock,
  Flame,
  MapPin,
  Phone,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import type { MenuItem } from "@/lib/menu";
import { MessageBubble, type ChatMessage } from "./MessageBubble";
import { StarterChips } from "./StarterChips";

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Welcome to **Ewa & Ember** in Peckham! I'm **Ask Ewa**, Mama Funmi's kitchen assistant.\n\nAsk me about today's live menu, prices (£), evening-only dishes, sold-out items, opening hours, or custom event catering.",
};

interface MenuSummaryState {
  status: "loading" | "ready" | "error";
  items: MenuItem[];
  soldOutCount: number;
  eveningOnlyCount: number;
}

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastUserPrompt, setLastUserPrompt] = useState<string | null>(null);
  const [showMenuDrawer, setShowMenuDrawer] = useState(false);

  const [menuState, setMenuState] = useState<MenuSummaryState>({
    status: "loading",
    items: [],
    soldOutCount: 0,
    eveningOnlyCount: 0,
  });

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/menu", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("Menu unavailable");
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        setMenuState({
          status: "ready",
          items: Array.isArray(data.items) ? data.items : [],
          soldOutCount: Number(data.soldOutCount ?? 0),
          eveningOnlyCount: Number(data.eveningOnlyCount ?? 0),
        });
      })
      .catch(() => {
        if (!active) return;
        setMenuState({
          status: "error",
          items: [],
          soldOutCount: 0,
          eveningOnlyCount: 0,
        });
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isLoading]);

  async function requestReply(history: ChatMessage[]) {
    setIsLoading(true);
    try {
      const apiMessages = history
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setErrorMsg(
          data.error ??
            "Ask Ewa could not respond right now. Please try again or WhatsApp Mama Funmi on 020 7946 0123."
        );
        return;
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setErrorMsg(
        "Network error reaching Ask Ewa. Please check your connection or WhatsApp Mama Funmi on 020 7946 0123."
      );
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    setLastUserPrompt(trimmed);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    await requestReply(nextHistory);
  }

  function handleRetry() {
    if (!lastUserPrompt || isLoading) return;
    setErrorMsg(null);
    void requestReply(messages);
  }

  function handleReset() {
    setMessages([WELCOME_MESSAGE]);
    setErrorMsg(null);
    setLastUserPrompt(null);
    setInput("");
    inputRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  }

  const hasConversation = messages.length > 1;

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[320px_1fr] lg:py-8">
      {/* Left Context Rail: Brand Story, Live Supabase Sync Status & Verified Info */}
      <aside className="space-y-4">
        <div className="rounded-2xl border border-[#1F5135]/15 bg-[#1F5135] p-5 text-[#FFF6E9] shadow-sm">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E8732A]/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FFB484]">
            <Sparkles className="h-3 w-3 text-[#E8732A]" aria-hidden="true" />
            <span>Mama Funmi&apos;s Kitchen</span>
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold leading-tight text-[#FFF6E9] sm:text-3xl">
            Ask Ewa
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#FFF6E9]/85">
            Instant answers grounded in our live Peckham kitchen menu — real
            prices in £, evening grill specials, and today&apos;s stock.
          </p>

          {/* Live Supabase Menu Status */}
          <div className="mt-4 rounded-xl border border-[#FFF6E9]/15 bg-[#143723]/70 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#FFF6E9]/80">
                Live Kitchen Menu
              </span>
              {menuState.status === "ready" ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9DE2B8]">
                  <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
                  Synced ({menuState.items.length} dishes)
                </span>
              ) : menuState.status === "loading" ? (
                <span className="text-xs text-[#FFF6E9]/70">Connecting…</span>
              ) : (
                <span className="text-xs font-medium text-[#FFB484]">
                  Awaiting live sync
                </span>
              )}
            </div>

            {menuState.status === "ready" && (
              <div className="mt-2.5 flex flex-wrap gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8732A]/20 px-2.5 py-0.5 text-[#FFD3B6]">
                  <Flame className="h-3 w-3 text-[#E8732A]" aria-hidden="true" />
                  {menuState.eveningOnlyCount} evening-only
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF6E9]/10 px-2.5 py-0.5 text-[#FFF6E9]/85">
                  {menuState.soldOutCount} sold out
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowMenuDrawer((v) => !v)}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#FFF6E9]/20 bg-[#FFF6E9]/10 px-3 py-1.5 text-xs font-medium text-[#FFF6E9] transition-colors hover:bg-[#FFF6E9]/20 cursor-pointer"
            >
              <UtensilsCrossed className="h-3.5 w-3.5 text-[#E8732A]" aria-hidden="true" />
              <span>{showMenuDrawer ? "Hide Live Menu" : "Peek Live Menu"}</span>
            </button>
          </div>
        </div>

        {/* Optional expandable live menu peek */}
        {showMenuDrawer && (
          <div className="rounded-2xl border border-[#1F5135]/15 bg-[#FFFDF9] p-4 shadow-xs">
            <h2 className="font-display text-base font-bold text-[#1F5135]">
              Today&apos;s Supabase Menu
            </h2>
            {menuState.status === "ready" && menuState.items.length > 0 ? (
              <ul className="mt-3 max-h-72 space-y-2.5 overflow-y-auto pr-1 ewa-scroll">
                {menuState.items.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl border border-[#1F5135]/10 bg-[#FFF6E9]/60 p-2.5 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-[#143723]">
                        {item.name}
                      </span>
                      <span className="shrink-0 font-semibold text-[#1F5135]">
                        £{item.price.toFixed(2)}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      <span className="text-[11px] text-[#525952]">
                        {item.category}
                      </span>
                      {item.is_evening_only && (
                        <span className="rounded-full bg-[#E8732A]/15 px-2 py-0.5 text-[10px] font-semibold text-[#C95B17]">
                          Evening Only
                        </span>
                      )}
                      {item.is_sold_out && (
                        <span className="rounded-full bg-[#1E241F]/10 px-2 py-0.5 text-[10px] font-semibold text-[#9B2C2C]">
                          Sold Out
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-[#525952]">
                Live menu preview requires a connected Supabase project in{" "}
                <code className="rounded bg-[#1F5135]/10 px-1 py-0.5">
                  .env.local
                </code>
                .
              </p>
            )}
          </div>
        )}

        {/* Verified Business Facts Card */}
        <div className="rounded-2xl border border-[#1F5135]/15 bg-[#FFFDF9] p-4 shadow-xs space-y-3">
          <h2 className="font-display text-base font-bold text-[#1F5135]">
            Visit or Message Us
          </h2>
          <div className="space-y-2 text-xs text-[#1E241F]">
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E8732A]" aria-hidden="true" />
              <span>Peckham, London</span>
            </p>
            <p className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E8732A]" aria-hidden="true" />
              <span>
                Mon–Sat: 8am–10pm
                <br />
                Sun: 12pm–9pm
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#E8732A]" aria-hidden="true" />
              <a
                href="tel:02079460123"
                className="font-medium text-[#1F5135] hover:text-[#E8732A]"
              >
                020 7946 0123 (WhatsApp / Phone)
              </a>
            </p>
          </div>
          <Link
            href="/catering"
            className="flex items-center justify-between rounded-xl border border-[#E8732A]/35 bg-[#FFF6E9] px-3.5 py-2.5 text-xs font-semibold text-[#C95B17] transition-colors hover:bg-[#E8732A] hover:text-[#FFF6E9]"
          >
            <span>Planning an event? Custom Catering</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </aside>

      {/* Main Interactive Chat Instrument */}
      <section
        aria-label="Ask Ewa AI Assistant Chat"
        className="flex min-h-[600px] max-h-[780px] flex-col overflow-hidden rounded-2xl border border-[#1F5135]/18 bg-[#FFFDF9] shadow-md"
      >
        {/* Chat Panel Header */}
        <div className="flex items-center justify-between border-b border-[#1F5135]/12 bg-[#FFF6E9]/85 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#E8732A] ring-4 ring-[#E8732A]/20" />
            <div>
              <h2 className="font-display text-base font-bold text-[#1F5135] sm:text-lg">
                Chat with Ask Ewa
              </h2>
              <p className="text-[11px] text-[#525952]">
                Strictly grounded in live Supabase menu data · No guesswork
              </p>
            </div>
          </div>

          {hasConversation && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#1F5135]/20 bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-[#1F5135] transition-colors hover:border-[#E8732A] hover:text-[#C95B17] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>New Chat</span>
            </button>
          )}
        </div>

        {/* Scrollable Message Thread */}
        <div
          ref={scrollContainerRef}
          className="flex-1 space-y-4 overflow-y-auto bg-[#FFF6E9]/45 px-4 py-5 sm:px-6 ewa-scroll"
        >
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}

          {/* Prominent Starter Prompt Chips before first user message */}
          {!hasConversation && (
            <div className="pt-2">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#525952]">
                Try asking Ewa:
              </p>
              <StarterChips
                onSelect={(prompt) => void sendMessage(prompt)}
                disabled={isLoading}
              />
            </div>
          )}

          {/* Typing / Loading Indicator */}
          {isLoading && (
            <div className="flex items-start gap-3">
              <div
                className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E8732A]/40 bg-[#FCE8DA] text-xs font-bold text-[#C95B17]"
                aria-hidden="true"
              >
                E
              </div>
              <div className="rounded-2xl rounded-tl-sm border border-[#1F5135]/15 bg-[#FFFDF9] px-4 py-3 shadow-xs">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#E8732A] [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#E8732A] [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#E8732A]" />
                  <span className="ml-2 text-xs text-[#525952]">
                    Checking Mama Funmi&apos;s live menu…
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Error Banner with Retry */}
          {errorMsg && (
            <div
              role="alert"
              className="flex flex-col gap-2 rounded-xl border border-[#E8732A]/40 bg-[#FCE8DA]/70 p-3.5 text-xs text-[#1E241F] sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-2">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C95B17]"
                  aria-hidden="true"
                />
                <span>{errorMsg}</span>
              </div>
              {lastUserPrompt && (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-[#1F5135] px-3 py-1.5 font-medium text-[#FFF6E9] hover:bg-[#143723] cursor-pointer sm:self-auto"
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  <span>Retry</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Compact Quick Chips after conversation begins */}
        {hasConversation && (
          <div className="border-t border-[#1F5135]/10 bg-[#FFF6E9]/70 px-4 py-2 sm:px-6">
            <StarterChips
              onSelect={(prompt) => void sendMessage(prompt)}
              disabled={isLoading}
              compact
            />
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="border-t border-[#1F5135]/15 bg-[#FFFDF9] p-3.5 sm:p-4"
        >
          <div className="flex items-end gap-2.5 rounded-2xl border border-[#1F5135]/20 bg-[#FFF6E9]/60 p-2 focus-within:border-[#E8732A] focus-within:ring-2 focus-within:ring-[#E8732A]/20">
            <label htmlFor="ask-ewa-input" className="sr-only">
              Ask Ewa a question about the menu, prices, hours, or catering
            </label>
            <textarea
              id="ask-ewa-input"
              ref={inputRef}
              rows={1}
              maxLength={600}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              placeholder="Ask about evening dishes, prices (£), hours, or catering…"
              className="max-h-28 min-h-[40px] flex-1 resize-none bg-transparent px-2.5 py-2 text-sm text-[#1E241F] placeholder:text-[#525952]/75 focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || input.trim().length === 0}
              aria-label="Send message"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#E8732A] px-4 text-sm font-semibold text-[#FFF6E9] shadow-xs transition-colors hover:bg-[#C95B17] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              <span className="hidden sm:inline">Send</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-1.5 flex items-center justify-between px-1 text-[11px] text-[#525952]">
            <span>Press Enter to send · Shift+Enter for new line</span>
            <span>{input.length}/600</span>
          </div>
        </form>
      </section>
    </div>
  );
}
