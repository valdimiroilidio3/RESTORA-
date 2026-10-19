"use client";

import { useEffect, useState } from "react";
import {
  Armchair,
  Building2,
  ChefHat,
  Flower2,
  Info,
  Store,
  Table as TableIcon,
  Trash2,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CATEGORIES, ITEMS, RESTAURANT_TYPES } from "@/lib/catalog";
import type { ObjectCategory } from "@/lib/types";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { Card } from "./ui/Card";
import { Button } from "./ui/Button";

const CATEGORY_ICONS: Record<ObjectCategory, LucideIcon> = {
  mesa: TableIcon,
  cadeira: Armchair,
  balcao: Store,
  equipamento: ChefHat,
  decoracao: Flower2,
};

export function Sidebar() {
  const [category, setCategory] = useState<ObjectCategory>("mesa");
  const [confirmClear, setConfirmClear] = useState(false);

  const placingType = useRestaurantStore((s) => s.placingType);
  const setPlacing = useRestaurantStore((s) => s.setPlacing);
  const isDemo = useRestaurantStore((s) => s.isDemo);
  const restaurant = useRestaurantStore((s) => s.restaurant);
  const setRestaurant = useRestaurantStore((s) => s.setRestaurant);
  const clearAll = useRestaurantStore((s) => s.clearAll);
  const objectCount = useRestaurantStore((s) => s.objects.length);

  useEffect(() => {
    if (!confirmClear) return;
    const t = setTimeout(() => setConfirmClear(false), 3500);
    return () => clearTimeout(t);
  }, [confirmClear]);

  const placingItem = placingType ? ITEMS.find((i) => i.id === placingType) : undefined;

  return (
    <aside className="flex h-full w-full flex-col gap-3 overflow-y-auto border-r border-line bg-surface p-3">
      <div className="flex items-center justify-between">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
          Construir
        </h2>
        {placingType ? (
          <button
            onClick={() => setPlacing(null)}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-ink-secondary transition-colors hover:bg-elevated hover:text-ink"
          >
            <X size={12} /> Cancelar
          </button>
        ) : null}
      </div>

      {/* categorias */}
      <div className="grid grid-cols-5 gap-1" role="tablist" aria-label="Categorias de objetos">
        {CATEGORIES.map((c) => {
          const Icon = CATEGORY_ICONS[c.id];
          const active = category === c.id;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={active}
              title={c.label}
              onClick={() => setCategory(c.id)}
              className={`flex flex-col items-center gap-1 rounded-lg border px-1 py-2 text-[10px] font-medium transition-colors ${
                active
                  ? "border-primary/50 bg-primary/15 text-ink"
                  : "border-transparent text-ink-secondary hover:bg-elevated hover:text-ink"
              }`}
            >
              <Icon size={15} className={active ? "text-primary-strong" : undefined} />
              <span className="truncate">{c.label}</span>
            </button>
          );
        })}
      </div>

      {/* itens da categoria */}
      <div className="grid grid-cols-2 gap-2">
        {ITEMS.filter((i) => i.category === category).map((item) => {
          const active = placingType === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setPlacing(active ? null : item.id)}
              aria-pressed={active}
              className={`group flex flex-col items-start gap-1.5 rounded-xl border p-2.5 text-left transition-colors ${
                active
                  ? "border-primary bg-primary/15"
                  : "border-line bg-elevated/40 hover:border-primary/40 hover:bg-elevated"
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.swatch }}
                aria-hidden
              />
              <span className="text-xs font-medium leading-4">{item.label}</span>
              <span className="text-[10px] text-ink-faint">
                {item.w}×{item.d} célula{item.w * item.d > 1 ? "s" : ""}
              </span>
            </button>
          );
        })}
      </div>

      {placingItem ? (
        <div className="flex items-start gap-2 rounded-lg border border-accent/30 bg-accent/10 px-3 py-2 text-[11px] text-accent">
          <Info size={13} className="mt-0.5 shrink-0" />
          <span>
            A colocar <strong>{placingItem.label}</strong>. Clica no espaço para posicionar —
            verde é válido, vermelho é ocupado. <kbd className="rounded bg-background/60 px-1">Esc</kbd> cancela.
          </span>
        </div>
      ) : null}

      <Card title="Restaurante" icon={Building2} className="shrink-0">
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-[11px] font-medium text-ink-secondary">Nome</span>
            <input
              type="text"
              value={restaurant.name}
              maxLength={60}
              placeholder="O Meu Restaurante"
              onChange={(e) => setRestaurant({ name: e.target.value })}
              className="w-full rounded-lg border border-line bg-background px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:border-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[11px] font-medium text-ink-secondary">Tipo</span>
            <select
              value={restaurant.type}
              onChange={(e) => setRestaurant({ type: e.target.value })}
              className="w-full rounded-lg border border-line bg-background px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none"
            >
              {RESTAURANT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Card>

      {isDemo ? (
        <div className="flex items-start gap-2 rounded-xl border border-warning/30 bg-warning/10 p-3 text-[11px] leading-relaxed text-warning">
          <Info size={14} className="mt-0.5 shrink-0" />
          <span>
            Este layout é de <strong>demonstração</strong>. Assim que o modificares, passa a
            ser teu — os dados continuam guardados localmente neste browser.
          </span>
        </div>
      ) : null}

      <div className="mt-auto shrink-0 border-t border-line pt-3">
        <Button
          variant={confirmClear ? "danger" : "ghost"}
          icon={Trash2}
          className="w-full"
          onClick={() => {
            if (confirmClear) {
              clearAll();
              setConfirmClear(false);
            } else {
              setConfirmClear(true);
            }
          }}
        >
          {confirmClear ? "Clica para confirmar" : "Limpar layout"}
        </Button>
        <p className="mt-2 text-center text-[10px] text-ink-faint">
          {objectCount} objeto{objectCount === 1 ? "" : "s"} no espaço · guarda
          automática neste browser
        </p>
      </div>
    </aside>
  );
}
