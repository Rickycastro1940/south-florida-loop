import Link from "next/link";
import { PlaceLabels } from "@/components/place-labels";
import { categoryName, type Place } from "@/lib/places";

export function PlaceCard({
  place,
  selected = false,
  href,
  todayIso,
}: {
  place: Place;
  selected?: boolean;
  href: string;
  todayIso?: string | null;
}) {
  const offer = todayIso
    ? place.promotions.find((promotion) => promotion.status === "approved" && promotion.expiresOn >= todayIso)
    : undefined;

  return (
    <article
      className={`border-2 bg-card ${selected ? "border-yellow shadow-[4px_4px_0_#ff3e91]" : "border-line"}`}
      data-selected={selected ? "true" : "false"}
    >
      <div className="relative h-24 bg-[linear-gradient(160deg,#ff3e91,#5b4dff_70%,#12344a)]">
        <span className="absolute top-3 right-3 border-2 border-ink bg-yellow px-2 py-1 text-[11px] font-black text-ink uppercase">
          {place.county === "Miami-Dade" ? "Miami" : "Broward"}
        </span>
      </div>
      <div className="space-y-3 p-4">
        <PlaceLabels place={place} />
        <div>
          <p className="text-[11px] font-extrabold tracking-wide text-pink uppercase">
            {categoryName(place.category)} · {place.neighborhood}
          </p>
          <h3 className="mt-1 font-display text-3xl font-bold uppercase leading-none">{place.name}</h3>
        </div>
        <p className="text-sm leading-relaxed text-muted">{place.summary}</p>
        {offer ? (
          <p className="text-xs font-extrabold tracking-wide text-yellow uppercase">Offer through {offer.expiresOn}</p>
        ) : null}
        <Link
          href={href}
          aria-current={selected ? "true" : undefined}
          className="inline-flex border-2 border-ink bg-yellow px-3 py-2 text-xs font-black tracking-wide text-ink uppercase"
        >
          {selected ? "Selected on the map" : "Open on the map"}
        </Link>
      </div>
    </article>
  );
}
