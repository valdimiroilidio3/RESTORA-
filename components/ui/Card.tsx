import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface CardProps {
  title?: string;
  icon?: LucideIcon;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function Card({
  title,
  icon: Icon,
  children,
  className = "",
  bodyClassName = "",
}: CardProps) {
  return (
    <section className={`rounded-xl border border-line bg-surface ${className}`}>
      {title ? (
        <header className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          {Icon ? <Icon size={14} className="text-accent" /> : null}
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
            {title}
          </h2>
        </header>
      ) : null}
      <div className={`p-4 ${bodyClassName}`}>{children}</div>
    </section>
  );
}
