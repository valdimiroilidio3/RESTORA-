"use client";

import {
  Check,
  Eye,
  Hammer,
  Info,
  Loader2,
  Menu,
  Save,
  TriangleAlert,
  UtensilsCrossed,
} from "lucide-react";
import { Button } from "./ui/Button";
import { useRestaurantStore } from "@/store/useRestaurantStore";

const timeFmt = new Intl.DateTimeFormat("pt-PT", {
  hour: "2-digit",
  minute: "2-digit",
});

function SaveChip() {
  const saveState = useRestaurantStore((s) => s.saveState);
  const lastSavedAt = useRestaurantStore((s) => s.lastSavedAt);

  const conf = {
    idle: { text: "Por guardar", cls: "text-ink-faint border-line", Icon: Info },
    saving: { text: "A guardar…", cls: "text-warning border-warning/30", Icon: Loader2 },
    saved: {
      text: lastSavedAt ? `Guardado às ${timeFmt.format(lastSavedAt)}` : "Guardado",
      cls: "text-success border-success/30",
      Icon: Check,
    },
    error: { text: "Erro ao guardar", cls: "text-danger border-danger/40", Icon: TriangleAlert },
  }[saveState];

  return (
    <span
      className={`hidden items-center gap-1.5 rounded-full border bg-background/60 px-3 py-1 text-[11px] font-medium sm:inline-flex ${conf.cls}`}
      role="status"
    >
      <conf.Icon size={12} className={saveState === "saving" ? "animate-spin" : undefined} />
      {conf.text}
    </span>
  );
}

function ModeToggle({ compact = false }: { compact?: boolean }) {
  const mode = useRestaurantStore((s) => s.mode);
  const setMode = useRestaurantStore((s) => s.setMode);
  return (
    <div
      className={`flex rounded-lg border border-line bg-background p-0.5 ${compact ? "" : ""}`}
      role="tablist"
      aria-label="Modo"
    >
      <button
        role="tab"
        aria-selected={mode === "edit"}
        onClick={() => setMode("edit")}
        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
          mode === "edit" ? "bg-elevated text-ink" : "text-ink-secondary hover:text-ink"
        }`}
      >
        <Hammer size={13} />
        {!compact && "Construir"}
      </button>
      <button
        role="tab"
        aria-selected={mode === "view"}
        onClick={() => setMode("view")}
        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
          mode === "view" ? "bg-elevated text-ink" : "text-ink-secondary hover:text-ink"
        }`}
      >
        <Eye size={13} />
        {!compact && "Visualizar"}
      </button>
    </div>
  );
}

export function TopBar({
  onOpenSidebar,
  onOpenOverview,
}: {
  onOpenSidebar: () => void;
  onOpenOverview: () => void;
}) {
  const saveNow = useRestaurantStore((s) => s.saveNow);
  const mode = useRestaurantStore((s) => s.mode);

  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center gap-3 border-b border-line bg-surface/95 px-3 backdrop-blur md:px-4">
      {mode === "edit" ? (
        <button
          onClick={onOpenSidebar}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-secondary transition-colors hover:bg-elevated hover:text-ink lg:hidden"
          aria-label="Abrir painel de construção"
        >
          <Menu size={16} />
        </button>
      ) : null}

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/15">
        <UtensilsCrossed size={15} className="text-primary-strong" />
      </div>
      <div className="min-w-0">
        <div className="text-sm font-bold leading-4 tracking-[0.22em]">RESTORA</div>
        <div className="hidden text-[10px] leading-3 text-ink-faint sm:block">
          Simulador de gestão de restaurantes
        </div>
      </div>

      {/* modo — compacto no telemóvel */}
      <div className="flex sm:hidden">
        <ModeToggle compact />
      </div>

      <div className="absolute left-1/2 hidden -translate-x-1/2 md:block">
        <ModeToggle />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <SaveChip />
        <Button
          variant="primary"
          icon={Save}
          onClick={() => saveNow(true)}
          className="hidden md:inline-flex"
        >
          Guardar
        </Button>
        <button
          onClick={onOpenOverview}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-secondary transition-colors hover:bg-elevated hover:text-ink lg:hidden"
          aria-label="Abrir painel de visão geral"
        >
          <Info size={16} />
        </button>
      </div>
    </header>
  );
}
