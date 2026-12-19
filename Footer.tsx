import { Mail } from "lucide-react";
import { navItems, profile } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";
import { external } from "./ui/Button";

export function Footer() {
  const year = new Date().getFullYear();
  const social = "grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent";
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-xl font-semibold">{profile.shortName}</p>
            <p className="mt-2 text-sm text-muted">
              {profile.degree} {profile.department} · {profile.college}
            </p>
            <div className="mt-5 flex gap-2.5">
              <a href={profile.github} {...external} aria-label="GitHub profile" className={social}><GithubIcon className="h-[18px] w-[18px]" /></a>
              <a href={profile.linkedin} {...external} aria-label="LinkedIn profile" className={social}><LinkedinIcon className="h-[18px] w-[18px]" /></a>
              <a href={`mailto:${profile.email}`} aria-label="Send an email" className={social}><Mail size={18} /></a>
            </div>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm text-muted">
              {navItems.map((n) => (
                <li key={n.id}><a href={`#${n.id}`} className="transition-colors hover:text-accent">{n.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>© {year} {profile.shortName}. All rights reserved.</p>
          <p>Built with React, Vite, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
