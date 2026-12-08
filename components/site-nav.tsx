"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sections } from "@/lib/content";

function LoopMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" className="size-9">
      <circle cx="18" cy="18" r="16" fill="#1b463f" />
      <path
        d="M10 20c2.5-7 13.5-7 16 0"
        fill="none"
        stroke="#f3eee4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M11 16c2.2 6.2 11.8 6.2 14 0"
        fill="none"
        stroke="#e15a42"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-line bg-foam/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <LoopMark />
          <span>
            <span className="block font-serif text-lg leading-none tracking-tight">
              South Florida Loop
            </span>
            <span className="mt-1 block text-xs tracking-wide text-palm">
              Miami · Broward
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {sections.map((section) => {
            const active = pathname === section.href;
            return (
              <Link
                key={section.href}
                href={section.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-2 text-sm ${
                  active ? "bg-palm text-foam" : "text-ink hover:bg-sand"
                }`}
              >
                {section.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          className="rounded-full border border-line px-3 py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-line px-5 py-3 md:hidden" aria-label="Primary">
          <ul className="grid gap-1">
            {sections.map((section) => {
              const active = pathname === section.href;
              return (
                <li key={section.href}>
                  <Link
                    href={section.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-2xl px-3 py-3 ${active ? "bg-palm text-foam" : "hover:bg-sand"}`}
                    onClick={() => setOpen(false)}
                  >
                    {section.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
