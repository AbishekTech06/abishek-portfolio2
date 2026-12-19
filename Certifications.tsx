import { Award, CheckCircle2, Clock } from "lucide-react";
import { certifications } from "../data/portfolio";
import { Section } from "../components/ui/Section";
import { Reveal } from "../components/ui/Reveal";
import { GlassCard } from "../components/ui/GlassCard";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="06 — Certifications" title="Learning, certified.">
      <div className="grid gap-5 md:grid-cols-3">
        {certifications.map((c, i) => {
          const inProgress = c.status === "In Progress";
          return (
            <Reveal key={c.title} delay={0.07 * i}>
              <GlassCard className="flex h-full flex-col p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-strong/15 text-accent">
                  <Award size={21} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold leading-snug">{c.title}</h3>
                {c.issuer && <p className="mt-1.5 text-sm text-muted">{c.issuer}</p>}
                <div className="mt-auto pt-6">
                  <p
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                      inProgress ? "border-line text-muted" : "border-accent/40 bg-accent-strong/10 text-accent"
                    }`}
                  >
                    {inProgress ? <Clock size={13} /> : <CheckCircle2 size={13} />}
                    {c.status}
                  </p>
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
