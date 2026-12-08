import Link from "next/link";
import { DiscoverExperience } from "@/components/discover-experience";
import { tagline } from "@/lib/content";

export default function DiscoverPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-[11px] font-extrabold tracking-[0.16em] uppercase">
        <p>South Florida / Community hub</p>
        <p className="text-teal">● Early preview</p>
      </div>

      <section className="overflow-hidden border-2 border-pink bg-[#120816] shadow-[8px_8px_0_#ff3e91]">
        <div className="relative bg-[radial-gradient(circle_at_78%_18%,#ff3e91_0%,transparent_26%),linear-gradient(155deg,#241038_0%,#0c101b_52%,#12344a_100%)] px-5 py-8 md:px-10 md:py-12">
          <p className="inline-block bg-pink px-3 py-1 font-display text-sm font-bold tracking-[0.16em] text-ink uppercase">
            Miami-Dade · Broward
          </p>
          <h1 className="mt-6 max-w-xl font-display text-6xl font-bold tracking-[-0.03em] text-paper uppercase leading-[0.82] md:text-8xl">
            Discover local.
            <span className="block text-pink">Support the block.</span>
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-paper md:text-base">
            {tagline} An independent guide for residents, visitors, and small-business owners. Listings in this preview are
            labeled samples. Ratings appear only when a source is named.
          </p>
          <Link
            href="/explore"
            className="mt-8 inline-flex border-2 border-ink bg-yellow px-5 py-3 text-sm font-black tracking-wide text-ink uppercase"
          >
            Open the map →
          </Link>
        </div>
      </section>

      <DiscoverExperience />
    </main>
  );
}
