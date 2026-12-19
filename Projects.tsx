import { ExternalLink } from "lucide-react";
import { projects, type Project } from "../data/portfolio";
import { Section } from "../components/ui/Section";
import { Reveal } from "../components/ui/Reveal";
import { GlassCard } from "../components/ui/GlassCard";
import { Badge } from "../components/ui/Badge";
import { ButtonLink, external } from "../components/ui/Button";
import { GithubIcon } from "../components/ui/Icons";

function ProjectCard({ project }: { project: Project }) {
  return (
    <GlassCard className={`group flex h-full flex-col p-7 transition-transform duration-500 hover:-translate-y-1 sm:p-8 ${project.featured ? "border-accent/30" : ""}`}>
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-sm text-accent">{project.index}</span>
        <span className="rounded-full border border-line px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-muted">{project.category}</span>
      </div>
      <h3 className={`mt-5 font-display font-semibold tracking-tight ${project.featured ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>{project.name}</h3>
      <p className="mt-1.5 text-sm font-medium text-accent">{project.subtitle}</p>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted">{project.description}</p>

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
            <ButtonLink href={project.github} {...external} size="sm" variant="outline" aria-label={`${project.name} source code on GitHub (opens in a new tab)`}>
              <GithubIcon className="h-[15px] w-[15px]" /> GitHub
            </ButtonLink>
          )}
        </div>
      )}
    </GlassCard>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="03 — Projects" title="Featured work." subtitle="Practical projects across AI, machine learning, data analysis and web.">
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={0.05 * (i % 3)} className={p.featured ? "lg:col-span-2" : ""}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
