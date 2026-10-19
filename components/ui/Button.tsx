import type { LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "outline" | "ghost" | "danger" | "subtle";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  icon?: LucideIcon;
}

const STYLES: Record<Variant, string> = {
  primary:
    "bg-primary hover:bg-primary-strong text-white border border-transparent shadow-[0_4px_18px_rgba(99,102,241,0.35)]",
  outline: "bg-elevated/60 hover:bg-elevated text-ink border border-line",
  ghost:
    "bg-transparent hover:bg-elevated text-ink-secondary hover:text-ink border border-transparent",
  danger:
    "bg-danger/15 hover:bg-danger/25 text-danger border border-danger/30",
  subtle:
    "bg-transparent hover:bg-elevated text-ink-secondary hover:text-ink border border-transparent",
};

export function Button({
  variant = "outline",
  icon: Icon,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 ${STYLES[variant]} ${className}`}
      {...rest}
    >
      {Icon ? <Icon size={15} strokeWidth={2} /> : null}
      {children}
    </button>
  );
}
