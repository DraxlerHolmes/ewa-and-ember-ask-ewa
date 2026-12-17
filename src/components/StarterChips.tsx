"use client";

import { Flame, Clock, UtensilsCrossed, Users, AlertCircle } from "lucide-react";

export interface StarterPrompt {
  id: string;
  label: string;
  prompt: string;
  icon: "flame" | "utensils" | "alert" | "clock" | "users";
}

export const STARTER_PROMPTS: StarterPrompt[] = [
  {
    id: "evening",
    label: "Evening dishes (Suya, Catfish, Asun)",
    prompt:
      "What evening-only dishes do you serve — like Suya, Grilled catfish, or Asun?",
    icon: "flame",
  },
  {
    id: "prices",
    label: "Menu & prices (£)",
    prompt: "What dishes are on the menu right now and what are the prices?",
    icon: "utensils",
  },
  {
    id: "soldout",
    label: "Anything sold out today?",
    prompt: "Is anything currently sold out today?",
    icon: "alert",
  },
  {
    id: "hours",
    label: "Opening hours & Peckham",
    prompt: "What are your opening hours and where in Peckham are you?",
    icon: "clock",
  },
  {
    id: "catering",
    label: "Event catering quote",
    prompt: "Can you cater an event for 40 guests and how much does it cost?",
    icon: "users",
  },
];

function ChipIcon({ icon }: { icon: StarterPrompt["icon"] }) {
  const cls = "h-3.5 w-3.5 shrink-0 text-[#E8732A]";
  switch (icon) {
    case "flame":
      return <Flame className={cls} aria-hidden="true" />;
    case "utensils":
      return <UtensilsCrossed className={cls} aria-hidden="true" />;
    case "alert":
      return <AlertCircle className={cls} aria-hidden="true" />;
    case "clock":
      return <Clock className={cls} aria-hidden="true" />;
    case "users":
      return <Users className={cls} aria-hidden="true" />;
  }
}

interface StarterChipsProps {
  onSelect: (prompt: string) => void;
  disabled?: boolean;
  compact?: boolean;
}

export function StarterChips({
  onSelect,
  disabled = false,
  compact = false,
}: StarterChipsProps) {
  return (
    <div className={compact ? "flex flex-wrap gap-1.5" : "flex flex-wrap gap-2"}>
      {STARTER_PROMPTS.map((item) => (
        <button
          key={item.id}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(item.prompt)}
          className={`inline-flex items-center gap-1.5 rounded-full border border-[#1F5135]/20 bg-[#FFFDF9] text-left font-medium text-[#1F5135] shadow-xs transition-all hover:border-[#E8732A] hover:bg-[#FFF6E9] hover:text-[#143723] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${
            compact ? "px-3 py-1.5 text-xs" : "px-3.5 py-2 text-xs sm:text-sm"
          }`}
        >
          <ChipIcon icon={item.icon} />
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}
