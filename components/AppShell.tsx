"use client";

import { useEffect, useState } from "react";
import { UtensilsCrossed } from "lucide-react";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { SceneCanvas } from "./scene/SceneCanvas";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { Sidebar } from "./Sidebar";
import { Overview } from "./Overview";
import { TopBar } from "./TopBar";
import { Toasts } from "./Toasts";
import { EmptyState } from "./EmptyState";

function useAutosave() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const unsub = useRestaurantStore.subscribe((s, prev) => {
      if (!s.booted) return;
      if (
        s.objects !== prev.objects ||
        s.restaurant !== prev.restaurant ||
        s.isDemo !== prev.isDemo
      ) {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          useRestaurantStore.getState().saveNow(false);
        }, 700);
      }
    });
    return () => {
      unsub();
      if (timer) clearTimeout(timer);
    };
  }, []);
}

function useKeyboardShortcuts() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.tagName === "SELECT" ||
          t.isContentEditable)
      ) {
        return;
      }
      const st = useRestaurantStore.getState();
      if (!st.booted) return;

      switch (e.key) {
        case "Escape":
          if (st.placingType) st.setPlacing(null);
          else st.select(null);
          break;
        case "r":
        case "R":
          if (st.selectedId) st.rotateObject(st.selectedId);
          break;
        case "d":
        case "D":
          if (st.selectedId) {
            e.preventDefault();
            st.duplicateObject(st.selectedId);
          }
          break;
        case "Delete":
        case "Backspace":
          if (st.selectedId) st.removeObject(st.selectedId);
          break;
        case "ArrowUp":
          if (st.selectedId) {
            e.preventDefault();
            st.nudgeSelected(0, -1);
          }
          break;
        case "ArrowDown":
          if (st.selectedId) {
            e.preventDefault();
            st.nudgeSelected(0, 1);
          }
          break;
        case "ArrowLeft":
          if (st.selectedId) {
            e.preventDefault();
            st.nudgeSelected(-1, 0);
          }
          break;
        case "ArrowRight":
          if (st.selectedId) {
            e.preventDefault();
            st.nudgeSelected(1, 0);
          }
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}

function BootSplash() {
  return (
    <div className="flex h-dvh flex-col items-center justify-center gap-4 bg-background">
      <div className="flex h-14 w-14 animate-pulse-soft items-center justify-center rounded-2xl border border-primary/40 bg-primary/15">
        <UtensilsCrossed size={24} className="text-primary-strong" />
      </div>
      <div className="text-center">
        <div className="text-sm font-bold tracking-[0.25em]">RESTORA</div>
        <div className="mt-1 text-xs text-ink-secondary">A carregar o teu restaurante…</div>
      </div>
    </div>
  );
}

export function AppShell() {
  const booted = useRestaurantStore((s) => s.booted);
  const mode = useRestaurantStore((s) => s.mode);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);

  useEffect(() => {
    useRestaurantStore.getState().boot();
  }, []);

  useAutosave();
  useKeyboardShortcuts();

  // Fecha os drawers ao mudar de modo ou ao voltar ao ecrã largo.
  useEffect(() => {
    setSidebarOpen(false);
    setOverviewOpen(false);
  }, [mode]);

  if (!booted) return <BootSplash />;

  const closeDrawers = () => {
    setSidebarOpen(false);
    setOverviewOpen(false);
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background text-ink">
      <TopBar onOpenSidebar={() => setSidebarOpen(true)} onOpenOverview={() => setOverviewOpen(true)} />

      <div className="relative flex min-h-0 flex-1">
        {/* painel esquerdo — desktop (só em modo Construir) */}
        {mode === "edit" ? (
          <div className="hidden w-72 shrink-0 lg:block">
            <Sidebar />
          </div>
        ) : null}

        {/* cena 3D */}
        <main className="relative min-w-0 flex-1" aria-label="Espaço do restaurante">
          <SceneErrorBoundary>
            <SceneCanvas />
          </SceneErrorBoundary>
          <EmptyState />
          <Toasts />
          <div className="pointer-events-none absolute bottom-3 left-3 z-10 hidden rounded-lg border border-line bg-surface/80 px-3 py-1.5 text-[10px] text-ink-faint backdrop-blur md:block">
            Arrastar move · R roda · D duplica · Supr. elimina · Esc cancela · roda com o
            rato
          </div>
        </main>

        {/* painel direito — desktop */}
        <div className="hidden w-80 shrink-0 lg:block">
          <Overview />
        </div>
      </div>

      {/* drawers — telemóvel/tablet */}
      {(sidebarOpen || overviewOpen) && (
        <div
          className="fixed inset-0 top-14 z-40 bg-black/60 backdrop-blur-[2px] lg:hidden"
          onClick={closeDrawers}
          aria-hidden
        />
      )}
      <div
        className={`fixed bottom-0 left-0 top-14 z-50 w-[85vw] max-w-80 transform border-r border-line bg-surface shadow-2xl transition-transform duration-200 ease-out lg:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        inert={!sidebarOpen}
      >
        {mode === "edit" ? <Sidebar /> : null}
      </div>
      <div
        className={`fixed bottom-0 right-0 top-14 z-50 w-[85vw] max-w-80 transform border-l border-line bg-surface shadow-2xl transition-transform duration-200 ease-out lg:hidden ${
          overviewOpen ? "translate-x-0" : "translate-x-full"
        }`}
        inert={!overviewOpen}
      >
        <Overview />
      </div>
    </div>
  );
}
