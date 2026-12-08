import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { sampleDeals } from "@/lib/content";

export const metadata: Metadata = {
  title: "Local Deals",
  description: "Sample local offers for South Florida Loop. Live deals are not open yet.",
};

export default function DealsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8">
      <PageIntro kicker="04 / Local deals" title="Offers from the block.">
        These cards are samples. They are not live promotions, and nothing on this page can be redeemed.
      </PageIntro>
      <p className="mt-6 inline-block border-2 border-ink bg-yellow px-3 py-2 text-xs font-black tracking-wide text-ink uppercase">
        ● Sample listings · not confirmed offers
      </p>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {sampleDeals.map((deal) => (
          <li key={deal.offer} className="flex flex-col border-2 border-line bg-card">
            <div className="h-24 bg-[linear-gradient(160deg,#ff3e91,#5b4dff)]" />
            <div className="flex flex-1 flex-col p-4">
              <p className="w-fit bg-pink px-2 py-1 text-[10px] font-extrabold tracking-wide text-ink uppercase">
                Sample · {deal.area}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-none">{deal.offer}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{deal.detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted">
        Own a place that should be here?{" "}
        <Link href="/business" className="font-extrabold text-pink uppercase">
          Business Hub
        </Link>
      </p>
    </main>
  );
}
