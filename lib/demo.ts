import type { RestaurantInfo, SceneObject } from "./types";

export const DEMO_RESTAURANT: RestaurantInfo = {
  name: "Lumen — Cozinha & Bar",
  type: "Restaurante",
};

/**
 * Layout de demonstração (campo 16×16). Identificado como demonstração na
 * aplicação (especificação §6): nenhum dado deste layout deve ser apresentado
 * como resultado real do utilizador.
 */
export const DEMO_LAYOUT: Omit<SceneObject, "id">[] = [
  // Cozinha (parede sul)
  { type: "fogao", x: -7.5, z: 6.5, rotation: 0 },
  { type: "forno", x: -6.5, z: 6.5, rotation: 0 },
  { type: "estacao-cozinha", x: -1, z: 6.5, rotation: 0 },
  { type: "frigorifico", x: 2.5, z: 6.5, rotation: 0 },
  { type: "balcao", x: -2, z: 5.5, rotation: 0 },
  { type: "caixa", x: 3.5, z: 5.5, rotation: 0 },
  { type: "planta", x: -7.5, z: 5.5, rotation: 0 },
  { type: "planta", x: 6.5, z: 5.5, rotation: 0 },

  // Bar (parede norte, lado este)
  { type: "bar", x: 3, z: -6.5, rotation: 0 },
  { type: "cadeira", x: 1.5, z: -5.5, rotation: 2 },
  { type: "cadeira", x: 2.5, z: -5.5, rotation: 2 },
  { type: "cadeira", x: 3.5, z: -5.5, rotation: 2 },
  { type: "lampada", x: 5.5, z: -6.5, rotation: 0 },

  // Salão — mesa 1
  { type: "mesa-redonda", x: -5.5, z: 2.5, rotation: 0 },
  { type: "cadeira", x: -6.5, z: 2.5, rotation: 1 },
  { type: "cadeira", x: -4.5, z: 2.5, rotation: 3 },

  // Salão — mesa 2
  { type: "mesa-redonda", x: -5.5, z: -0.5, rotation: 0 },
  { type: "cadeira", x: -6.5, z: -0.5, rotation: 1 },
  { type: "cadeira", x: -4.5, z: -0.5, rotation: 3 },

  // Salão — mesa 3 (alongada)
  { type: "mesa-alongada", x: -1, z: 0.5, rotation: 0 },
  { type: "cadeira", x: -1.5, z: -0.5, rotation: 0 },
  { type: "cadeira", x: -0.5, z: -0.5, rotation: 0 },

  // Salão — mesa 4
  { type: "mesa-quadrada", x: 4.5, z: 1.5, rotation: 0 },
  { type: "cadeira", x: 3.5, z: 1.5, rotation: 1 },
  { type: "cadeira", x: 5.5, z: 1.5, rotation: 3 },

  // Salão — mesa 5
  { type: "mesa-redonda", x: 4.5, z: -2.5, rotation: 0 },
  { type: "cadeira", x: 3.5, z: -2.5, rotation: 1 },
  { type: "cadeira", x: 5.5, z: -2.5, rotation: 3 },

  // Zona lounge (noroeste)
  { type: "sofa", x: -6.5, z: -5, rotation: 1 },
  { type: "mesa-redonda", x: -4.5, z: -4.5, rotation: 0 },
  { type: "cadeira", x: -3.5, z: -4.5, rotation: 1 },

  // Zona lounge (leste)
  { type: "sofa", x: 7.5, z: 3, rotation: 3 },

  // Decoração
  { type: "neon", x: -1.5, z: -7, rotation: 1 },
  { type: "lampada", x: 7.5, z: -3.5, rotation: 0 },
  { type: "planta", x: 7.5, z: 6.5, rotation: 0 },
  { type: "planta", x: -7.5, z: -7.5, rotation: 0 },
];

/**
 * Ambiência da demonstração: personagens, Lustres pendentes e objetos de
 * mesa. Pertencem exclusivamente ao layout demo — desaparecem quando o
 * utilizador altera o layout (o restaurante fica "vazio e real").
 */

