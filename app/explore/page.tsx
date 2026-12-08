import type { Metadata } from "next";
import { Suspense } from "react";
import { ExploreBoard } from "@/components/explore-board";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Explore",
  description: "Map of preview businesses across Miami-Dade and Broward.",
};

export default function ExplorePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8">
      <PageIntro kicker="02 / Explore" title="The city, one pin at a time.">
        Select a card or a pin. The preview and the card share that selection, then the profile opens the full listing.
      </PageIntro>
      <Suspense fallback={<p className="mt-8 text-sm text-muted">Loading the map…</p>}>
        <ExploreBoard />
      </Suspense>
    </main>
  );
}
