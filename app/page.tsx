import Link from "next/link";
import { neighborhoods, tagline } from "@/lib/content";

const stats = [
  { value: "06", label: "Neighborhoods", accent: "bg-teal" },
  { value: "05", label: "Sections", accent: "bg-pink" },
  { value: "305", label: "Launch region", accent: "bg-yellow" },
];

export default function DiscoverPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-[11px] font-extrabold tracking-[0.16em] uppercase">
        <p>South Florida / Community hub</p>
        <p className="text-teal">● Early preview</p>
      </div>

      <section className="overflow-hidden border-2 border-pink bg-[#120816] shadow-[8px_8px_0_#ff3e91]">
        <div className="relative min-h-[460px] bg-[radial-gradient(circle_at_78%_18%,#ff3e91_0%,transparent_26%),linear-gradient(155deg,#241038_0%,#0c101b_52%,#12344a_100%)] px-5 py-8 md:px-10 md:py-12">
          <svg aria-hidden="true" viewBox="0 0 200 260" className="pointer-events-none absolute right-2 bottom-0 hidden h-72 w-auto text-black/50 md:block">
            <path fill="currentColor" d="M96 260V128h10v132z" />
            <path fill="currentColor" d="M101 132c-8-28-34-42-62-36 22 8 36 22 42 40-18-6-40-2-58 12 24 2 42 12 50 28-16 2-34 12-46 28 20-6 36-6 48 4-8 14-8 30 2 46 6-18 16-32 30-40 10 16 26 26 48 30-16-14-24-30-22-48 16 6 34 4 52-6-20-8-34-20-40-36 22 2 42-8 56-26-26 2-46 8-58 22-2-20-14-38-34-50 4 18 2 34-8 48z" />
          </svg>
          <p className="relative inline-block bg-pink px-3 py-1 font-display text-sm font-bold tracking-[0.16em] text-ink uppercase">
            The 305 · Community field guide
          </p>
          <h1 className="relative mt-6 max-w-xl font-display text-6xl font-bold tracking-[-0.03em] text-paper uppercase leading-[0.82] md:text-8xl">
            Welcome to
            <span className="block text-pink">South Florida.</span>
          </h1>
          <p className="relative mt-5 max-w-md text-sm font-extrabold tracking-wide text-paper uppercase md:text-base">
            {tagline}
          </p>
          <Link
            href="/explore"
            className="relative mt-8 inline-flex border-2 border-ink bg-yellow px-5 py-3 text-sm font-black tracking-wide text-ink uppercase"
          >
            Explore neighborhoods →
          </Link>
        </div>
        <p className="bg-night px-5 py-3 text-center font-display text-lg font-bold tracking-[0.12em] uppercase">
          The city. The culture. <span className="text-pink">The connection.</span>
        </p>
      </section>

      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <li key={stat.label} className="border-2 border-ink bg-cream text-ink">
            <div className="flex items-end gap-3 px-4 py-4">
              <span className="font-display text-5xl font-bold leading-none">{stat.value}</span>
              <span className="pb-1 text-xs font-extrabold tracking-wide uppercase">{stat.label}</span>
            </div>
            <div className={`h-2 ${stat.accent}`} />
          </li>
        ))}
      </ul>

      <section className="mt-10" aria-labelledby="places-heading">
        <p className="inline-block bg-pink px-3 py-1 font-display text-sm font-bold tracking-wide text-ink uppercase">
          01 / Neighborhoods
        </p>
        <h2 id="places-heading" className="mt-4 font-display text-5xl font-bold tracking-tight uppercase leading-none">
          The city is live.
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {neighborhoods.slice(0, 3).map((place) => (
            <li key={place.name} className="border-2 border-line bg-card">
              <div className="relative h-28 bg-[linear-gradient(160deg,#ff3e91,#7a4dff_70%,#12344a)]">
                <span className="absolute top-3 right-3 border-2 border-ink bg-yellow px-2 py-1 text-[11px] font-black text-ink uppercase">
                  {place.county === "Miami-Dade" ? "Miami" : "Broward"}
                </span>
              </div>
              <div className="p-4">
                <p className="inline-block bg-pink px-2 py-1 text-[10px] font-extrabold tracking-wide text-ink uppercase">
                  Guide · {place.county}
                </p>
                <h3 className="mt-3 font-display text-3xl font-bold uppercase leading-none">{place.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{place.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
