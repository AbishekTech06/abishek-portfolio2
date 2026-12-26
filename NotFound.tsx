import { ArrowLeft, Sparkles } from "lucide-react";
import { ButtonLink } from "./Button";

export function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-20 text-center">
      <div className="glass neon-border max-w-md rounded-3xl p-8 sm:p-10">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent-strong/15 text-accent">
          <Sparkles size={26} />
        </span>
        <p className="mt-5 font-mono text-xs uppercase tracking-[0.26em] text-accent">Error 404</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-gradient">Page not found</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The route you requested doesn&apos;t exist on this portfolio. Head back to the main page to explore projects and skills.
        </p>
        <div className="mt-7 flex justify-center">
          <ButtonLink href="/">
            <ArrowLeft size={16} /> Back to Portfolio
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
