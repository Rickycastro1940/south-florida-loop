import type { Metadata } from "next";
import { neighborhoods } from "@/lib/content";

export const metadata: Metadata = {
  title: "Explore",
  description: "Neighborhood starting points across Miami-Dade and Broward.",
};

export default function ExplorePage() {
  const counties = ["Miami-Dade", "Broward"] as const;

  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm font-medium tracking-[0.18em] text-sea uppercase">Explore</p>
      <h1 className="mt-3 max-w-2xl font-serif text-5xl leading-none">Experience the cities you already live beside.</h1>
      <p className="mt-5 max-w-2xl text-lg text-ink/75">
        These are public neighborhoods, not ticketed events. Use them as a first circuit, then follow a category when you know what you want.
      </p>
      <div className="mt-12 space-y-12">
        {counties.map((county) => (
          <section key={county} aria-labelledby={county}>
            <h2 id={county} className="font-serif text-3xl">
              {county}
            </h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {neighborhoods
                .filter((place) => place.county === county)
                .map((place) => (
                  <li key={place.name} className="rounded-[1.75rem] border border-line bg-foam p-5">
                    <h3 className="font-serif text-2xl">{place.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/75">{place.note}</p>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
