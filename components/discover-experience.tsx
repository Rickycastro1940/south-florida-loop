"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PlaceCard } from "@/components/place-card";
import { PlaceLabels } from "@/components/place-labels";
import { readInterests, writeInterests } from "@/lib/interests";
import { categories, categoryName, places, recommendationsFor, type CategoryId } from "@/lib/places";

export function DiscoverExperience() {
  const [interests, setInterests] = useState<CategoryId[]>([]);
  const [todayIso, setTodayIso] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setInterests(readInterests());
    setTodayIso(new Date().toISOString().slice(0, 10));
    setReady(true);
  }, []);

  function toggle(id: CategoryId) {
    const next = interests.includes(id) ? interests.filter((item) => item !== id) : [...interests, id];
    setInterests(next);
    writeInterests(next);
  }

  const recommended = recommendationsFor(interests);
  const openings = places.filter((place) => place.isNewOpening);
  const stories = places.slice(0, 4);

  return (
    <div className="mt-8 space-y-10">
      <section aria-labelledby="interests-heading">
        <h2 id="interests-heading" className="font-display text-4xl font-bold uppercase">
          Choose what you want to see
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Recommendations start from interests you turn on. Nothing is marked trending, and no engagement count is shown.
        </p>
        <ul className="mt-4 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => {
            const on = interests.includes(category.id);
            return (
              <li key={category.id} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(category.id)}
                  className={`border-2 px-4 py-3 text-xs font-black tracking-wide uppercase ${
                    on ? "border-ink bg-yellow text-ink" : "border-line bg-card text-paper"
                  }`}
                >
                  {category.name}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="stories-heading">
        <h2 id="stories-heading" className="font-display text-4xl font-bold uppercase">
          Business stories
        </h2>
        <ul className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
          {stories.map((place) => (
            <li key={place.slug} className="w-[min(100%,320px)] shrink-0 snap-start">
              <Link href={`/explore?place=${place.slug}`} className="block border-2 border-pink bg-card">
                <div className="story-pan h-36 bg-[linear-gradient(120deg,#ff3e91,#241038_40%,#12344a)]" />
                <div className="space-y-3 p-4">
                  <PlaceLabels place={place} />
                  <h3 className="font-display text-3xl font-bold uppercase leading-none">{place.name}</h3>
                  <p className="text-sm text-muted">{place.story}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="openings-heading">
        <h2 id="openings-heading" className="font-display text-4xl font-bold uppercase">
          New openings
        </h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {openings.map((place) => (
            <li key={place.slug}>
              <PlaceCard place={place} href={`/explore?place=${place.slug}`} todayIso={todayIso} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="recs-heading">
        <h2 id="recs-heading" className="font-display text-4xl font-bold uppercase">
          Recommendations
        </h2>
        {!ready || interests.length === 0 ? (
          <p className="mt-3 max-w-xl text-sm text-muted">
            Turn on dining, nightlife, shopping, beauty, services, wellness, or entertainment. The row below fills from that choice.
          </p>
        ) : (
          <ul className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {recommended.map((place) => (
              <li key={place.slug} className="w-[min(100%,340px)] shrink-0 snap-start">
                <PlaceCard place={place} href={`/explore?place=${place.slug}`} todayIso={todayIso} />
              </li>
            ))}
          </ul>
        )}
        {ready && interests.length > 0 ? (
          <p className="mt-3 text-xs font-extrabold tracking-wide text-muted uppercase">
            Showing {recommended.length} for {interests.map((id) => categoryName(id)).join(", ")}
          </p>
        ) : null}
      </section>
    </div>
  );
}
