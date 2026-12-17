"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, MapPin, Phone } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const isCatering = pathname === "/catering";

  return (
    <header className="sticky top-0 z-30 border-b border-[#1F5135]/15 bg-[#FFF6E9]/90 backdrop-blur-md">
      {/* Top micro-bar with verified Peckham hours & contact */}
      <div className="bg-[#1F5135] text-[#FFF6E9] text-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="h-3.5 w-3.5 text-[#E8732A]" aria-hidden="true" />
              Peckham, London · Mama Funmi&apos;s Kitchen
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#FFF6E9]/85">
              <Clock className="h-3.5 w-3.5 text-[#E8732A]" aria-hidden="true" />
              Mon–Sat 8am–10pm · Sun 12pm–9pm
            </span>
          </div>
          <a
            href="tel:02079460123"
            className="inline-flex items-center gap-1.5 font-medium text-[#FFF6E9] hover:text-[#E8732A] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#E8732A]" aria-hidden="true" />
            <span>WhatsApp / Call: 020 7946 0123</span>
          </a>
        </div>
      </div>

      {/* Main brand header */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-3.5">
        <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1F5135] text-[#FFF6E9] shadow-sm ring-1 ring-[#1F5135]/20 transition-transform group-hover:scale-[1.03] sm:h-10 sm:w-10"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 4C16 4 23 10.5 23 17.2C23 21.6 19.9 25 16 25C12.1 25 9 21.6 9 17.2C9 14 10.7 11 12.6 8.8C12.8 11.4 14.3 13 15.8 13.5C15.1 10.6 15.4 7.2 16 4Z"
                fill="#E8732A"
              />
              <path
                d="M9 27.5C11.2 26.5 13.5 26 16 26C18.5 26 20.8 26.5 23 27.5"
                stroke="#FFF6E9"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate whitespace-nowrap font-display text-lg font-bold tracking-tight text-[#1F5135] sm:text-2xl">
                Ewa &amp; Ember
              </span>
              <span className="hidden whitespace-nowrap rounded-full bg-[#E8732A]/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#C95B17] sm:inline-block">
                Ask Ewa
              </span>
            </div>
            <p className="hidden text-xs text-[#525952] sm:block">
              Wood-fired flavours &amp; soulful Nigerian classics
            </p>
          </div>
        </Link>

        <nav className="flex shrink-0 items-center gap-1.5 sm:gap-2" aria-label="Main navigation">
          <Link
            href="/"
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm ${
              !isCatering
                ? "bg-[#1F5135] text-[#FFF6E9] shadow-sm"
                : "text-[#1F5135] hover:bg-[#1F5135]/10"
            }`}
          >
            Ask Ewa
          </Link>
          <Link
            href="/catering"
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm ${
              isCatering
                ? "bg-[#E8732A] text-[#FFF6E9] shadow-sm"
                : "text-[#1F5135] border border-[#1F5135]/20 hover:border-[#E8732A] hover:text-[#C95B17]"
            }`}
          >
            Catering
          </Link>
        </nav>
      </div>
    </header>
  );
}
