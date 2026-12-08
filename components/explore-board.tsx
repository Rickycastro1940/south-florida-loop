"use client";

import "leaflet/dist/leaflet.css";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PlaceLabels } from "@/components/place-labels";
import {
  categories,
  categoryName,
  directionsUrl,
  formatDate,
  getPlace,
  places,
  type CategoryId,
  type Place,
} from "@/lib/places";

function isCategory(value: string | null): value is CategoryId {
  return categories.some((category) => category.id === value);
}

export function ExploreBoard() {
  const router = useRouter();
  const params = useSearchParams();
  const category = params.get("category");
  const selectedSlug = params.get("place");
  const activeCategory = isCategory(category) ? category : null;
  const visible = activeCategory ? places.filter((place) => place.category === activeCategory) : places;
  const selected = selectedSlug ? getPlace(selectedSlug) : undefined;
  const [todayIso, setTodayIso] = useState<string | null>(null);
  const mapNode = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const queryRef = useRef(params.toString());
  queryRef.current = params.toString();

  useEffect(() => {
    setTodayIso(new Date().toISOString().slice(0, 10));
  }, []);

  useEffect(() => {
    let cancelled = false;
    const node = mapNode.current;
    if (!node) return;
    const shown = activeCategory ? places.filter((place) => place.category === activeCategory) : places;
    const current = selectedSlug ? getPlace(selectedSlug) : undefined;

    void import("leaflet").then((leaflet) => {
      if (cancelled || !mapNode.current) return;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }

      const map = leaflet.map(mapNode.current, { scrollWheelZoom: false }).setView([25.9, -80.2], 10);
      leaflet
        .tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        })
        .addTo(map);

      const bounds: import("leaflet").LatLngExpression[] = [];
      for (const place of shown) {
        const on = place.slug === current?.slug;
        const icon = leaflet.divIcon({
          className: "",
          html: `<span class="sfl-pin${on ? " is-selected" : ""}"></span>`,
          iconSize: on ? [22, 22] : [16, 16],
          iconAnchor: on ? [11, 11] : [8, 8],
        });
        leaflet
          .marker([place.lat, place.lng], { icon, title: place.name })
          .addTo(map)
          .on("click", () => {
            const next = new URLSearchParams(queryRef.current);
            next.set("place", place.slug);
            router.replace(`/explore?${next.toString()}`, { scroll: false });
          });
        bounds.push([place.lat, place.lng]);
      }

      if (current) {
        map.setView([current.lat, current.lng], 13);
      } else if (bounds.length > 0) {
        map.fitBounds(leaflet.latLngBounds(bounds), { padding: [28, 28] });
      }

      mapRef.current = map;
    });

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [activeCategory, router, selectedSlug]);

  function selectPlace(place: Place) {
    const next = new URLSearchParams(params.toString());
    next.set("place", place.slug);
    router.replace(`/explore?${next.toString()}`, { scroll: false });
  }

  const offer =
    selected && todayIso
      ? selected.promotions.find((promotion) => promotion.status === "approved" && promotion.expiresOn >= todayIso)
      : undefined;

  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div>
        <div className="mb-3 flex gap-2 overflow-x-auto">
          <Link
            href="/explore"
            className={`shrink-0 border-2 px-3 py-2 text-[11px] font-black tracking-wide uppercase ${
              activeCategory ? "border-line" : "border-ink bg-pink text-ink"
            }`}
          >
            All
          </Link>
          {categories.map((item) => (
            <Link
              key={item.id}
              href={`/explore?category=${item.id}`}
              className={`shrink-0 border-2 px-3 py-2 text-[11px] font-black tracking-wide uppercase ${
                activeCategory === item.id ? "border-ink bg-pink text-ink" : "border-line"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
        <div ref={mapNode} className="h-[420px] border-2 border-pink bg-card" aria-label="Miami-Dade and Broward map" />
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {visible.map((place) => {
            const on = place.slug === selected?.slug;
            return (
              <li key={place.slug}>
                <article
                  className={`border-2 bg-card p-4 ${on ? "border-yellow shadow-[4px_4px_0_#ff3e91]" : "border-line"}`}
                  data-selected={on ? "true" : "false"}
                >
                  <PlaceLabels place={place} />
                  <h3 className="mt-3 font-display text-3xl font-bold uppercase leading-none">{place.name}</h3>
                  <p className="mt-2 text-xs font-extrabold tracking-wide text-pink uppercase">
                    {categoryName(place.category)} · {place.neighborhood}
                  </p>
                  <p className="mt-2 text-sm text-muted">{place.summary}</p>
                  <button
                    type="button"
                    onClick={() => selectPlace(place)}
                    className="mt-4 border-2 border-ink bg-yellow px-3 py-2 text-xs font-black tracking-wide text-ink uppercase"
                  >
                    {on ? "Selected" : "Preview on map"}
                  </button>
                </article>
              </li>
            );
          })}
        </ul>
      </div>

      <aside className="h-fit border-2 border-yellow bg-card p-4 lg:sticky lg:top-4" aria-live="polite">
        {selected ? (
          <div className="space-y-3">
            <p className="text-[11px] font-extrabold tracking-wide text-yellow uppercase">Map preview</p>
            <PlaceLabels place={selected} />
            <h2 className="font-display text-4xl font-bold uppercase leading-none">{selected.name}</h2>
            <p className="text-sm text-muted">{selected.summary}</p>
            {offer ? (
              <p className="border border-yellow px-3 py-2 text-xs font-extrabold tracking-wide uppercase">
                {offer.title} · expires {formatDate(offer.expiresOn)} · not redeemable
              </p>
            ) : (
              <p className="text-xs text-muted">No current promotion on this preview.</p>
            )}
            <div className="flex flex-col gap-2">
              <Link
                href={`/places/${selected.slug}`}
                className="border-2 border-ink bg-pink px-3 py-2 text-center text-xs font-black tracking-wide text-ink uppercase"
              >
                Open profile
              </Link>
              <a
                href={directionsUrl(selected)}
                target="_blank"
                rel="noreferrer"
                className="border-2 border-line px-3 py-2 text-center text-xs font-black tracking-wide uppercase"
              >
                Directions
              </a>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted">Select a business card or a map pin. The same listing stays highlighted in both places.</p>
        )}
      </aside>
    </div>
  );
}
