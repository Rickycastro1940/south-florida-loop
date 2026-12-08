import Link from "next/link";
import { sections } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line px-5 py-8 text-center">
      <p className="font-display text-sm font-bold tracking-[0.14em] text-pink uppercase">
        South Florida Loop · Miami · Broward · Sample listings are not live offers
      </p>
      <nav aria-label="Footer" className="mt-4">
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-extrabold tracking-wide uppercase">
          {sections.map((section) => (
            <li key={section.href}>
              <Link href={section.href} className="text-muted hover:text-pink">
                {section.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
