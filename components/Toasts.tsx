"use client";

import { Check, Info, OctagonX, TriangleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ToastKind } from "@/lib/types";
import { useRestaurantStore } from "@/store/useRestaurantStore";

const CONF: Record<ToastKind, { cls: string; Icon: LucideIcon }> = {
  success: { cls: "border-success/40 text-success", Icon: Check },
  error: { cls: "border-danger/50 text-danger", Icon: OctagonX },
  warning: { cls: "border-warning/50 text-warning", Icon: TriangleAlert },
  info: { cls: "border-line text-ink-secondary", Icon: Info },
};

export function Toasts() {
  const toasts = useRestaurantStore((s) => s.toasts);
  if (toasts.length === 0) return null;
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-4 z-40 flex flex-col items-center gap-2 px-4"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const { cls, Icon } = CONF[t.kind];
        return (
          <div
            key={t.id}
            className={`animate-toast-in flex max-w-sm items-center gap-2 rounded-lg border bg-surface/95 px-3.5 py-2 text-xs font-medium shadow-2xl backdrop-blur ${cls}`}
          >
            <Icon size={14} className="shrink-0" />
            {t.message}
          </div>
        );
      })}
    </div>
  );
}
