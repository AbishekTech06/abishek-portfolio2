import { BookOpenCheck, Briefcase, FolderGit2, GraduationCap, Sparkles } from "lucide-react";
import { aboutParagraphs, interests, internships, profile, projects } from "./portfolio";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { GlassCard } from "./GlassCard";
import { Badge } from "./Badge";

const facts = [
  { icon: GraduationCap, label: "Degree", value: `${profile.degree} AI & DS`, sub: profile.period },
  { icon: BookOpenCheck, label: "CGPA", value: profile.cgpa, sub: "VSB Engineering College" },
  { icon: FolderGit2, label: "Projects", value: String(projects.length), sub: "AI, ML & Analytics" },
  { icon: Briefcase, label: "Internships", value: String(internships.length), sub: "CodeAlpha · EdBytes" },
];

const highlights = [
  {
    period: profile.period,
    title: "B.Tech in Artificial Intelligence & Data Science",
    detail: `${profile.college} · Maintaining ${profile.cgpa} CGPA`,
  },
  {
    period: "Hands-on",
    title: "Data Science & Analytics Internships",
    detail: "Applied Python, ML classification, EDA, SQL, and visualization across CodeAlpha & EdBytes",
  },
  {
    period: "Focus",
    title: "AI, Machine Learning & Full Stack Engineering",
    detail: "Transforming ideas into practical applications and continuously leveling up technical depth",
  },
];

export function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="Curious engineer, learning by building.">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <GlassCard className="h-full p-7 sm:p-9">
            <div className="space-y-4 text-[15px] leading-relaxed text-muted sm:text-base">
              {aboutParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-accent">
                <Sparkles size={14} /> Areas of interest
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {interests.map((i) => (
                  <Badge key={i}>{i}</Badge>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">Journey highlights</p>
              <ol className="mt-4 space-y-4 border-l border-accent-hot/30 pl-4">
                {highlights.map((h) => (
                  <li key={h.title} className="relative">
                    <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-strong shadow-[0_0_12px_rgba(255,20,147,0.8)]" />
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">{h.period}</span>
                    <h3 className="font-display text-sm font-semibold text-fg sm:text-base">{h.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted sm:text-sm">{h.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </GlassCard>
        </Reveal>

        <div className="space-y-4 self-start">
          <Reveal>
            <GlassCard className="neon-border flex items-center gap-4 p-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-accent-hot/60 bg-bg-soft shadow-[0_0_24px_-4px_rgba(255,20,147,0.6)]">
                <img
                  src={profile.photo.src450}
                  srcSet={`${profile.photo.src450} 450w, ${profile.photo.src900} 900w`}
                  sizes="80px"
                  alt="Abishek K."
                  width={450}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-[1.07] object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Profile</p>
                <p className="mt-0.5 font-display text-lg font-semibold text-fg">{profile.shortName}.</p>
                <p className="text-xs text-muted">{profile.college}</p>
              </div>
            </GlassCard>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {facts.map(({ icon: Icon, label, value, sub }, i) => (
              <Reveal key={label} delay={0.08 * i}>
                <GlassCard className="h-full p-5 transition-transform duration-300 hover:-translate-y-1">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-strong/15 text-accent">
                    <Icon size={20} />
                  </span>
                  <p className="mt-4 font-display text-xl font-semibold leading-tight text-gradient sm:text-2xl">{value}</p>
                  <p className="mt-1 text-xs font-medium text-fg/90">{label}</p>
                  <p className="mt-0.5 text-xs text-muted/85">{sub}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
