"use client";

import { Hammer, Sparkles } from "lucide-react";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { Button } from "./ui/Button";

export function EmptyState() {
  const count = useRestaurantStore((s) => s.objects.length);
  const loadDemo = useRestaurantStore((s) => s.loadDemo);

  if (count > 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-4">
      <div className="animate-fade-in pointer-events-auto w-full max-w-xs rounded-2xl border border-line bg-surface/95 p-5 text-center shadow-2xl backdrop-blur">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary-strong">
          <Hammer size={17} />
        </div>
        <h3 className="text-sm font-semibold">O espaço está vazio</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
          Escolhe um objeto no painel «Construir» e coloca-o no espaço — ou começa a
          partir de um exemplo.
        </p>
        <Button
          variant="primary"
          icon={Sparkles}
          className="mt-4 w-full"
          onClick={() => loadDemo(false)}
        >
          Carregar layout de demonstração
        </Button>
      </div>
    </div>
  );
}
