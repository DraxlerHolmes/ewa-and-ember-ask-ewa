"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Check,
  Copy,
  MessageSquare,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function CateringPage() {
  const [guestCount, setGuestCount] = useState("40");
  const [eventDate, setEventDate] = useState("");
  const [occasion, setOccasion] = useState("Birthday / Family Celebration");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const enquirySummary = `Hello Mama Funmi! I'd like a custom catering quote from Ewa & Ember (Peckham).\n- Occasion: ${occasion}\n- Estimated Guests: ${
    guestCount || "TBC"
  }\n- Event Date: ${eventDate || "TBC"}${
    notes.trim() ? `\n- Dish preferences / notes: ${notes.trim()}` : ""
  }`;

  const whatsappHref = `https://wa.me/442079460123?text=${encodeURIComponent(
    enquirySummary
  )}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(enquirySummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5135] hover:text-[#E8732A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Ask Ewa Chat</span>
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_1fr]">
            {/* Left Editorial Story */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E8732A]/40 bg-[#FCE8DA] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#C95B17]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tailored Peckham Event Catering</span>
              </div>

              <h1 className="font-display text-3xl font-bold leading-tight text-[#1F5135] sm:text-4xl">
                Bespoke Feasts by Mama Funmi
              </h1>

              <p className="text-base leading-relaxed text-[#1E241F]">
                From intimate Peckham family dinners to milestone birthdays,
                weddings, and office gatherings, <strong>Ewa &amp; Ember</strong>{" "}
                prepares custom wood-fired trays and soulful Nigerian classics
                cooked fresh for your guests.
              </p>

              <div className="rounded-2xl border border-[#1F5135]/15 bg-[#1F5135] p-6 text-[#FFF6E9] shadow-sm">
                <h2 className="font-display text-xl font-bold text-[#FFF6E9]">
                  How Catering Pricing Works
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#FFF6E9]/90">
                  We do <strong>not</strong> offer fixed one-size-fits-all
                  catering prices. Mama Funmi (Mrs Funmilayo Bakare) provides a{" "}
                  <strong>tailored quote</strong> based on your exact guest
                  count, event date, and preferred dishes.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href="tel:02079460123"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E8732A] px-4 py-2 text-xs font-semibold text-[#FFF6E9] hover:bg-[#C95B17] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call / WhatsApp 020 7946 0123</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Quote Builder */}
            <section className="rounded-2xl border border-[#1F5135]/18 bg-[#FFFDF9] p-6 shadow-md">
              <h2 className="font-display text-2xl font-bold text-[#1F5135]">
                Prepare Your Quote Enquiry
              </h2>
              <p className="mt-1 text-xs text-[#525952]">
                Fill in your event details to message Mama Funmi directly on
                WhatsApp (020 7946 0123).
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="occasion"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1F5135]"
                  >
                    Occasion
                  </label>
                  <input
                    id="occasion"
                    type="text"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1F5135]/20 bg-[#FFF6E9]/50 px-3.5 py-2.5 text-sm text-[#1E241F] focus:border-[#E8732A] focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guest-count"
                      className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1F5135]"
                    >
                      <Users className="h-3.5 w-3.5 text-[#E8732A]" aria-hidden="true" />
                      <span>Guest Count</span>
                    </label>
                    <input
                      id="guest-count"
                      type="number"
                      min={1}
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#1F5135]/20 bg-[#FFF6E9]/50 px-3.5 py-2.5 text-sm text-[#1E241F] focus:border-[#E8732A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="event-date"
                      className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1F5135]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#E8732A]" aria-hidden="true" />
                      <span>Event Date</span>
                    </label>
                    <input
                      id="event-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#1F5135]/20 bg-[#FFF6E9]/50 px-3.5 py-2.5 text-sm text-[#1E241F] focus:border-[#E8732A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1F5135]"
                  >
                    Dish Preferences or Dietary Notes
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Interested in Suya platters, Jollof, or Grilled Catfish trays…"
                    className="mt-1.5 w-full rounded-xl border border-[#1F5135]/20 bg-[#FFF6E9]/50 px-3.5 py-2.5 text-sm text-[#1E241F] placeholder:text-[#525952]/70 focus:border-[#E8732A] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#E8732A] px-4 py-3 text-sm font-semibold text-[#FFF6E9] shadow-xs transition-colors hover:bg-[#C95B17]"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Open WhatsApp Quote</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopy()}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1F5135]/25 bg-[#FFF6E9] px-4 py-3 text-sm font-semibold text-[#1F5135] transition-colors hover:border-[#E8732A] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#1F5135]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
