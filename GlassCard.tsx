import type { HTMLAttributes, MouseEvent } from "react";

/** Glass surface with a soft neon-pink spotlight that follows the pointer. */
export function GlassCard({ className = "", onMouseMove, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    onMouseMove?.(e);
  };
  return (
    <div
      className={`glass spotlight rounded-3xl transition-colors duration-300 hover:border-accent-hot/45 ${className}`}
      onMouseMove={handleMove}
      {...rest}
    >
      <div className="relative">{children}</div>
    </div>
  );
}
