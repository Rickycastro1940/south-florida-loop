import type { ReactNode } from "react";

export function PageIntro({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <header className="max-w-3xl">
      <p className="inline-block bg-pink px-3 py-1 font-display text-sm font-bold tracking-wide text-ink uppercase">
        {kicker}
      </p>
      <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-paper uppercase leading-[0.9] md:text-7xl">
        {title}
      </h1>
      <div className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{children}</div>
    </header>
  );
}
