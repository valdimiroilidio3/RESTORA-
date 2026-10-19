/**
 * Testes rápidos da lógica de grelha/persistência (executar: npx tsx scripts/logic.test.ts)
 */
import assert from "node:assert";
import { canPlace, footprintOf, getItem, occupancyPct, snapFor, snapToGrid, FIELD_CELLS } from "../lib/catalog";
import { DEMO_LAYOUT } from "../lib/demo";
import { loadPersisted, persistScene } from "../lib/persistence";
import type { SceneObject } from "../lib/types";

// 1. O layout de demonstração é válido (sem sobreposições, dentro do campo)
{
  const placed: SceneObject[] = [];
  for (let i = 0; i < DEMO_LAYOUT.length; i++) {
    const o = { ...DEMO_LAYOUT[i], id: `demo-${i}` };
    assert.ok(
      canPlace(placed, o.type, o.x, o.z, o.rotation),
      `demo ${i} (${o.type} @ ${o.x},${o.z}) colide ou está fora do campo`
    );
    placed.push(o);
  }
  console.log(`✓ demo layout: ${placed.length} objetos válidos`);
  console.log(`  ocupação: ${occupancyPct(placed)}%`);
}

// 2. Limites do campo e alinhamento de grelha (campo 16×16, centros ∈ [-7.5, 7.5])
{
  // 1×1 só vive em centros de meio-célula
  assert.ok(!canPlace([], "mesa-redonda", -7.75, 0, 0), "fora a oeste");
  assert.ok(!canPlace([], "mesa-redonda", 7.75, 0, 0), "fora a este");
  assert.ok(!canPlace([], "mesa-redonda", 0, -7.75, 0), "fora ao norte");
  assert.ok(!canPlace([], "mesa-redonda", 0, 7.75, 0), "fora ao sul");
  assert.ok(canPlace([], "mesa-redonda", -7.5, -7.5, 0), "canto NW válido");
  assert.ok(canPlace([], "mesa-redonda", 7.5, 7.5, 0), "canto SE válido");
  assert.ok(!canPlace([], "mesa-redonda", 0, 0, 0), "centro inteiro inválido para 1×1");
  assert.ok(canPlace([], "mesa-redonda", 0.5, 0.5, 0), "centro de meio-célula válido");
  // objeto de 2×1 (x inteiro, z meio-célula) no limite
  assert.ok(canPlace([], "balcao", 7, 0.5, 0), "balcão 2×1 apojado no limite leste");
  assert.ok(!canPlace([], "balcao", 7.5, 0.5, 0), "balcão 2×1 desalinhado no limite leste");
  assert.ok(canPlace([], "balcao", 0, 7.5, 0), "balcão 2×1 apojado no limite sul");
  assert.ok(!canPlace([], "balcao", 0, 8.5, 0), "balcão 2×1 cortado do limite sul");
  console.log("✓ limites do campo e alinhamento de grelha");
}

// 3. Sobreposição e rotação
{
  const a: SceneObject = { id: "a", type: "mesa-redonda", x: 0.5, z: 0.5, rotation: 0 };
  assert.ok(!canPlace([a], "mesa-redonda", 0.5, 0.5, 0), "sobreposição direta");
  assert.ok(canPlace([a], "mesa-redonda", 1.5, 0.5, 0), "célula adjacente válida");
  assert.ok(canPlace([a], "mesa-redonda", 0.5, 0.5, 0, "a"), "ignora a si próprio");

  // balcão 2×1 em (0, 0.5) ocupa as células (5,6) e (6,6) → mundo (-0.5,0.5) e (0.5,0.5)
  const b: SceneObject = { id: "b", type: "balcao", x: 0, z: 0.5, rotation: 0 };
  assert.ok(!canPlace([b], "mesa-redonda", -0.5, 0.5, 0), "sobre o balcão (esq.)");
  assert.ok(!canPlace([b], "mesa-redonda", 0.5, 0.5, 0), "sobre o balcão (dir.)");
  assert.ok(canPlace([b], "mesa-redonda", -1.5, 0.5, 0), "à esquerda do balcão");

  // rotação: balcão rotacionado (1) tem pegada 1×2
  const f = footprintOf(getItem("balcao")!, 1);
  assert.deepStrictEqual(f, { w: 1, d: 2 });
  // balcão 1×2 em (0.5, 0) ocupa as células (6,5) e (6,6) → mundo (0.5,-0.5) e (0.5,0.5)
  const br: SceneObject = { id: "br", type: "balcao", x: 0.5, z: 0, rotation: 1 };
  assert.ok(canPlace([], "balcao", 0.5, 0, 1), "balcão rotacionado alinhado");
  assert.ok(!canPlace([br], "mesa-redonda", 0.5, -0.5, 0), "sobre o balcão rotacionado (norte)");
  assert.ok(!canPlace([br], "mesa-redonda", 0.5, 0.5, 0), "sobre o balcão rotacionado (sul)");
  assert.ok(canPlace([br], "mesa-redonda", 1.5, 0.5, 0), "à direita do balcão rotacionado");
  console.log("✓ sobreposição e rotação");
}

