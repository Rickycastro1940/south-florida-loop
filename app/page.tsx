import Link from "next/link";
import { neighborhoods, sections, tagline } from "@/lib/content";

export default function DiscoverPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.3fr_0.7fr] md:py-20">
        <div>
          <p className="text-sm font-medium tracking-[0.18em] text-sea uppercase">Discover</p>
          <h1 className="mt-4 max-w-xl font-serif text-5xl leading-[0.95] text-ink md:text-7xl">
            Discover local.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/80">
            {tagline} South Florida Loop is a guide for neighbors who want Miami’s energy and
            Broward’s everyday places in one circuit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/explore"
              className="rounded-full bg-coral px-5 py-3 text-sm font-medium text-foam"
            >
              Explore neighborhoods
            </Link>
            <Link
              href="/business"
              className="rounded-full border border-ink/15 bg-foam px-5 py-3 text-sm font-medium"
            >
              Business Hub
            </Link>
          </div>
        </div>
        <aside className="rounded-[2rem] bg-palm p-6 text-foam">
          <p className="text-sm tracking-wide text-foam/70">The loop</p>
          <ol className="mt-6 space-y-5">
            <li>
              <p className="font-serif text-2xl">Miami</p>
              <p className="mt-1 text-sm text-foam/75">Neighborhoods, kitchens, and nights worth leaving the house for.</p>
            </li>
            <li className="border-t border-foam/15 pt-5">
              <p className="font-serif text-2xl">Broward</p>
              <p className="mt-1 text-sm text-foam/75">Beaches, riverfront streets, and the businesses that hold a town together.</p>
            </li>
          </ol>
        </aside>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16" aria-labelledby="sections-heading">
        <h2 id="sections-heading" className="font-serif text-3xl">
          Five ways around
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-5">
          {sections.map((section, index) => (
            <li key={section.href}>
              <Link
                href={section.href}
                className="flex h-full flex-col rounded-3xl border border-line bg-foam p-4 hover:border-coral"
              >
                <span className="text-xs tracking-wide text-gold">0{index + 1}</span>
                <span className="mt-3 font-serif text-xl">{section.label}</span>
                <span className="mt-2 text-sm leading-relaxed text-ink/70">{section.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-foam py-14" aria-labelledby="nearby-heading">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex items-end justify-between gap-4">
            <h2 id="nearby-heading" className="font-serif text-3xl">
              Places to start
            </h2>
            <Link href="/explore" className="text-sm text-sea">
              All neighborhoods
            </Link>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {neighborhoods.slice(0, 3).map((place) => (
              <li key={place.name} className="rounded-3xl bg-sand p-5">
                <p className="text-xs tracking-wide text-sea uppercase">{place.county}</p>
                <h3 className="mt-2 font-serif text-2xl">{place.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{place.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
