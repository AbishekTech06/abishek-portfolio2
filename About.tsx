import { BookOpenCheck, FolderGit2, GraduationCap, Briefcase } from "lucide-react";
import { aboutParagraphs, interests, internships, profile, projects } from "../data/portfolio";
import { Section } from "../components/ui/Section";
import { Reveal } from "../components/ui/Reveal";
import { GlassCard } from "../components/ui/GlassCard";
import { Badge } from "../components/ui/Badge";

const facts = [
  { icon: GraduationCap, label: "Degree", value: `${profile.degree} AI & DS`, sub: profile.period },
  { icon: BookOpenCheck, label: "CGPA", value: profile.cgpa, sub: "B.Tech" },
  { icon: FolderGit2, label: "Featured projects", value: String(projects.length), sub: "Listed below" },
  { icon: Briefcase, label: "Internships", value: String(internships.length), sub: "CodeAlpha · EdBytes" },
];

export function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="Curious engineer, learning by building.">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <GlassCard className="h-full p-7 sm:p-9">
            <div className="space-y-5 text-[15px] leading-relaxed text-muted sm:text-base">
              {aboutParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.22em] text-accent">Areas of interest</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {interests.map((i) => (
                <Badge key={i}>{i}</Badge>
              ))}
            </div>
          </GlassCard>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {facts.map(({ icon: Icon, label, value, sub }, i) => (
            <Reveal key={label} delay={0.08 * i}>
              <GlassCard className="h-full p-5">
                <Icon size={20} className="text-accent" />
                <p className="mt-4 font-display text-xl font-semibold leading-tight sm:text-2xl">{value}</p>
                <p className="mt-1 text-xs text-muted">{label}</p>
                <p className="text-xs text-muted/80">{sub}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
