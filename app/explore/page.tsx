import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { neighborhoods } from "@/lib/content";

export const metadata: Metadata = {
  title: "Explore",
  description: "Neighborhood starting points across Miami-Dade and Broward.",
};

export default function ExplorePage() {
  const counties = ["Miami-Dade", "Broward"] as const;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8">
      <PageIntro kicker="02 / Explore" title="Experience the cities beside you.">
        These are public neighborhoods, not ticketed events. Start a circuit, then pick a category when you know the night.
      </PageIntro>
      <div className="mt-10 space-y-10">
        {counties.map((county) => (
          <section key={county} aria-labelledby={county}>
            <h2 id={county} className="font-display text-4xl font-bold uppercase">
              {county}
            </h2>
            <ul className="mt-4 grid gap-4 md:grid-cols-3">
              {neighborhoods
                .filter((place) => place.county === county)
                .map((place) => (
                  <li key={place.name} className="border-2 border-line bg-card p-5">
                    <p className="text-[11px] font-extrabold tracking-wide text-pink uppercase">{place.county}</p>
                    <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-none">{place.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{place.note}</p>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
