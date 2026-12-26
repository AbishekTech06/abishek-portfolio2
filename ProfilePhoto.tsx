import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, Cpu, Crown, Sparkles, Terminal } from "lucide-react";
import { profile } from "./portfolio";

/**
 * Circular neon-pink portrait frame preserving Abishek's original photograph,
 * enhanced with pink atmospheric lighting, animated ring, crown accent, and floating icons.
 */
export function ProfilePhoto() {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();

  const floatBadge = "glass neon-border absolute hidden h-10 w-10 place-items-center rounded-2xl text-accent sm:grid";

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className="relative mx-auto aspect-square w-[min(78vw,400px)]"
    >
      {/* Subtle pink atmospheric lighting */}
      <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-accent-strong/25 blur-[80px]" />
      <div aria-hidden="true" className="absolute -inset-4 rounded-full bg-accent-hot/15 blur-[40px]" />

      {/* Small crown accent above the portrait */}
      <motion.div
        aria-hidden="true"
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="glass neon-border absolute -top-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium text-accent shadow-[0_0_24px_-4px_rgba(255,20,147,0.65)]"
      >
        <Crown size={14} className="text-accent-hot" />
        <span className="font-mono tracking-wider text-fg/90">AI · DEV</span>
      </motion.div>

      {/* Rotating neon pink gradient ring */}
      <div
        aria-hidden="true"
        className="spin-slow absolute -inset-[5px] rounded-full opacity-95"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, var(--accent-strong) 80deg, var(--accent) 145deg, transparent 225deg, transparent 360deg)",
        }}
      />
      <div aria-hidden="true" className="absolute -inset-[1px] rounded-full bg-bg" />

      {/* Portrait container */}
      <div className="relative h-full w-full overflow-hidden rounded-full border border-accent-hot/50 bg-bg-soft shadow-[0_0_80px_-10px_rgba(255,20,147,0.6)]">
        {!loaded && !failed && <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-glass-strong" />}
        {failed ? (
          <div
            className="grid h-full w-full place-items-center bg-gradient-to-br from-accent-deep to-bg-soft font-display text-7xl font-bold text-on-accent"
            role="img"
            aria-label="Abishek K."
          >
            AK
          </div>
        ) : (
          <img
            src={profile.photo.src900}
            srcSet={`${profile.photo.src450} 450w, ${profile.photo.src900} 900w`}
            sizes="(max-width: 640px) 78vw, 400px"
            alt="Portrait of Abishek K."
            width={900}
            height={900}
            fetchPriority="high"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`h-full w-full scale-[1.07] object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>

      {/* Subtle floating AI / code icons */}
      <div aria-hidden="true" className={`${floatBadge} float-y -left-3 top-12`}>
        <Cpu size={18} />
      </div>
      <div aria-hidden="true" className={`${floatBadge} float-y -right-3 top-16`} style={{ animationDelay: "1.2s" }}>
        <Code2 size={18} />
      </div>
      <div aria-hidden="true" className={`${floatBadge} float-y -right-2 bottom-16`} style={{ animationDelay: "2.1s" }}>
        <Terminal size={17} />
      </div>
      <div
        aria-hidden="true"
        className="glass neon-border float-y absolute -bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11px] text-muted"
        style={{ animationDelay: "0.7s" }}
      >
        <Sparkles size={13} className="text-accent-hot" />
        <span>Learn · Code · Build · Grow</span>
      </div>
    </motion.div>
  );
}
