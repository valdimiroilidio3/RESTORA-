import * as THREE from "three";

/**
 * Texturas procedurais geradas em canvas (sem assets externos).
 * Executam apenas no browser; devolvem null em SSR.
 */

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(c: HTMLCanvasElement, repeatX = 1, repeatY = 1): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Pavimento em losangos escuros (1 canvas = 4 m × 4 m, 4 azulejos de 1 m). */
export function makeFloorTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const c = makeCanvas(512, 512);
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const rand = rng(42);
  const T = 128;
  for (let ty = 0; ty < 4; ty++) {
    for (let tx = 0; tx < 4; tx++) {
      const even = (tx + ty) % 2 === 0;
      ctx.fillStyle = even ? "#182231" : "#141c29";
      ctx.fillRect(tx * T, ty * T, T, T);
      // micro-variação por azulejo
      ctx.fillStyle = `rgba(255,255,255,${0.008 + rand() * 0.02})`;
      ctx.fillRect(tx * T, ty * T, T, T);
      // pátinas
      for (let i = 0; i < 26; i++) {
        ctx.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.05)";
        ctx.fillRect(tx * T + rand() * T, ty * T + rand() * T, 2 + rand() * 3, 2);
      }
    }
  }
  // juntas
  ctx.strokeStyle = "#0a0f18";
  ctx.lineWidth = 5;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * T, 0);
    ctx.lineTo(i * T, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * T);
    ctx.lineTo(512, i * T);
    ctx.stroke();
  }
  return toTexture(c, 4, 4);
}

interface WallOpts {
  windows?: number;
  door?: boolean;
  passThrough?: boolean;
  seed?: number;
}

/** Parede de 16 m × 3 m (1024 × 192 px, ~64 px/m). */
export function makeWallTexture(opts: WallOpts): THREE.CanvasTexture | null {
  const { windows = 0, door = false, passThrough = false, seed = 1 } = opts;
  if (typeof document === "undefined") return null;
  const c = makeCanvas(1024, 192);
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const rand = rng(seed * 7919);

  // base com ligeiro gradiente vertical
  const g = ctx.createLinearGradient(0, 0, 0, 192);
  g.addColorStop(0, "#1d2a40");
  g.addColorStop(1, "#161f30");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 192);
  // pátina vertical subtil
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = `rgba(255,255,255,${0.005 + rand() * 0.012})`;
    ctx.fillRect(rand() * 1024, 0, 1 + rand() * 2, 192);
  }

  // rodapé / painéis inferiores (0,9 m)
  ctx.fillStyle = "#111a29";
  ctx.fillRect(0, 138, 1024, 54);
  ctx.fillStyle = "#2b3b58";
  ctx.fillRect(0, 138, 1024, 4);
  // painéis decorativos do rodapé
  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 2;
  for (let x = 32; x < 1024; x += 128) {
    ctx.strokeRect(x, 150, 96, 32);
  }

  const win = (x: number, w: number, skyTop: string, skyBottom: string, glow = false) => {
    const y = 30;
    const h = 96;
    // vãos
    ctx.fillStyle = "#0d1420";
    ctx.fillRect(x - 6, y - 6, w + 12, h + 12);
    // céu noturno suave
    const sg = ctx.createLinearGradient(0, y, 0, y + h);
    sg.addColorStop(0, skyTop);
    sg.addColorStop(1, skyBottom);
    ctx.fillStyle = sg;
    ctx.fillRect(x, y, w, h);
    // estrelas/luzes distantes
    if (!glow) {
      for (let i = 0; i < 14; i++) {
        ctx.fillStyle = `rgba(255,255,255,${0.15 + rand() * 0.35})`;
        ctx.fillRect(x + rand() * w, y + rand() * h * 0.7, 2, 2);
      }
    }
    // moldura
    ctx.fillStyle = "#dfe5ee";
    ctx.fillRect(x - 8, y - 8, w + 16, 8);
    ctx.fillRect(x - 8, y + h, w + 16, 8);
    ctx.fillRect(x - 8, y, 8, h);
    ctx.fillRect(x + w, y, 8, h);
    // caixilhos
    ctx.fillStyle = "#c8d0dc";
    ctx.fillRect(x + w / 2 - 3, y, 6, h);
    ctx.fillRect(x, y + h / 2 - 3, w, 6);
    // peitoril
    ctx.fillStyle = "#31405c";
    ctx.fillRect(x - 14, y + h + 8, w + 28, 10);
  };

  if (windows > 0) {
    const w = 150;
    const gap = 1024 / (windows + 1);
    for (let i = 1; i <= windows; i++) {
      win(gap * i - w / 2, w, "#22344d", "#486a92");
    }
  }

  if (door) {
    const x = 640;
    const y = 58;
    const w = 112;
    const h = 134;
    ctx.fillStyle = "#0d1420";
    ctx.fillRect(x - 8, y - 8, w + 16, h + 8);
    ctx.fillStyle = "#4a3524";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.lineWidth = 4;
    ctx.strokeRect(x + 12, y + 12, w - 24, h / 2 - 16);
    ctx.strokeRect(x + 12, y + h / 2 + 6, w - 24, h / 2 - 18);
    ctx.fillStyle = "#c9a86a";
    ctx.beginPath();
    ctx.arc(x + w - 16, y + h / 2 + 6, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  if (passThrough) {
    // janela de serviço da cozinha com luz quente
    const x = 400;
    const y = 42;
    const w = 240;
    const h = 84;
    ctx.fillStyle = "#0d1420";
    ctx.fillRect(x - 8, y - 8, w + 16, h + 16);
    const wg = ctx.createLinearGradient(0, y, 0, y + h);
    wg.addColorStop(0, "#f5c97b");
    wg.addColorStop(1, "#b97a35");
    ctx.fillStyle = wg;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(x + 30, y + 20, 40, h - 20);
    ctx.fillRect(x + 120, y + 12, 56, h - 12);
    ctx.fillStyle = "#dfe5ee";
    ctx.fillRect(x - 8, y - 8, w + 16, 8);
    ctx.fillRect(x - 8, y + h, w + 16, 10);
    ctx.fillRect(x - 8, y, 8, h);
    ctx.fillRect(x + w, y, 8, h);
  }

  return toTexture(c, 1, 1);
}
