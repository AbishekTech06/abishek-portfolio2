import { GraduationCap, School } from "lucide-react";
import { education } from "../data/portfolio";
import { Section } from "../components/ui/Section";
import { Reveal } from "../components/ui/Reveal";
import { GlassCard } from "../components/ui/GlassCard";

export function Education() {
  return (
    <Section id="education" eyebrow="05 — Education" title="Academic journey.">
      <ol className="relative ml-3 space-y-6 border-l border-line sm:ml-5">
        {education.map((e, i) => (
          <Reveal key={e.title} delay={0.08 * i}>
            <li className="relative pl-8 sm:pl-12">
              <span
                className={`absolute -left-[17px] top-6 grid h-8 w-8 place-items-center rounded-full border bg-bg ${
                  e.current ? "border-accent/60 text-accent shadow-[0_0_24px_-4px_rgba(16,185,129,0.6)]" : "border-line text-muted"
                }`}
              >
                {e.current ? <GraduationCap size={15} /> : <School size={15} />}
              </span>
              <GlassCard className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold sm:text-xl">{e.title}</h3>
                    {e.place && <p className="mt-1 text-sm text-muted">{e.place}</p>}
                  </div>
                  {e.period && (
                    <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{e.period}</span>
                  )}
                </div>
                <p className="mt-4 inline-flex rounded-full bg-accent-strong/12 px-3.5 py-1 text-sm font-semibold text-accent">{e.score}</p>
              </GlassCard>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
