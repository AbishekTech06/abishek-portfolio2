import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, GraduationCap, MapPin, Send } from "lucide-react";
import { profile, typingRoles } from "../data/portfolio";
import { useTypewriter } from "../hooks/useTypewriter";
import { ButtonLink, external } from "../components/ui/Button";
import { GithubIcon, LinkedinIcon } from "../components/ui/Icons";
import { ProfilePhoto } from "../components/ProfilePhoto";
import { ResumeButton } from "../components/ResumeButton";

export function Hero() {
  const reduce = useReducedMotion();
  const role = useTypewriter(typingRoles, { enabled: !reduce });
  const fade = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 22 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  });
  const social = "glass grid h-11 w-11 place-items-center rounded-full text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent";

  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-screen items-center overflow-x-clip pb-16 pt-28 sm:pt-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p {...fade(0.05)} className="glass mx-auto inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted lg:mx-0">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
            B.Tech AI &amp; Data Science · {profile.period}
          </motion.p>

          <motion.h1 {...fade(0.12)} className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="mt-4 flex h-8 items-center justify-center gap-1 font-mono text-base text-accent sm:text-lg lg:justify-start" aria-label={typingRoles.join(", ")}>
            <span aria-hidden="true">
              {role}
              <span className="caret ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-accent" />
            </span>
          </motion.p>

          <motion.h2 {...fade(0.28)} className="mx-auto mt-6 max-w-xl font-display text-xl font-medium leading-snug text-fg sm:text-2xl lg:mx-0">
            {profile.headline}
          </motion.h2>

          <motion.p {...fade(0.34)} className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base lg:mx-0">
            {profile.intro}
          </motion.p>

          <motion.div {...fade(0.42)} className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <ButtonLink href="#projects">
              Explore My Projects <ArrowRight size={17} />
            </ButtonLink>
            <ResumeButton />
            <ButtonLink href="#contact" variant="outline">
              <Send size={16} /> Contact Me
            </ButtonLink>
          </motion.div>

          <motion.div {...fade(0.5)} className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
            <a href={profile.github} {...external} aria-label="GitHub profile (opens in a new tab)" className={social}>
              <GithubIcon className="h-5 w-5" />
            </a>
            <a href={profile.linkedin} {...external} aria-label="LinkedIn profile (opens in a new tab)" className={social}>
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <span className="ml-2 hidden items-center gap-1.5 text-sm text-muted sm:inline-flex">
              <MapPin size={15} className="text-accent" /> {profile.location}
            </span>
          </motion.div>
        </div>

        <div className="relative order-1 lg:order-2">
          <ProfilePhoto />
          <motion.div {...fade(0.9)} className="float-y glass absolute -left-1 bottom-6 bg-bg/85 hidden items-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:flex lg:-left-6">
            <GraduationCap size={17} className="text-accent" />
            <span>
              <span className="block font-medium">VSB Engineering College</span>
              <span className="text-muted">CGPA {profile.cgpa}</span>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
