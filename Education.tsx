import { GraduationCap, School } from "lucide-react";
import { education } from "./portfolio";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { GlassCard } from "./GlassCard";

export function Education() {
  return (
    <Section id="education" eyebrow="05 — Education" title="Academic journey.">
      <ol className="relative ml-3 space-y-6 border-l border-accent-hot/25 sm:ml-5">
        {education.map((e, i) => (
          <Reveal key={e.title} delay={0.08 * i}>
            <li className="relative pl-8 sm:pl-12">
              <span
                className={`absolute -left-[17px] top-6 grid h-8 w-8 place-items-center rounded-full border bg-bg ${
                  e.current
                    ? "border-accent-hot/70 text-accent shadow-[0_0_24px_-4px_rgba(255,20,147,0.7)]"
                    : "border-line text-muted"
                }`}
              >
                {e.current ? <GraduationCap size={15} /> : <School size={15} />}
              </span>
              <GlassCard className={`p-6 sm:p-7 ${e.current ? "neon-border" : ""}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold sm:text-xl">{e.title}</h3>
                    {e.place && <p className="mt-1 text-sm text-muted">{e.place}</p>}
                  </div>
                  {e.period && (
                    <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{e.period}</span>
                  )}
                </div>
                <p className="mt-4 inline-flex rounded-full border border-accent-hot/35 bg-accent-strong/15 px-3.5 py-1 text-sm font-semibold text-accent">
                  {e.score}
                </p>
              </GlassCard>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
