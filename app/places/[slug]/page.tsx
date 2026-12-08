import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PlaceLabels } from "@/components/place-labels";
import { PlaceVideo } from "@/components/place-video";
import { categoryName, directionsUrl, formatDate, getPlace, isLivePromotion, places, type Place } from "@/lib/places";

export function generateStaticParams() {
  return places.map((place) => ({ slug: place.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const place = getPlace(slug);
  return { title: place?.name ?? "Listing", description: place?.summary };
}

export default async function PlaceProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 md:px-8">
      <Link href={`/explore?place=${place.slug}`} className="text-xs font-extrabold tracking-wide text-pink uppercase">
        ← Back to the map
      </Link>
      <div className="story-pan mt-4 h-40 border-2 border-pink bg-[linear-gradient(120deg,#ff3e91,#241038_45%,#12344a)]" />
      {place.videoSrc ? <PlaceVideo src={place.videoSrc} label={`${place.name} video preview`} /> : null}
      <div className="mt-4">
        <PlaceLabels place={place} />
      </div>
      <h1 className="mt-4 font-display text-6xl font-bold uppercase leading-[0.9]">{place.name}</h1>
      <p className="mt-3 text-sm font-extrabold tracking-wide text-pink uppercase">
        {categoryName(place.category)} · {place.neighborhood} · {place.county}
      </p>
      <p className="mt-4 text-base leading-relaxed text-paper">{place.story}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{place.summary}</p>
      <p className="mt-6 border border-line px-4 py-3 text-sm text-muted">
        No rating is shown. A review appears here only after it has an identified source.
      </p>

      <section className="mt-6 space-y-3" aria-labelledby="promos-heading">
        <h2 id="promos-heading" className="font-display text-3xl font-bold uppercase">
          Promotions
        </h2>
        <Suspense fallback={<p className="text-sm text-muted">Checking expiration…</p>}>
          <PromotionList place={place} />
        </Suspense>
      </section>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={directionsUrl(place)}
          target="_blank"
          rel="noreferrer"
          className="border-2 border-ink bg-yellow px-4 py-3 text-xs font-black tracking-wide text-ink uppercase"
        >
          Directions
        </a>
        <Link
          href={`/explore?place=${place.slug}`}
          className="border-2 border-pink px-4 py-3 text-xs font-black tracking-wide uppercase"
        >
          Map preview
        </Link>
      </div>
    </main>
  );
}

async function PromotionList({ place }: { place: Place }) {
  await io();
  const today = new Date();

  if (place.promotions.length === 0) {
    return <p className="text-sm text-muted">No promotion has been submitted for this preview.</p>;
  }

  return (
    <ul className="space-y-3">
      {place.promotions.map((promotion) => {
        const live = isLivePromotion(promotion, today);
        const label = live
          ? `Approved · expires ${formatDate(promotion.expiresOn)}`
          : promotion.status === "pending"
            ? "Awaiting moderation"
            : promotion.status === "rejected"
              ? "Not approved"
              : `Expired ${formatDate(promotion.expiresOn)}`;
        return (
          <li key={promotion.id} className="border-2 border-line p-4">
            <p className={`text-[11px] font-extrabold tracking-wide uppercase ${live ? "text-yellow" : "text-muted"}`}>
              {label}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold uppercase">{promotion.title}</h3>
            <p className="mt-2 text-sm text-muted">{promotion.detail}</p>
          </li>
        );
      })}
    </ul>
  );
}
