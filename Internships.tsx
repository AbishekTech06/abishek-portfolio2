import { Briefcase } from "lucide-react";
import { internships, projects } from "../data/portfolio";
import { Section } from "../components/ui/Section";
import { Reveal } from "../components/ui/Reveal";
import { GlassCard } from "../components/ui/GlassCard";

export function Internships() {
  return (
    <Section id="experience" eyebrow="04 — Internships" title="Hands-on experience.">
      <ol className="relative ml-3 space-y-8 border-l border-line sm:ml-5">
        {internships.map((item, i) => (
          <Reveal key={item.company} delay={0.08 * i}>
            <li className="relative pl-8 sm:pl-12">
              <span className="absolute -left-[17px] top-6 grid h-8 w-8 place-items-center rounded-full border border-accent/50 bg-bg text-accent shadow-[0_0_24px_-4px_rgba(16,185,129,0.6)]">
                <Briefcase size={15} />
              </span>
              <GlassCard className="p-7">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">{item.company}</p>
                <h3 className="mt-2 font-display text-xl font-semibold sm:text-2xl">{item.role}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.work}</p>
                <p className="mt-5 text-xs text-muted">Related projects</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {item.projectIds.map((id) => {
                    const p = projects.find((x) => x.id === id);
                    return p ? (
                      <li key={id}>
                        <a href="#projects" className="inline-flex rounded-full border border-line px-3 py-1 text-[13px] text-fg/90 transition-colors hover:border-accent hover:text-accent">
                          {p.name}
                        </a>
                      </li>
                    ) : null;
                  })}
                </ul>
              </GlassCard>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
