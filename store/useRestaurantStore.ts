import { create } from "zustand";
import { canPlace, getItem, snapFor, snapToGrid } from "@/lib/catalog";
import { DEMO_LAYOUT, DEMO_RESTAURANT } from "@/lib/demo";
import { loadPersisted, persistScene } from "@/lib/persistence";
import type {
  ActivityEntry,
  ActivityKind,
  Mode,
  Rotation,
  SaveState,
  SceneObject,
  ToastItem,
  ToastKind,
} from "@/lib/types";

let seq = 0;
const uid = (prefix: string) =>
  `${prefix}-${Date.now().toString(36)}-${(seq++).toString(36)}`;

interface RestaurantState {
  booted: boolean;
  mode: Mode;
  objects: SceneObject[];
  selectedId: string | null;
  /** item do catálogo a ser colocado (modo de construção) */
  placingType: string | null;
  draggingId: string | null;
  dragOrigin: { x: number; z: number } | null;
  restaurant: { name: string; type: string };
  /** true enquanto o layout for o layout de demonstração intocado */
  isDemo: boolean;
  saveState: SaveState;
  lastSavedAt: number | null;
  activity: ActivityEntry[];
  toasts: ToastItem[];

  boot: () => void;
  setMode: (mode: Mode) => void;
  select: (id: string | null) => void;
  setPlacing: (type: string | null) => void;

  startDrag: (id: string) => void;
  updateDrag: (x: number, z: number) => void;
  endDrag: () => void;

  placeAt: (x: number, z: number) => void;
  nudgeSelected: (dx: number, dz: number) => void;
  rotateObject: (id: string) => void;
  duplicateObject: (id: string) => void;
  removeObject: (id: string) => void;
  clearAll: () => void;
  loadDemo: (silent?: boolean) => void;

  setRestaurant: (patch: Partial<{ name: string; type: string }>) => void;
  saveNow: (manual?: boolean) => void;

  pushToast: (message: string, kind?: ToastKind) => void;
  dismissToast: (id: string) => void;
  log: (message: string, kind: ActivityKind) => void;
}