export interface DemoCharacter {
  id: string;
  kind: "customer" | "waiter";
  mode: "seated" | "walking";
  /** posição e orientação (rad) para personagens sentados */
  seat?: { x: number; z: number; rotation: number };
  /** waypoints (ciclo ping-pong) para personagens a andar */
  path?: { x: number; z: number }[];
  /** velocidade em unidades/segundo */
  speed?: number;
  shirt: string;
  pants: string;
  skin: string;
  hair: string;
  apron?: string;
  hat?: boolean;
}

export const DEMO_CHARACTERS: DemoCharacter[] = [
  // clientes sentados
  {
    id: "c1", kind: "customer", mode: "seated",
    seat: { x: -6.5, z: 2.5, rotation: Math.PI / 2 },
    shirt: "#c96a4a", pants: "#3c4658", skin: "#e8b98f", hair: "#2b2620",
  },
  {
    id: "c2", kind: "customer", mode: "seated",
    seat: { x: -4.5, z: 2.5, rotation: -Math.PI / 2 },
    shirt: "#5a8f7a", pants: "#4a4038", skin: "#c98d5f", hair: "#151312",
  },
  {
    id: "c3", kind: "customer", mode: "seated",
    seat: { x: -1.5, z: -0.5, rotation: 0 },
    shirt: "#7a6fb5", pants: "#333a46", skin: "#f0c8a0", hair: "#8a5a2a",
  },
  {
    id: "c4", kind: "customer", mode: "seated",
    seat: { x: -0.5, z: -0.5, rotation: 0 },
    shirt: "#b5566f", pants: "#3c4658", skin: "#8d5a3a", hair: "#0f0e0d",
  },
  {
    id: "c5", kind: "customer", mode: "seated",
    seat: { x: 3.5, z: 1.5, rotation: Math.PI / 2 },
    shirt: "#4a7ab5", pants: "#4a4038", skin: "#e8b98f", hair: "#4a3524",
  },
  {
    id: "c6", kind: "customer", mode: "seated",
    seat: { x: -6.5, z: -5, rotation: Math.PI / 2 },
    shirt: "#b58a4a", pants: "#333a46", skin: "#c98d5f", hair: "#2b2620",
  },
  // pessoal e clientes em movimento
  {
    id: "w1", kind: "waiter", mode: "walking",
    path: [
      { x: 2.5, z: 4.8 },
      { x: 1.5, z: 0.5 },
      { x: 2.5, z: -4.5 },
    ],
    speed: 1.15,
    shirt: "#f2f5f9", apron: "#2c3a52", hat: true,
    pants: "#20242c", skin: "#e8b98f", hair: "#2b2620",
  },
  {
    id: "c7", kind: "customer", mode: "walking",
    path: [
      { x: 6.5, z: 4.5 },
      { x: 5.8, z: 0 },
      { x: 6.5, z: -5.5 },
    ],
    speed: 0.85,
    shirt: "#5f8f6a", pants: "#4a4038", skin: "#f0c8a0", hair: "#151312",
  },
];

export interface DemoProp {
  id: string;
  type: "coffee" | "plate" | "wine" | "bread";
  x: number;
  z: number;
}

export const DEMO_PROPS: DemoProp[] = [
  { id: "p1", type: "plate", x: -5.5, z: 2.5 },
  { id: "p2", type: "coffee", x: -5.8, z: 2.25 },
  { id: "p3", type: "wine", x: -5.2, z: 2.25 },
  { id: "p4", type: "plate", x: -1.3, z: 0.6 },
  { id: "p5", type: "bread", x: -1, z: 0.25 },
  { id: "p6", type: "coffee", x: -0.65, z: 0.6 },
  { id: "p7", type: "coffee", x: 4.5, z: 1.5 },
  { id: "p8", type: "plate", x: 4.2, z: 1.75 },
  { id: "p9", type: "wine", x: 4.5, z: -2.5 },
  { id: "p10", type: "plate", x: 4.5, z: -2.2 },
  { id: "p11", type: "coffee", x: -4.5, z: -4.5 },
];

export interface DemoPendant {
  id: string;
  x: number;
  z: number;
  light?: boolean;
}

export const DEMO_PENDANTS: DemoPendant[] = [
  { id: "l1", x: -5.5, z: 2.5, light: true },
  { id: "l2", x: -1, z: 0.5, light: true },
  { id: "l3", x: 4.5, z: 1.5 },
];
