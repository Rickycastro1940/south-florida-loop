import type { Metadata } from "next";
import { categories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse South Florida Loop by what you want to do.",
};

export default function CategoriesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm font-medium tracking-[0.18em] text-sea uppercase">Categories</p>
      <h1 className="mt-3 max-w-2xl font-serif text-5xl leading-none">Find the kind of place, then the neighborhood.</h1>
      <p className="mt-5 max-w-2xl text-lg text-ink/75">
        Categories stay broad on purpose. A restaurant, a studio, and a family park can share a county without sharing a night out.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <li key={category.name} className="rounded-[1.75rem] bg-foam p-6">
            <h2 className="font-serif text-2xl">{category.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{category.detail}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
