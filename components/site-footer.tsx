import Link from "next/link";
import { sections, tagline } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-palm text-foam">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-serif text-2xl">South Florida Loop</p>
          <p className="mt-2 max-w-md text-sm text-foam/80">{tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {sections.map((section) => (
              <li key={section.href}>
                <Link href={section.href} className="hover:text-coral">
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