export const useRestaurantStore = create<RestaurantState>((set, get) => ({
  booted: false,
  mode: "edit",
  objects: [],
  selectedId: null,
  placingType: null,
  draggingId: null,
  dragOrigin: null,
  restaurant: { ...DEMO_RESTAURANT },
  isDemo: true,
  saveState: "idle",
  lastSavedAt: null,
  activity: [],
  toasts: [],

  boot: () => {
    if (get().booted) return;
    const { data, error } = loadPersisted();
    if (error) {
      set({
        booted: true,
        objects: [],
        isDemo: false,
        restaurant: { name: "O Meu Restaurante", type: "Restaurante" },
      });
      get().log("Erro ao restaurar o layout guardado", "info");
      get().pushToast(error, "error");
      return;
    }
    if (data) {
      set({
        booted: true,
        objects: data.objects,
        restaurant: data.restaurant,
        isDemo: data.isDemo,
        saveState: "saved",
        lastSavedAt: data.savedAt,
      });
      get().log(
        data.isDemo
          ? "Restaurou o layout de demonstração"
          : "Restaurou o layout guardado",
        "info"
      );
    } else {
      // booted primeiro: o auto-save persiste o layout inicial.
      set({ booted: true });
      get().loadDemo(true);
    }
  },

  setMode: (mode) => {
    set({ mode, placingType: mode === "view" ? null : get().placingType, selectedId: mode === "view" ? null : get().selectedId });
  },

  select: (id) => set({ selectedId: id }),

  setPlacing: (type) =>
    set({
      placingType: type,
      selectedId: type ? null : get().selectedId,
    }),

  startDrag: (id) => {
    const obj = get().objects.find((o) => o.id === id);
    if (!obj) return;
    set({ draggingId: id, dragOrigin: { x: obj.x, z: obj.z } });
  },

  updateDrag: (x, z) => {
    const s = get();
    if (!s.draggingId) return;
    const obj = s.objects.find((o) => o.id === s.draggingId);
    const item = obj ? getItem(obj.type) : undefined;
    if (!obj || !item) return;
    const snapped = snapFor(item, x, z, obj.rotation);
    if (obj.x === snapped.x && obj.z === snapped.z) return;
    set({
      objects: s.objects.map((o) =>
        o.id === s.draggingId ? { ...o, x: snapped.x, z: snapped.z } : o
      ),
      isDemo: false,
    });
  },

  endDrag: () => {
    const s = get();
    if (!s.draggingId || !s.dragOrigin) {
      set({ draggingId: null, dragOrigin: null });
      return;
    }
    const obj = s.objects.find((o) => o.id === s.draggingId);
    const origin = s.dragOrigin;
    if (!obj) {
      set({ draggingId: null, dragOrigin: null });
      return;
    }
    if (obj.x === origin.x && obj.z === origin.z) {
      set({ draggingId: null, dragOrigin: null });
      return;
    }
    if (!canPlace(s.objects, obj.type, obj.x, obj.z, obj.rotation, obj.id)) {
      set({
        objects: s.objects.map((o) =>
          o.id === obj.id ? { ...o, x: origin.x, z: origin.z } : o
        ),
        draggingId: null,
        dragOrigin: null,
      });
      s.pushToast("Posição inválida — objeto devolvido ao sítio", "warning");
    } else {
      set({ draggingId: null, dragOrigin: null });
      s.log(`Moveu ${getItem(obj.type)?.label ?? "objeto"}`, "move");
    }
  },

  placeAt: (x, z) => {
    const s = get();
    if (!s.placingType) return;
    const item = getItem(s.placingType);
    if (!item) return;
    const snapped = snapFor(item, x, z, 0);
    if (!canPlace(s.objects, item.id, snapped.x, snapped.z, 0)) {
      s.pushToast("Posição inválida", "warning");
      return;
    }
    const id = uid("obj");
    const label = item.label;
    set((st) => ({
      objects: [...st.objects, { id, type: item.id, x: snapped.x, z: snapped.z, rotation: 0 }],
      selectedId: id,
      isDemo: false,
    }));
    s.log(`Colocou ${label}`, "add");
    s.pushToast(`${label} colocado`, "success");
  },

  nudgeSelected: (dx, dz) => {
    const s = get();
    const id = s.selectedId;
    if (!id || s.mode !== "edit") return;
    const obj = s.objects.find((o) => o.id === id);
    if (!obj) return;
    const x = snapToGrid(obj.x + dx);
    const z = snapToGrid(obj.z + dz);
    if (!canPlace(s.objects, obj.type, x, z, obj.rotation, id)) return;
    set({
      objects: s.objects.map((o) => (o.id === id ? { ...o, x, z } : o)),
      isDemo: false,
    });
  },

  rotateObject: (id) => {
    const s = get();
    const obj = s.objects.find((o) => o.id === id);
    if (!obj || s.mode !== "edit") return;
    const rotation = ((obj.rotation + 1) % 4) as Rotation;
    const next = s.objects.map((o) => (o.id === id ? { ...o, rotation } : o));
    if (!canPlace(next, obj.type, obj.x, obj.z, rotation, id)) {
      s.pushToast("Sem espaço para rodar nesta posição", "warning");
      return;
    }
    set({ objects: next, isDemo: false });
    s.log(`Rodou ${getItem(obj.type)?.label ?? "objeto"}`, "rotate");
  },

  duplicateObject: (id) => {
    const s = get();
    const obj = s.objects.find((o) => o.id === id);
    if (!obj || s.mode !== "edit") return;
    const offsets: [number, number][] = [
      [1, 0], [-1, 0], [0, 1], [0, -1],
      [1, 1], [-1, 1], [1, -1], [-1, -1],
      [2, 0], [0, 2], [-2, 0], [0, -2],
    ];
    for (const [dx, dz] of offsets) {
      const x = snapToGrid(obj.x + dx);
      const z = snapToGrid(obj.z + dz);
      if (canPlace(s.objects, obj.type, x, z, obj.rotation)) {
        const nid = uid("obj");
        const label = getItem(obj.type)?.label ?? "Objeto";
        set((st) => ({
          objects: [
            ...st.objects,
            { id: nid, type: obj.type, x, z, rotation: obj.rotation },
          ],
          selectedId: nid,
          isDemo: false,
        }));
        s.log(`Duplicou ${label}`, "duplicate");
        s.pushToast(`${label} duplicado`, "success");
        return;
      }
    }
    s.pushToast("Sem espaço livre para duplicar", "warning");
  },

  removeObject: (id) => {
    const s = get();
    const obj = s.objects.find((o) => o.id === id);
    if (!obj || s.mode !== "edit") return;
    set({
      objects: s.objects.filter((o) => o.id !== id),
      selectedId: s.selectedId === id ? null : s.selectedId,
      isDemo: false,
    });
    s.log(`Removeu ${getItem(obj.type)?.label ?? "objeto"}`, "remove");
    s.pushToast("Objeto removido", "info");
  },

  clearAll: () => {
    set({ objects: [], selectedId: null, placingType: null, isDemo: false });
    get().log("Limpar o layout", "clear");
    get().pushToast("Layout limpo", "info");
  },

  loadDemo: (silent) => {
    set({
      objects: DEMO_LAYOUT.map((o) => ({ ...o, id: uid("obj") })),
      restaurant: { ...DEMO_RESTAURANT },
      isDemo: true,
      selectedId: null,
      placingType: null,
    });
    get().log("Carregou o layout de demonstração", "demo");
    if (!silent) get().pushToast("Layout de demonstração carregado", "success");
  },

  setRestaurant: (patch) => {
    set((s) => ({
      restaurant: {
        name: patch.name !== undefined ? patch.name.slice(0, 60) : s.restaurant.name,
        type: patch.type !== undefined ? patch.type : s.restaurant.type,
      },
      isDemo: false,
    }));
  },

  saveNow: (manual = false) => {
    const s = get();
    if (!s.booted) return;
    set({ saveState: "saving" });
    const data = persistScene({
      isDemo: s.isDemo,
      restaurant: s.restaurant,
      objects: s.objects,
    });
    if (!data) {
      set({ saveState: "error" });
      if (manual) s.pushToast("Não foi possível guardar. O armazenamento local pode estar cheio.", "error");
      return;
    }
    set({ saveState: "saved", lastSavedAt: data.savedAt });
    if (manual) {
      s.log("Guardou o layout", "save");
      s.pushToast("Layout guardado", "success");
    }
  },

  pushToast: (message, kind = "info") => {
    const id = uid("t");
    set((s) => ({ toasts: [...s.toasts.slice(-3), { id, message, kind }] }));
    setTimeout(() => get().dismissToast(id), 3200);
  },

  dismissToast: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  log: (message, kind) =>
    set((s) => ({
      activity: [
        { id: uid("a"), at: Date.now(), message, kind },
        ...s.activity,
      ].slice(0, 40),
    })),
}));
