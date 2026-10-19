import type { RestaurantInfo, SceneObject } from "./types";

export const DEMO_RESTAURANT: RestaurantInfo = {
  name: "Café Lumen",
  type: "Cafetaria",
};

/**
 * Layout de demonstração. Identificado como demonstração na aplicação
 * (especificação §6): nenhum dado deste layout deve ser apresentado como
 * resultado real do utilizador.
 */
export const DEMO_LAYOUT: Omit<SceneObject, "id">[] = [
  // Cozinha (frente do campo, z positivo)
  { type: "estacao-cozinha", x: 2, z: 5.5, rotation: 0 },
  { type: "fogao", x: -3.5, z: 5.5, rotation: 0 },
  { type: "forno", x: -2.5, z: 5.5, rotation: 0 },
  { type: "frigorifico", x: 3.5, z: 5.5, rotation: 0 },
  { type: "balcao", x: -3, z: 4.5, rotation: 0 },
  { type: "caixa", x: 3.5, z: 4.5, rotation: 0 },

  // Bar (fundo, z negativo)
  { type: "bar", x: 3, z: -4.5, rotation: 0 },
  { type: "cadeira", x: 2.5, z: -3.5, rotation: 2 },
  { type: "cadeira", x: 3.5, z: -3.5, rotation: 2 },

  // Salão — mesa 1
  { type: "mesa-redonda", x: -4.5, z: 1.5, rotation: 0 },
  { type: "cadeira", x: -5.5, z: 1.5, rotation: 1 },
  { type: "cadeira", x: -3.5, z: 1.5, rotation: 3 },

  // Salão — mesa 2
  { type: "mesa-quadrada", x: -4.5, z: -1.5, rotation: 0 },
  { type: "cadeira", x: -5.5, z: -1.5, rotation: 1 },
  { type: "cadeira", x: -3.5, z: -1.5, rotation: 3 },

  // Salão — mesa 3 (alongada)
  { type: "mesa-alongada", x: 1, z: 0.5, rotation: 0 },
  { type: "cadeira", x: 0.5, z: -0.5, rotation: 0 },
  { type: "cadeira", x: 1.5, z: -0.5, rotation: 0 },

  // Salão — mesa 4
  { type: "mesa-redonda", x: 4.5, z: -2.5, rotation: 0 },
  { type: "cadeira", x: 3.5, z: -2.5, rotation: 1 },
  { type: "cadeira", x: 5.5, z: -2.5, rotation: 3 },

  // Decoração
  { type: "planta", x: -5.5, z: 5.5, rotation: 0 },
  { type: "planta", x: 5.5, z: 4.5, rotation: 0 },
  { type: "lampada", x: 5.5, z: -5.5, rotation: 0 },
  { type: "neon", x: -0.5, z: -5, rotation: 1 },
];
