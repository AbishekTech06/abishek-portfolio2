import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/portfolio";

/**
 * Circular portrait with an emerald glow. Crops slightly inside the frame so the
 * edge of the supplied artwork never shows. Falls back to initials if the file fails to load.
 */
export function ProfilePhoto() {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative mx-auto aspect-square w-[min(78vw,400px)]"
    >
      {/* ambient glow */}
      <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-accent-strong/25 blur-[70px]" />
      {/* rotating gradient ring */}
      <div
        aria-hidden="true"
        className="spin-slow absolute -inset-[5px] rounded-full opacity-90"
        style={{ background: "conic-gradient(from 0deg, transparent 0deg, var(--accent-strong) 90deg, var(--accent) 140deg, transparent 220deg, transparent 360deg)" }}
      />
      <div aria-hidden="true" className="absolute -inset-[1px] rounded-full bg-bg" />
      <div className="relative h-full w-full overflow-hidden rounded-full border border-accent/40 bg-bg-soft shadow-[0_0_80px_-10px_rgba(16,185,129,0.55)]">
        {!loaded && !failed && <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-glass-strong" />}
        {failed ? (
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-accent-deep to-bg-soft font-display text-7xl font-bold text-on-accent" role="img" aria-label="Abishek K">
            AK
          </div>
        ) : (
          <img
            src={profile.photo.src900}
            srcSet={`${profile.photo.src450} 450w, ${profile.photo.src900} 900w`}
            sizes="(max-width: 640px) 78vw, 400px"
            alt="Portrait of Abishek K"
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
    </motion.div>
  );
}
