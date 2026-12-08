import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { PageIntro } from "@/components/page-intro";
import { formatDate, isLivePromotion, places } from "@/lib/places";

export const metadata: Metadata = {
  title: "Local Deals",
  description: "Approved preview promotions with expiration dates. Pending and expired offers stay off this shelf.",
};

export default function DealsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8">
      <PageIntro kicker="04 / Local deals" title="Current only if it is approved and still in date.">
        Pending submissions stay off this shelf. Approved offers leave automatically after the expiration date. These preview
        promotions cannot be redeemed.
      </PageIntro>
      <Suspense fallback={<p className="mt-8 text-sm text-muted">Checking which promotions are still in date…</p>}>
        <CurrentDeals />
      </Suspense>
    </main>
  );
}

async function CurrentDeals() {
  await io();
  const today = new Date();
  const current = places.flatMap((place) =>
    place.promotions
      .filter((promotion) => isLivePromotion(promotion, today))
      .map((promotion) => ({ place, promotion })),
  );

  return (
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {current.map(({ place, promotion }) => (
          <li key={promotion.id} className="border-2 border-line bg-card p-5">
            <p className="w-fit bg-yellow px-2 py-1 text-[10px] font-black tracking-wide text-ink uppercase">
              Approved · expires {formatDate(promotion.expiresOn)}
            </p>
            {place.paidPlacement ? (
              <p className="mt-2 w-fit border border-yellow px-2 py-1 text-[10px] font-extrabold tracking-wide text-yellow uppercase">
                Paid placement
              </p>
            ) : null}
            <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none">{promotion.title}</h2>
            <p className="mt-2 text-sm text-pink">{place.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{promotion.detail}</p>
            <Link
              href={`/explore?place=${place.slug}`}
              className="mt-4 inline-flex border-2 border-ink bg-pink px-3 py-2 text-xs font-black tracking-wide text-ink uppercase"
            >
              See it on the map
            </Link>
          </li>
        ))}
      </ul>
  );
}
