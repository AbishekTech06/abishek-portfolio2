import type { ReactNode } from "react";

export function Badge({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "accent" }) {
  const toneClass =
    tone === "accent"
      ? "border-accent-hot/45 bg-accent-strong/15 text-accent"
      : "border-line bg-glass text-fg/90 hover:border-accent-hot/60 hover:text-accent";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[13px] font-medium transition-colors duration-300 ${toneClass}`}
    >
      {children}
    </span>
  );
}
