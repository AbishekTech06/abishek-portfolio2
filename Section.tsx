import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = { id: string; eyebrow: string; title: string; subtitle?: string; children: ReactNode };

export function Section({ id, eyebrow, title, subtitle, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h2>
          {subtitle && <p className="mt-4 text-base text-muted sm:text-lg">{subtitle}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
