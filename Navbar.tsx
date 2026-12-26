import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navItems, profile } from "./portfolio";
import { useActiveSection } from "./useActiveSection";
import type { Theme } from "./useTheme";

const ids = navItems.map((n) => n.id);

export function Navbar({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const currentActive = active || "top";

  const themeBtn = (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="glass grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:border-accent-hot/60 hover:text-accent"
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled || open ? "glass neon-border" : "border border-transparent bg-bg/35 backdrop-blur-md"
        }`}
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-display text-[15px] font-semibold tracking-tight"
          aria-label="Abishek K., back to top"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-accent-hot/60 bg-gradient-to-br from-accent-strong via-accent-hot to-accent font-display text-[13px] font-bold tracking-tight text-on-accent shadow-[0_0_22px_-3px_rgba(255,20,147,0.85)] transition-transform duration-300 group-hover:scale-105">
            AK
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-fg sm:text-[15px]">
            {profile.shortName}.
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = currentActive === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative z-10 block rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    isActive ? "text-accent" : "text-muted hover:text-fg"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-accent-hot/40 bg-accent-strong/15"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          {themeBtn}
          <button
            type="button"
            className="glass grid h-10 w-10 place-items-center rounded-full text-fg lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass neon-border mx-auto mt-2 max-w-6xl rounded-3xl p-4 lg:hidden"
          >
            <ul className="grid gap-1">
              {navItems.map((item) => {
                const isActive = currentActive === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className={`block rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive ? "bg-accent-strong/15 text-accent" : "text-muted hover:bg-glass-strong hover:text-fg"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
