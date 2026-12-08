import type { Metadata } from "next";
import { hubSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Business Hub",
  description: "How Miami and Broward businesses will join South Florida Loop.",
};

export default function BusinessPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm font-medium tracking-[0.18em] text-sea uppercase">Business Hub</p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-none">A home for the businesses that make the loop worth walking.</h1>
      <p className="mt-5 max-w-2xl text-lg text-ink/75">
        The hub is for owners in Miami-Dade and Broward. Listings are not open yet. This page shows what joining will include.
      </p>
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {hubSteps.map((step, index) => (
          <li key={step.title} className="rounded-[1.75rem] bg-palm p-6 text-foam">
            <p className="text-sm text-gold">Step {index + 1}</p>
            <h2 className="mt-3 font-serif text-2xl">{step.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-foam/80">{step.detail}</p>
          </li>
        ))}
      </ol>
      <section className="mt-10 rounded-[1.75rem] border border-line bg-foam p-6">
        <h2 className="font-serif text-2xl">Applications are not open</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75">
          There is no account, payment, or listing form on this site yet. When the directory opens, businesses will be able to publish a profile and an optional local deal from here.
        </p>
      </section>
    </main>
  );
}
