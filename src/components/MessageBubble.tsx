"use client";

import React from "react";
import Link from "next/link";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Match markdown links to /catering, bold (**...**), italic (*...*), bare /catering, or 020 7946 0123
  const tokenRegex =
    /(\[[^\]]+\]\(\/catering\)|\*\*[^*]+\*\*|\*[^*]+\*|\/catering|020\s?7946\s?0123)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    const mdLinkMatch = part.match(/^\[([^\]]+)\]\(\/catering\)$/);
    if (mdLinkMatch) {
      return (
        <Link
          key={index}
          href="/catering"
          className="font-semibold text-[#C95B17] underline decoration-[#E8732A]/60 underline-offset-2 hover:text-[#1F5135]"
        >
          {mdLinkMatch[1]}
        </Link>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-[#143723]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={index} className="italic text-[#3A433B]">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part === "/catering") {
      return (
        <Link
          key={index}
          href="/catering"
          className="font-semibold text-[#C95B17] underline decoration-[#E8732A]/60 underline-offset-2 hover:text-[#1F5135]"
        >
          Catering page
        </Link>
      );
    }
    if (/^020\s?7946\s?0123$/.test(part)) {
      return (
        <a
          key={index}
          href="tel:02079460123"
          className="font-semibold text-[#1F5135] underline decoration-[#1F5135]/40 underline-offset-2 hover:text-[#C95B17]"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

function FormattedAssistantText({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul
        key={`${keyPrefix}-list`}
        className="my-2 space-y-1.5 pl-4 text-sm leading-relaxed text-[#1E241F]"
      >
        {listItems.map((item, idx) => (
          <li key={idx} className="relative pl-3">
            <span
              className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-[#E8732A]"
              aria-hidden="true"
            />
            <span>{renderInlineFormatting(item)}</span>
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (/^[-*•]\s+/.test(trimmed)) {
      listItems.push(trimmed.replace(/^[-*•]\s+/, ""));
    } else {
      flushList(`line-${idx}`);
      if (trimmed.length === 0) {
        // Skip empty gap inside blocks; paragraph spacing handles separation
      } else {
        blocks.push(
          <p key={`p-${idx}`} className="text-sm leading-relaxed text-[#1E241F]">
            {renderInlineFormatting(trimmed)}
          </p>
        );
      }
    }
  });

  flushList("end");

  return <div className="space-y-2">{blocks}</div>;
}

export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#1F5135] px-4 py-3 text-sm leading-relaxed text-[#FFF6E9] shadow-sm sm:max-w-[78%]">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E8732A]/40 bg-[#FCE8DA] text-xs font-bold text-[#C95B17]"
        aria-hidden="true"
      >
        E
      </div>
      <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-[#1F5135]/15 bg-[#FFFDF9] px-4 py-3.5 shadow-xs sm:max-w-[82%]">
        <div className="mb-1 flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1F5135]">
            Ask Ewa
          </span>
          <span className="h-1 w-1 rounded-full bg-[#E8732A]" aria-hidden="true" />
          <span className="text-[11px] text-[#525952]">Verified Kitchen Info</span>
        </div>
        <FormattedAssistantText content={message.content} />
      </div>
    </div>
  );
}
