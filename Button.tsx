import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-300 focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]";
const sizes: Record<Size, string> = { md: "px-6 py-3 text-sm", sm: "px-4 py-2 text-[13px]" };
const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-accent-strong to-accent-hot text-on-accent shadow-[0_8px_30px_-8px_rgba(255,20,147,0.7)] hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-6px_rgba(255,20,147,0.88)]",
  outline:
    "glass text-fg hover:-translate-y-0.5 hover:border-accent-hot/70 hover:text-accent hover:shadow-[0_10px_28px_-10px_rgba(255,20,147,0.45)]",
  ghost: "text-muted hover:text-accent",
};

type Common = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

/** Props for opening an external URL safely in a new tab. */
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;
