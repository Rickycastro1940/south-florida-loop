import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { categories, places } from "@/lib/places";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse South Florida Loop by dining, nightlife, shopping, beauty, services, wellness, and entertainment.",
};

export default function CategoriesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8">
      <PageIntro kicker="03 / Categories" title="Pick a bubble. Land on the map.">
        Each category opens Explore with that filter already on. The pins and cards use the same preview listings.
      </PageIntro>
      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => {
          const count = places.filter((place) => place.category === category.id).length;
          return (
            <li key={category.id}>
              <Link
                href={`/explore?category=${category.id}`}
                className="flex aspect-square flex-col items-center justify-center border-2 border-pink bg-[radial-gradient(circle_at_30%_20%,#ff3e91,transparent_42%),linear-gradient(160deg,#1a2033,#0c101b)] p-4 text-center"
              >
                <span className="font-display text-3xl font-bold uppercase leading-none">{category.name}</span>
                <span className="mt-3 text-[11px] font-extrabold tracking-wide text-yellow uppercase">
                  {count} preview {count === 1 ? "listing" : "listings"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
