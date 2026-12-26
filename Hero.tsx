import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Mail, MapPin } from "lucide-react";
import { certifications, internships, profile, projects, typingRoles } from "./portfolio";
import { useTypewriter } from "./useTypewriter";
import { ButtonLink, external } from "./Button";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { ProfilePhoto } from "./ProfilePhoto";
import { ResumeButton } from "./ResumeButton";

const heroStats = [
  { label: "B.Tech CGPA", value: profile.cgpa },
  { label: "Projects", value: String(projects.length) },
  { label: "Internships", value: String(internships.length) },
  { label: "Certifications", value: String(certifications.length) },
];

export function Hero() {
  const reduce = useReducedMotion();
  const role = useTypewriter(typingRoles, { enabled: !reduce });
  const fade = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 20 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  });
  const social =
    "glass grid h-11 w-11 place-items-center rounded-full text-muted transition-all hover:-translate-y-0.5 hover:border-accent-hot hover:text-accent hover:shadow-[0_0_20px_-4px_rgba(255,20,147,0.65)]";

  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-screen flex-col justify-center overflow-x-clip pb-16 pt-28 sm:pt-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        {/* LEFT SIDE: Portrait highlight */}
        <div className="relative order-1">
          <ProfilePhoto />
        </div>

        {/* RIGHT SIDE: Introduction, CTAs, Socials, Verified Stats */}
        <div className="order-2 text-center lg:text-left">
          <motion.p {...fade(0.05)} className="glass mx-auto inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted lg:mx-0">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent-strong" />
            Hello, I&apos;m · B.Tech AI &amp; Data Science ({profile.period})
          </motion.p>

          <motion.h1 {...fade(0.12)} className="mt-5 font-display text-5xl font-bold leading-[1.03] tracking-tight sm:text-7xl">
            <span className="text-gradient">{profile.shortName}.</span>
          </motion.h1>

          <motion.p {...fade(0.18)} className="mt-3 font-display text-lg font-medium text-fg/90 sm:text-xl">
            AI &amp; Data Science Student · Aspiring AI/ML Engineer
          </motion.p>

          <motion.p
            {...fade(0.24)}
            className="mt-3 flex h-8 items-center justify-center gap-1 font-mono text-sm text-accent sm:text-base lg:justify-start"
            aria-label={typingRoles.join(", ")}
          >
            <span aria-hidden="true">
              {role}
              <span className="caret ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-accent-hot" />
            </span>
          </motion.p>

          <motion.p {...fade(0.3)} className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base lg:mx-0">
            {profile.intro}
          </motion.p>

          <motion.div {...fade(0.38)} className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <ResumeButton />
            <ButtonLink href="#projects">
              View Projects <ArrowRight size={17} />
            </ButtonLink>
          </motion.div>

          <motion.div {...fade(0.44)} className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href={profile.github} {...external} aria-label="GitHub profile (opens in a new tab)" className={social}>
              <GithubIcon className="h-5 w-5" />
            </a>
            <a href={profile.linkedin} {...external} aria-label="LinkedIn profile (opens in a new tab)" className={social}>
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Send email" className={social}>
              <Mail size={19} />
            </a>
            <span className="ml-1 hidden items-center gap-1.5 text-sm text-muted sm:inline-flex">
              <MapPin size={15} className="text-accent" /> {profile.location}
            </span>
          </motion.div>

          {/* Verified portfolio statistics */}
          <motion.dl {...fade(0.5)} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {heroStats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl px-4 py-3 text-center lg:text-left">
                <dt className="text-[11px] uppercase tracking-wider text-muted">{stat.label}</dt>
                <dd className="mt-1 font-display text-xl font-bold text-accent">{stat.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>

      {/* Scroll-down indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75 }}
        className="mx-auto mt-12 hidden items-center gap-2 rounded-full border border-line bg-glass px-4 py-2 text-xs text-muted transition-colors hover:border-accent-hot hover:text-accent sm:inline-flex"
      >
        <span>Scroll to explore</span>
        <ArrowDown size={14} className="animate-bounce text-accent" />
      </motion.a>
    </section>
  );
}
