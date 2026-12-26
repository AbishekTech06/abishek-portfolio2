import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, CheckCircle2, Clock, Eye, X } from "lucide-react";
import { certifications } from "./portfolio";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { GlassCard } from "./GlassCard";
import { Button } from "./Button";

type Cert = (typeof certifications)[number];

export function Certifications() {
  const [selected, setSelected] = useState<Cert | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Section id="certifications" eyebrow="06 — Certifications" title="Learning, certified.">
      <div className="grid gap-5 md:grid-cols-3">
        {certifications.map((c, i) => {
          const inProgress = c.status === "In Progress";
          return (
            <Reveal key={c.title} delay={0.07 * i}>
              <GlassCard className="flex h-full flex-col p-7 transition-transform duration-300 hover:-translate-y-1">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent-hot/30 bg-accent-strong/15 text-accent">
                  <Award size={21} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold leading-snug">{c.title}</h3>
                {c.issuer && <p className="mt-1.5 text-sm text-muted">{c.issuer}</p>}
                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <p
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                      inProgress ? "border-line text-muted" : "border-accent-hot/40 bg-accent-strong/15 text-accent"
                    }`}
                  >
                    {inProgress ? <Clock size={13} /> : <CheckCircle2 size={13} />}
                    {c.status}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelected(c)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-accent-hot hover:text-accent"
                    aria-label={`Preview ${c.title} details`}
                  >
                    <Eye size={13} /> Preview
                  </button>
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>

      {/* Certificate preview modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[85] grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass neon-border relative w-full max-w-md rounded-3xl p-7 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
                className="glass absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:text-accent"
              >
                <X size={17} />
              </button>

              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-strong/15 text-accent">
                <Award size={24} />
              </span>
              <p className="mt-5 font-mono text-xs uppercase tracking-[0.22em] text-accent">Certification Record</p>
              <h3 id="cert-modal-title" className="mt-2 font-display text-2xl font-semibold">
                {selected.title}
              </h3>
              <dl className="mt-5 space-y-3 rounded-2xl border border-line bg-bg-soft/60 p-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Issuing Organization</dt>
                  <dd className="font-medium text-fg">{selected.issuer || "Self-paced / Ongoing"}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Status</dt>
                  <dd className="font-medium text-accent">{selected.status}</dd>
                </div>
              </dl>
              <div className="mt-6 flex justify-end">
                <Button type="button" size="sm" variant="outline" onClick={() => setSelected(null)}>
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
