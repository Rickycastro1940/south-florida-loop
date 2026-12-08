import type { Metadata } from "next";
import Link from "next/link";
import { sampleDeals } from "@/lib/content";

export const metadata: Metadata = {
  title: "Local Deals",
  description: "Sample local offers for South Florida Loop. Live deals are not open yet.",
};

export default function DealsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm font-medium tracking-[0.18em] text-sea uppercase">Local Deals</p>
      <h1 className="mt-3 max-w-2xl font-serif text-5xl leading-none">Offers from the block, not a national feed.</h1>
      <p className="mt-5 max-w-2xl rounded-3xl bg-gold/15 px-5 py-4 text-ink">
        These cards are samples. They are not live promotions, and nothing on this page can be redeemed.
      </p>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {sampleDeals.map((deal) => (
          <li key={deal.offer} className="flex flex-col rounded-[1.75rem] border border-line bg-foam p-5">
            <span className="w-fit rounded-full bg-coral/15 px-3 py-1 text-xs font-medium text-coral">
              Sample
            </span>
            <h2 className="mt-4 font-serif text-2xl">{deal.offer}</h2>
            <p className="mt-1 text-sm text-sea">{deal.area}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">{deal.detail}</p>
            <p className="mt-6 text-xs tracking-wide text-ink/50 uppercase">{deal.place}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm">
        Own a place that should be here?{" "}
        <Link href="/business" className="text-sea underline">
          Read the Business Hub
        </Link>
        .
      </p>
    </main>
  );
}
