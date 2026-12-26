import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, BrainCircuit, ExternalLink, Globe, Layers } from "lucide-react";
import { projects, type Project } from "./portfolio";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { GlassCard } from "./GlassCard";
import { Badge } from "./Badge";
import { ButtonLink, external } from "./Button";
import { GithubIcon } from "./Icons";

type FilterKey = "All" | "AI & ML" | "Data Science & Analytics" | "Web";

const filters: FilterKey[] = ["All", "AI & ML", "Data Science & Analytics", "Web"];

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === "All") return true;
  const cat = project.category.toLowerCase();
  if (filter === "AI & ML") return cat.includes("ai") || cat.includes("machine learning");
  if (filter === "Data Science & Analytics") return cat.includes("data");
  if (filter === "Web") return cat.includes("web") || Boolean(project.demo);
  return true;
}

function previewIcon(category: string) {
  const c = category.toLowerCase();
  if (c.includes("ai") || c.includes("machine learning")) return BrainCircuit;
  if (c.includes("data")) return BarChart3;
  if (c.includes("web")) return Globe;
  return Layers;
}

function ProjectCard({ project }: { project: Project }) {
  const PreviewIcon = previewIcon(project.category);

  return (
    <GlassCard
      className={`group flex h-full flex-col overflow-hidden p-0 transition-transform duration-500 hover:-translate-y-1.5 ${
        project.featured ? "neon-border" : ""
      }`}
    >
      {/* Visual preview banner */}
      <div className="relative overflow-hidden border-b border-line bg-gradient-to-br from-accent-strong/20 via-bg-soft to-bg px-6 py-5 sm:px-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-hot/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
        />
        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent-hot/40 bg-bg/70 text-accent shadow-[0_0_20px_-6px_rgba(255,20,147,0.65)]">
              <PreviewIcon size={19} />
            </span>
            <div>
              <span className="font-mono text-xs text-accent">{project.index}</span>
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted">{project.category}</p>
            </div>
          </div>
          {project.demo && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-hot/40 bg-accent-strong/15 px-2.5 py-1 text-[11px] font-medium text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-hot" />
              Live
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className={`font-display font-semibold tracking-tight ${project.featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>
          {project.name}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-accent">{project.subtitle}</p>
        <p className="mt-3.5 flex-1 text-[15px] leading-relaxed text-muted">{project.description}</p>

        <div className="mt-6">
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{project.tagsLabel}</p>
          <ul className="flex flex-wrap gap-2" aria-label={project.tagsLabel}>
            {project.tags.map((t) => (
              <li key={t}>
                <Badge>{t}</Badge>
              </li>
            ))}
          </ul>
        </div>

        {(project.github || project.demo) && (
          <div className="mt-7 flex flex-wrap gap-3">
            {project.demo && (
              <ButtonLink href={project.demo} {...external} size="sm" aria-label={`Live demo of ${project.name} (opens in a new tab)`}>
                <ExternalLink size={15} /> Live Demo
              </ButtonLink>
            )}
            {project.github && (
              <ButtonLink
                href={project.github}
                {...external}
                size="sm"
                variant="outline"
                aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
              >
                <GithubIcon className="h-[15px] w-[15px]" /> GitHub
              </ButtonLink>
            )}
          </div>
        )}
      </div>
    </GlassCard>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");

  const filtered = useMemo(() => projects.filter((p) => matchesFilter(p, activeFilter)), [activeFilter]);

  return (
    <Section
      id="projects"
      eyebrow="03 — Projects"
      title="Featured work."
      subtitle="Verified projects across AI, machine learning, data science, and web prototypes."
    >
      {/* Category filter bar */}
      <Reveal className="mb-8">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {filters.map((f) => {
            const active = activeFilter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFilter(f)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-[13px] ${
                  active
                    ? "bg-gradient-to-r from-accent-strong to-accent-hot text-on-accent shadow-[0_6px_22px_-6px_rgba(255,20,147,0.75)]"
                    : "glass text-muted hover:border-accent-hot/50 hover:text-fg"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-5 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className={p.featured && activeFilter === "All" ? "lg:col-span-2" : ""}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
