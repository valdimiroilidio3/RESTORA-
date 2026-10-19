import { canPlace, cellSpan, FIELD_CELLS, footprintOf, getItem, snapFor } from "./catalog";
import type { PersistedScene, RestaurantInfo, Rotation, SceneObject } from "./types";

/**
 * Persistência local (Fase 1). O backend com autenticação e PostgreSQL está
 * previsto para a Fase 5 — até lá, o progresso é guardado no armazenamento
 * local do browser e a aplicação é honesta sobre isso na interface.
 */
const STORAGE_KEY = "restora:scene:v1";

const FALLBACK_RESTAURANT: RestaurantInfo = {
  name: "O Meu Restaurante",
  type: "Restaurante",
};

export function loadPersisted(): { data: PersistedScene | null; error: string | null } {
  if (typeof window === "undefined") return { data: null, error: null };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { data: null, error: null };

    const parsed = JSON.parse(raw) as Partial<PersistedScene> | null;
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.objects)) {
      return { data: null, error: null };
    }

    // Migração v1 (campo 12×12): a demo antiga é substituída pela nova;
    // layouts próprios do utilizador continuam válidos no campo 16×16.
    if (parsed.v === 1) {
      if (parsed.isDemo === true) return { data: null, error: null };
    }

    const seen = new Set<string>();
    const objects: SceneObject[] = [];
    for (const o of parsed.objects) {
      if (!o || typeof o !== "object") continue;
      const id = typeof o.id === "string" ? o.id : "";
      if (!id || seen.has(id)) continue;
      const item = getItem(typeof o.type === "string" ? o.type : "");
      if (!item) continue;

      const x = Number(o.x);
      const z = Number(o.z);
      const r = Number(o.rotation);
      if (!Number.isFinite(x) || !Number.isFinite(z) || !Number.isFinite(r)) continue;

      const rotation = (((Math.round(r) % 4) + 4) % 4) as Rotation;
      const snapped = snapFor(item, x, z, rotation);
      const { w, d } = footprintOf(item, rotation);
      const ix = cellSpan(snapped.x, w);
      const iz = cellSpan(snapped.z, d);
      if (
        !ix ||
        !iz ||
        ix[0] < 0 ||
        iz[0] < 0 ||
        ix[1] > FIELD_CELLS ||
        iz[1] > FIELD_CELLS
      ) {
        continue;
      }

      seen.add(id);
      objects.push({ id, type: item.id, x: snapped.x, z: snapped.z, rotation });
    }

    // Remove sobreposições (mantém o primeiro objeto de cada célula).
    const valid: SceneObject[] = [];
    for (const o of objects) {
      if (canPlace(valid, o.type, o.x, o.z, o.rotation)) valid.push(o);
    }

    const restaurant: RestaurantInfo = {
      name:
        typeof parsed.restaurant?.name === "string" && parsed.restaurant.name.trim()
          ? parsed.restaurant.name.trim().slice(0, 60)
          : FALLBACK_RESTAURANT.name,
      type:
        typeof parsed.restaurant?.type === "string" && parsed.restaurant.type
          ? parsed.restaurant.type
          : FALLBACK_RESTAURANT.type,
    };

    return {
      data: {
        v: 2,
        isDemo: parsed.isDemo === true,
        restaurant,
        objects: valid,
        savedAt: typeof parsed.savedAt === "number" ? parsed.savedAt : Date.now(),
      },
      error: null,
    };
  } catch {
    return {
      data: null,
      error: "Não foi possível ler o layout guardado. Foi criado um espaço em branco.",
    };
  }
}

export function persistScene(input: {
  isDemo: boolean;
  restaurant: RestaurantInfo;
  objects: SceneObject[];
}): PersistedScene | null {
  if (typeof window === "undefined") return null;
  try {
    const data: PersistedScene = {
      v: 2,
      isDemo: input.isDemo,
      restaurant: input.restaurant,
      objects: input.objects,
      savedAt: Date.now(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  } catch {
    return null;
  }
}
