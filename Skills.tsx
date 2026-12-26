import { BarChart3, Code2, Globe, Sprout, Wrench } from "lucide-react";
import { currentlyLearning, skillCategories, type SkillCategory } from "./portfolio";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { GlassCard } from "./GlassCard";

const icons: Record<SkillCategory["icon"], typeof Code2> = {
  code: Code2,
  chart: BarChart3,
  globe: Globe,
  wrench: Wrench,
};

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="02 — Skills"
      title="Technical toolkit."
      subtitle="Verified technologies and tools used across my AI, data science, and web projects."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {skillCategories.map((cat, i) => {
          const Icon = icons[cat.icon];
          return (
            <Reveal key={cat.title} delay={0.06 * i}>
              <GlassCard className="group h-full p-7 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent-hot/30 bg-accent-strong/15 text-accent shadow-[0_0_20px_-6px_rgba(255,20,147,0.5)]">
                      <Icon size={21} />
                    </span>
                    <h3 className="font-display text-lg font-semibold">{cat.title}</h3>
                  </div>
                  <span className="font-mono text-xs text-muted">{cat.items.length} tools</span>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2.5" aria-label={`${cat.title} skills`}>
                  {cat.items.map((s) => (
                    <li key={s}>
                      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-glass-strong px-3.5 py-1.5 text-[13px] font-medium text-fg/95 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-hot/60 hover:text-accent hover:shadow-[0_0_18px_-6px_rgba(255,20,147,0.6)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-hot" aria-hidden="true" />
                        {s}
                      </span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          );
        })}

        <Reveal className="sm:col-span-2" delay={0.1}>
          <GlassCard className="neon-border p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-strong/15 text-accent">
                  <Sprout size={21} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">Currently learning</h3>
                  <p className="text-sm text-muted">Actively expanding my analytics and Python skillset.</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2" aria-label="Currently learning">
                {currentlyLearning.map((s) => (
                  <li key={s}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent-hot/45 bg-accent-strong/15 px-3.5 py-1.5 text-[13px] font-medium text-accent">
                      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent-hot" />
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  );
}
