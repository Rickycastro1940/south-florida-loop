import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { hubSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Business Hub",
  description: "How Miami and Broward businesses will join South Florida Loop.",
};

export default function BusinessPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8">
      <PageIntro kicker="05 / Business hub" title="A home for local businesses.">
        The hub is for owners in Miami-Dade and Broward. Listings are not open yet. This page shows what joining will include.
      </PageIntro>
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {hubSteps.map((step, index) => (
          <li key={step.title} className="border-2 border-pink bg-card p-5">
            <p className="font-display text-sm font-bold tracking-wide text-yellow uppercase">Step {index + 1}</p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-none">{step.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{step.detail}</p>
          </li>
        ))}
      </ol>
      <section className="mt-8 border-2 border-ink bg-yellow p-5 text-ink">
        <h2 className="font-display text-3xl font-bold uppercase">Applications are not open</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed">
          There is no account, payment, or listing form on this site yet. When the directory opens, businesses will be able to publish a profile and an optional local deal from here.
        </p>
      </section>
    </main>
  );
}
