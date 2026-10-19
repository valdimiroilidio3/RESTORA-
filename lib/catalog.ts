import type { ObjectCategory, Rotation, SceneObject } from "./types";

/** Lado do campo de construção, em células de 1×1. */
export const FIELD_CELLS = 16;
export const HALF = FIELD_CELLS / 2;

export interface ItemDef {
  id: string;
  label: string;
  category: ObjectCategory;
  /** largura em células (eixo X, rotação 0) */
  w: number;
  /** profundidade em células (eixo Z, rotação 0) */
  d: number;
  /** cor de destaque na paleta do catálogo */
  swatch: string;
}

export const CATEGORIES: { id: ObjectCategory; label: string }[] = [
  { id: "mesa", label: "Mesas" },
  { id: "cadeira", label: "Cadeiras" },
  { id: "balcao", label: "Balcões" },
  { id: "equipamento", label: "Equipamento" },
  { id: "decoracao", label: "Decoração" },
];

export const ITEMS: ItemDef[] = [
  // Mesas
  { id: "mesa-redonda", label: "Mesa redonda", category: "mesa", w: 1, d: 1, swatch: "#c89b6d" },
  { id: "mesa-quadrada", label: "Mesa quadrada", category: "mesa", w: 1, d: 1, swatch: "#9c6b3f" },
  { id: "mesa-alongada", label: "Mesa alongada", category: "mesa", w: 2, d: 1, swatch: "#b07f4f" },
  // Cadeiras / assentos
  { id: "cadeira", label: "Cadeira", category: "cadeira", w: 1, d: 1, swatch: "#8a6f4d" },
  { id: "sofa", label: "Sofá", category: "cadeira", w: 2, d: 1, swatch: "#55637f" },
  // Balcões
  { id: "balcao", label: "Balcão", category: "balcao", w: 2, d: 1, swatch: "#5b6c8f" },
  { id: "bar", label: "Bar", category: "balcao", w: 2, d: 1, swatch: "#6f4a2a" },
  { id: "caixa", label: "Caixa", category: "balcao", w: 1, d: 1, swatch: "#47566e" },
  // Equipamento
  { id: "fogao", label: "Fogão", category: "equipamento", w: 1, d: 1, swatch: "#8fa3bd" },
  { id: "forno", label: "Forno", category: "equipamento", w: 1, d: 1, swatch: "#9aa8bd" },
  { id: "frigorifico", label: "Frigorífico", category: "equipamento", w: 1, d: 1, swatch: "#dfe5ee" },
  { id: "estacao-cozinha", label: "Estação de cozinha", category: "equipamento", w: 2, d: 1, swatch: "#7c8ca5" },
  // Decoração
  { id: "planta", label: "Planta", category: "decoracao", w: 1, d: 1, swatch: "#3f9e5f" },
  { id: "lampada", label: "Lâmpada", category: "decoracao", w: 1, d: 1, swatch: "#f5c97b" },
  { id: "neon", label: "Letreiro neon", category: "decoracao", w: 2, d: 1, swatch: "#38bdf8" },
];

export const RESTAURANT_TYPES = [
  "Restaurante",
  "Cafetaria",
  "Pizzaria",
  "Hamburgueria",
  "Sushi",
  "Bar",
  "Bistrô",
] as const;

const itemById = new Map(ITEMS.map((i) => [i.id, i]));

export function getItem(id: string): ItemDef | undefined {
  return itemById.get(id);
}

/** Pegada efetiva de um item com a rotação indicada. */
export function footprintOf(item: ItemDef, rotation: Rotation): { w: number; d: number } {
  return rotation % 2 === 0 ? { w: item.w, d: item.d } : { w: item.d, d: item.w };
}

/** Aproxima para a grelha de meio-célula (os centros vivem nesta rede). */
export function snapToGrid(v: number): number {
  return Math.round(v * 2) / 2;
}

/**
 * Grelha de snap adequada à pegada: dimensões pares exigem centro inteiro,
 * dimensões ímpares exigem centro em meio-célula (nunca inteiro).
 */
export function snapFor(
  item: ItemDef,
  x: number,
  z: number,
  rotation: Rotation
): { x: number; z: number } {
  const { w, d } = footprintOf(item, rotation);
  const odd = (v: number) => Math.round(v - 0.5) + 0.5;
  return {
    x: w % 2 === 0 ? Math.round(x) : odd(x),
    z: d % 2 === 0 ? Math.round(z) : odd(z),
  };
}

/**
 * Intervalo exato de células ocupadas num eixo ([início, fim), em índices de
 * 0 a FIELD_CELLS). Retorna null se o centro não estiver alinhado à pegada
 * (ex.: objeto de 2 células centrado em meio-célula) — posição inválida.
 */
export function cellSpan(center: number, size: number): [number, number] | null {
  const a = center - size / 2 + HALF;
  const b = center + size / 2 + HALF;
  const ai = Math.round(a);
  const bi = Math.round(b);
  if (Math.abs(a - ai) > 1e-6 || Math.abs(b - bi) > 1e-6) return null;
  return [ai, bi];
}

/**
 * Verifica se é possível colocar um objeto do tipo `type` no centro (x, z),
 * ignorando o próprio objeto quando `ignoreId` for indicado.
 */
export function canPlace(
  objects: SceneObject[],
  type: string,
  x: number,
  z: number,
  rotation: Rotation,
  ignoreId?: string
): boolean {
  const item = getItem(type);
  if (!item) return false;
  const { w, d } = footprintOf(item, rotation);
  const ix = cellSpan(x, w);
  const iz = cellSpan(z, d);
  if (!ix || !iz) return false;
  if (ix[0] < 0 || iz[0] < 0 || ix[1] > FIELD_CELLS || iz[1] > FIELD_CELLS) return false;

  const rect = new Set<number>();
  for (let i = ix[0]; i < ix[1]; i++) {
    for (let j = iz[0]; j < iz[1]; j++) rect.add(i * 100 + j);
  }

  for (const o of objects) {
    if (o.id === ignoreId) continue;
    const it = getItem(o.type);
    if (!it) continue;
    const f = footprintOf(it, o.rotation);
    const ox = cellSpan(o.x, f.w);
    const oz = cellSpan(o.z, f.d);
    if (!ox || !oz) continue;
    for (let i = ox[0]; i < ox[1]; i++) {
      for (let j = oz[0]; j < oz[1]; j++) {
        if (rect.has(i * 100 + j)) return false;
      }
    }
  }
  return true;
}

/** Percentagem do campo ocupada pelos objetos atuais (dado real do layout). */
export function occupancyPct(objects: SceneObject[]): number {
  const used = new Set<number>();
  for (const o of objects) {
    const it = getItem(o.type);
    if (!it) continue;
    const f = footprintOf(it, o.rotation);
    const ix = cellSpan(o.x, f.w);
    const iz = cellSpan(o.z, f.d);
    if (!ix || !iz) continue;
    for (let i = ix[0]; i < ix[1]; i++) {
      for (let j = iz[0]; j < iz[1]; j++) used.add(i * 100 + j);
    }
  }
  return Math.round((used.size / (FIELD_CELLS * FIELD_CELLS)) * 100);
}
