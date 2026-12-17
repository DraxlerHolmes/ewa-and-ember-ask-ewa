import Link from "next/link";
import { Clock, MapPin, Phone, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#1F5135]/15 bg-[#143723] text-[#FFF6E9]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3 md:items-start">
          <div>
            <h2 className="font-display text-xl font-bold text-[#FFF6E9]">
              Ewa &amp; Ember
            </h2>
            <p className="mt-1.5 text-sm text-[#FFF6E9]/80 leading-relaxed">
              Owned &amp; led by Mama Funmi (Mrs Funmilayo Bakare). Live menu
              assistance powered by Ask Ewa.
            </p>
          </div>

          <div className="space-y-2 text-sm text-[#FFF6E9]/85">
            <p className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#E8732A]" aria-hidden="true" />
              <span>Peckham, London</span>
            </p>
            <p className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E8732A]" aria-hidden="true" />
              <span>
                Monday–Saturday: 8am–10pm
                <br />
                Sunday: 12pm–9pm
              </span>
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="inline-flex items-center gap-2 text-[#FFF6E9]/90">
              <Phone className="h-4 w-4 shrink-0 text-[#E8732A]" aria-hidden="true" />
              <span>Phone / WhatsApp: 020 7946 0123</span>
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/"
                className="text-xs font-medium text-[#FFF6E9]/80 underline underline-offset-4 hover:text-[#E8732A]"
              >
                Ask Ewa Chat
              </Link>
              <Link
                href="/catering"
                className="text-xs font-medium text-[#FFF6E9]/80 underline underline-offset-4 hover:text-[#E8732A]"
              >
                Custom Catering Quotes
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-3 border-t border-[#FFF6E9]/15 pt-5 text-xs text-[#FFF6E9]/75 sm:flex-row sm:items-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E8732A]/45 bg-[#E8732A]/15 px-3 py-1 font-medium text-[#FFF6E9]">
            <Sparkles className="h-3.5 w-3.5 text-[#E8732A]" aria-hidden="true" />
            <span>
              Demo project — Ask Ewa AI Assistant for Ewa &amp; Ember (Project 3)
            </span>
          </div>
          <p>
            Grounded in live Supabase menu data · Free-tier Gemini API
          </p>
        </div>
      </div>
    </footer>
  );
}
