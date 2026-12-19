import { BarChart3, Code2, Globe, Sprout, Wrench } from "lucide-react";
import { currentlyLearning, skillCategories, type SkillCategory } from "../data/portfolio";
import { Section } from "../components/ui/Section";
import { Reveal } from "../components/ui/Reveal";
import { GlassCard } from "../components/ui/GlassCard";
import { Badge } from "../components/ui/Badge";

const icons: Record<SkillCategory["icon"], typeof Code2> = { code: Code2, chart: BarChart3, globe: Globe, wrench: Wrench };

export function Skills() {
  return (
    <Section id="skills" eyebrow="02 — Skills" title="Technical toolkit." subtitle="Grouped by area. These are the tools I use in my projects and coursework.">
      <div className="grid gap-5 sm:grid-cols-2">
        {skillCategories.map((cat, i) => {
          const Icon = icons[cat.icon];
          return (
            <Reveal key={cat.title} delay={0.06 * i}>
              <GlassCard className="h-full p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-strong/15 text-accent">
                    <Icon size={21} />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{cat.title}</h3>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${cat.title} skills`}>
                  {cat.items.map((s) => (
                    <li key={s}>
                      <Badge>{s}</Badge>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          );
        })}

        <Reveal className="sm:col-span-2" delay={0.1}>
          <GlassCard className="border-accent/30 p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-strong/15 text-accent">
                  <Sprout size={21} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">Currently learning</h3>
                  <p className="text-sm text-muted">Actively building these next.</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2" aria-label="Currently learning">
                {currentlyLearning.map((s) => (
                  <li key={s}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-strong/10 px-3.5 py-1.5 text-[13px] font-medium text-accent">
                      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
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