// 3b. snapFor — snap adequado à pegada
{
  const balcao = getItem("balcao")!;
  assert.deepStrictEqual(snapFor(balcao, 1.3, 2.6, 0), { x: 1, z: 2.5 }, "2×1: x inteiro, z meio-célula");
  assert.deepStrictEqual(snapFor(balcao, 1.3, 2.6, 1), { x: 1.5, z: 3 }, "1×2: x meio-célula, z inteiro");
  const mesa = getItem("mesa-redonda")!;
  assert.deepStrictEqual(snapFor(mesa, 1.24, -0.76, 0), { x: 1.5, z: -0.5 }, "1×1: meio-célula");
  console.log("✓ snapFor");
}

// 4. snap
{
  assert.strictEqual(snapToGrid(0.26), 0.5);
  assert.strictEqual(snapToGrid(0.76), 1);
  assert.strictEqual(snapToGrid(-0.26), -0.5);
  assert.strictEqual(snapToGrid(1.0), 1);
  console.log("✓ snapToGrid");
}

// 5. Campo
{
  assert.strictEqual(FIELD_CELLS * FIELD_CELLS, 256);
  console.log("✓ campo 16×16 = 256 células");
}

// 6. Persistência (shim de localStorage)
{
  const storage = new Map<string, string>();
  (globalThis as any).window = {
    localStorage: {
      getItem: (k: string) => (storage.has(k) ? storage.get(k)! : null),
      setItem: (k: string, v: string) => void storage.set(k, v),
    },
  };

  const scene = {
    isDemo: true,
    restaurant: { name: "Café Lumen", type: "Cafetaria" },
    objects: DEMO_LAYOUT.map((o, i) => ({ ...o, id: `p-${i}` })),
  };
  const saved = persistScene(scene);
  assert.ok(saved && saved.savedAt > 0);
  const loaded = loadPersisted();
  assert.ok(!loaded.error, `erro: ${loaded.error}`);
  assert.ok(loaded.data);
  assert.strictEqual(loaded.data!.objects.length, scene.objects.length);
  assert.strictEqual(loaded.data!.isDemo, true);
  assert.strictEqual(loaded.data!.restaurant.name, "Café Lumen");
  console.log(`✓ persistência: round-trip de ${loaded.data!.objects.length} objetos`);

  // dados corrompidos → sem crash, erro claro
  storage.set("restora:scene:v1", "{isto não é json");
  const broken = loadPersisted();
  assert.strictEqual(broken.data, null);
  assert.ok(broken.error && broken.error.length > 0);
  console.log("✓ dados corrompidos tratados com mensagem clara");

  // objetos inválidos (tipo desconhecido, fora do campo, sobrepostos) são filtrados
  storage.set(
    "restora:scene:v1",
    JSON.stringify({
      v: 1,
      isDemo: false,
      restaurant: { name: "X", type: "Bar" },
      savedAt: 1,
      objects: [
        { id: "ok", type: "mesa-redonda", x: 0, z: 0, rotation: 0 },
        { id: "bad-type", type: "inexistente", x: 0, z: 1, rotation: 0 },
        { id: "out", type: "mesa-redonda", x: 99, z: 99, rotation: 0 },
        { id: "overlap", type: "mesa-redonda", x: 0, z: 0, rotation: 0 },
        { id: "no-num", type: "mesa-redonda", x: "a", z: 2, rotation: 0 },
      ],
    })
  );
  const filtered = loadPersisted();
  assert.ok(filtered.data);
  assert.strictEqual(filtered.data!.objects.length, 1, "só o objeto válido sobrevive");
  console.log("✓ validação de dados guardados (filtra inválidos e sobreposições)");
}

console.log("\nTodos os testes passaram ✅");
