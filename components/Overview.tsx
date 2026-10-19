"use client";

import { useMemo } from "react";
import {
  Activity,
  Building2,
  Copy,
  Keyboard,
  MousePointer2,
  Plus,
  RotateCw,
  Sparkles,
  Trash2,
  Waypoints,
} from "lucide-react";
import { FIELD_CELLS, getItem, occupancyPct } from "@/lib/catalog";
import type { ActivityKind } from "@/lib/types";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { Card } from "./ui/Card";
import { Button } from "./ui/Button";

const timeFmt = new Intl.DateTimeFormat("pt-PT", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

const KIND_ICONS: Record<ActivityKind, typeof Plus> = {
  add: Plus,
  move: Waypoints,
  rotate: RotateCw,
  duplicate: Copy,
  remove: Trash2,
  save: Sparkles,
  clear: Trash2,
  demo: Sparkles,
  info: Activity,
};

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-line bg-elevated/40 px-3 py-2">
      <div className="text-lg font-semibold leading-6">{value}</div>
      <div className="text-[10px] font-medium uppercase tracking-wide text-ink-faint">
        {label}
      </div>
    </div>
  );
}

export function Overview() {
  const objects = useRestaurantStore((s) => s.objects);
  const restaurant = useRestaurantStore((s) => s.restaurant);
  const selectedId = useRestaurantStore((s) => s.selectedId);
  const mode = useRestaurantStore((s) => s.mode);
  const activity = useRestaurantStore((s) => s.activity);
  const rotateObject = useRestaurantStore((s) => s.rotateObject);
  const duplicateObject = useRestaurantStore((s) => s.duplicateObject);
  const removeObject = useRestaurantStore((s) => s.removeObject);

  const metrics = useMemo(() => {
    const count = (cat: string) =>
      objects.filter((o) => getItem(o.type)?.category === cat).length;
    const tables = count("mesa");
    return {
      tables,
      chairs: count("cadeira"),
      counters: count("balcao"),
      equipment: count("equipamento"),
      decoration: count("decoracao"),
      capacity: tables * 4,
      occupied: occupancyPct(objects),
    };
  }, [objects]);

  const selected = objects.find((o) => o.id === selectedId);
  const selectedItem = selected ? getItem(selected.type) : undefined;

  return (
    <aside className="flex h-full w-full flex-col gap-3 overflow-y-auto border-l border-line bg-surface p-3">
      {/* identificação do restaurante */}
      <div className="rounded-xl border border-line bg-elevated/40 p-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
            <Building2 size={14} className="text-accent" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold leading-4">
              {restaurant.name || "Sem nome"}
            </div>
            <div className="text-[11px] text-ink-secondary">{restaurant.type}</div>
          </div>
        </div>
      </div>

      {/* métricas reais do layout */}
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Objetos" value={objects.length} />
        <Stat label="Mesas" value={metrics.tables} />
        <Stat label="Capacidade est." value={metrics.capacity} />
        <Stat label="Espaço ocupado" value={`${metrics.occupied}%`} />
        <Stat label="Equipamento" value={metrics.equipment} />
        <Stat label="Decoração" value={metrics.decoration} />
      </div>
      <p className="-mt-1 px-1 text-[10px] leading-relaxed text-ink-faint">
        Capacidade estimada a 4 lugares por mesa; espaço ocupado calculado sobre as{" "}
        {FIELD_CELLS * FIELD_CELLS} células do campo.
      </p>

      {selected && selectedItem && mode === "edit" ? (
        <Card title="Seleção" icon={MousePointer2}>
          <div className="flex flex-col gap-3">
            <div>
              <div className="text-sm font-semibold">{selectedItem.label}</div>
              <div className="mt-0.5 text-[11px] text-ink-secondary">
                Posição ({selected.x}, {selected.z}) · rotação {selected.rotation * 90}° ·
                {selectedItem.w}×{selectedItem.d}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <Button icon={RotateCw} onClick={() => rotateObject(selected.id)}>
                Rodar
              </Button>
              <Button icon={Copy} onClick={() => duplicateObject(selected.id)}>
                Copiar
              </Button>
              <Button
                variant="danger"
                icon={Trash2}
                onClick={() => removeObject(selected.id)}
              >
                Tirar
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <Card title="Atalhos" icon={Keyboard}>
          <ul className="flex flex-col gap-1.5 text-[11px] text-ink-secondary">
            <li>
              <kbd className="rounded bg-elevated px-1.5 py-0.5 text-[10px]">Arrastar</kbd>{" "}
              seleciona e move um objeto
            </li>
            <li>
              <kbd className="rounded bg-elevated px-1.5 py-0.5 text-[10px]">R</kbd> roda ·{" "}
              <kbd className="rounded bg-elevated px-1.5 py-0.5 text-[10px]">D</kbd> duplica
            </li>
            <li>
              <kbd className="rounded bg-elevated px-1.5 py-0.5 text-[10px]">Supr.</kbd>{" "}
              elimina ·{" "}
              <kbd className="rounded bg-elevated px-1.5 py-0.5 text-[10px]">Setas</kbd>{" "}
              ajustam a posição
            </li>
            <li>
              <kbd className="rounded bg-elevated px-1.5 py-0.5 text-[10px]">Esc</kbd>{" "}
              cancela a colocação
            </li>
          </ul>
        </Card>
      )}

      {/* histórico real de atividade */}
      <Card title="Atividade" icon={Activity} className="min-h-32 flex-1" bodyClassName="flex h-full flex-col p-0">
        {activity.length === 0 ? (
          <div className="flex flex-1 items-center justify-center p-4 text-center text-[11px] text-ink-faint">
            Ainda sem atividade. As tuas ações aparecem aqui.
          </div>
        ) : (
          <ul className="flex flex-col divide-y divide-line/60 overflow-y-auto">
            {activity.slice(0, 12).map((a) => {
              const Icon = KIND_ICONS[a.kind];
              return (
                <li key={a.id} className="flex items-center gap-2.5 px-4 py-2">
                  <Icon size={13} className="shrink-0 text-ink-faint" />
                  <span className="min-w-0 flex-1 truncate text-[11px] text-ink-secondary">
                    {a.message}
                  </span>
                  <span className="shrink-0 text-[10px] tabular-nums text-ink-faint">
                    {timeFmt.format(a.at)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </aside>
  );
}
