import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { categories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse South Florida Loop by what you want to do.",
};

export default function CategoriesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8">
      <PageIntro kicker="03 / Categories" title="Find the kind of place.">
        Categories stay broad on purpose. A restaurant, a studio, and a family park can share a county without sharing a night out.
      </PageIntro>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <li key={category.name} className="border-2 border-ink bg-cream p-5 text-ink">
            <h2 className="font-display text-3xl font-bold uppercase leading-none">{category.name}</h2>
            <p className="mt-3 text-sm leading-relaxed">{category.detail}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
