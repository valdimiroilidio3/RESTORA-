export type ObjectCategory =
  | "mesa"
  | "cadeira"
  | "balcao"
  | "equipamento"
  | "decoracao";

export type Rotation = 0 | 1 | 2 | 3;
export type Mode = "edit" | "view";
export type SaveState = "idle" | "saving" | "saved" | "error";

export interface SceneObject {
  id: string;
  /** id do item no catálogo */
  type: string;
  /** centro da ocupação, em unidades de grelha (passo de 0.5) */
  x: number;
  z: number;
  /** rotação em passos de 90° */
  rotation: Rotation;
}

export interface RestaurantInfo {
  name: string;
  type: string;
}

export type ActivityKind =
  | "add"
  | "move"
  | "rotate"
  | "duplicate"
  | "remove"
  | "save"
  | "clear"
  | "demo"
  | "info";

export interface ActivityEntry {
  id: string;
  at: number;
  message: string;
  kind: ActivityKind;
}

export type ToastKind = "success" | "error" | "warning" | "info";

export interface ToastItem {
  id: string;
  message: string;
  kind: ToastKind;
}

/** Versão do documento persistido (1 = campo 12×12, 2 = campo 16×16). */
export interface PersistedScene {
  v: 1 | 2;
  isDemo: boolean;
  restaurant: RestaurantInfo;
  objects: SceneObject[];
  savedAt: number;
}
