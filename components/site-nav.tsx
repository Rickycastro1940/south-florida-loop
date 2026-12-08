"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sections } from "@/lib/content";

const icons = [
  "M12 5v14M5 12h14",
  "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z",
  "M4 7h16M4 12h16M4 17h10",
  "M5 8h14v10H5zM8 8V6h8v2",
  "M4 18V8l8-4 8 4v10",
];

function Mark() {
  return (
    <span className="grid size-11 -rotate-6 place-items-center border-2 border-paper bg-ink shadow-[4px_4px_0_#ff3e91]">
      <span className="font-display text-2xl font-bold leading-none text-pink">SL</span>
    </span>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-sidebar px-4 py-3 md:hidden">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Mark />
          <span className="font-display text-xl font-bold tracking-wide uppercase">South Florida Loop</span>
        </Link>
        <button
          type="button"
          className="border border-pink/60 bg-pink/15 px-3 py-2 text-xs font-extrabold tracking-wide text-pink uppercase"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>
      {open ? (
        <nav id="mobile-nav" className="border-b border-line bg-sidebar px-3 py-3 md:hidden" aria-label="Primary">
          <ul className="grid gap-1">
            {sections.map((section) => {
              const active = pathname === section.href;
              return (
                <li key={section.href}>
                  <Link
                    href={section.href}
                    aria-current={active ? "page" : undefined}
                    className={`block px-3 py-3 text-sm font-extrabold tracking-wide uppercase ${
                      active ? "bg-pink text-ink" : "text-muted"
                    }`}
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
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[88px] flex-col items-center border-r border-pink bg-sidebar py-4 md:flex">
        <Link href="/" aria-label="South Florida Loop home" className="mb-6">
          <Mark />
        </Link>
        <nav aria-label="Primary" className="flex flex-1 flex-col gap-2">
          {sections.map((section, index) => {
            const active = pathname === section.href;
            return (
              <Link
                key={section.href}
                href={section.href}
                aria-current={active ? "page" : undefined}
                title={section.label}
                className={`grid size-12 place-items-center ${active ? "bg-pink text-ink" : "text-muted hover:text-paper"}`}
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d={icons[index]} />
                </svg>
                <span className="sr-only">{section.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
