// The Blossom Hill scene: a 360×225 pixel-art night with a blossom tree that
// moves in the wind. Ported from the locked sketch in
// .impeccable/mocks/decision/r12-blossom.html.

export interface Scene {
  /** A small rise in wind strength. */
  gust(strength?: number): void;
  /** One star flares briefly. */
  flare(): void;
  /** A shooting star crosses the sky. */
  shootingStar(): void;
}

const W = 360;
const H = 225;

const bayerMatrix = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
const bayer = (x: number, y: number) => bayerMatrix[y & 3][x & 3] / 16;

function canvas(width: number, height: number) {
  const element = document.createElement("canvas");
  element.width = width;
  element.height = height;
  return [element, element.getContext("2d")!] as const;
}

interface Star {
  x: number;
  y: number;
  p: number;
  s: number;
  big: boolean;
}

interface Glyph {
  x: number;
  y: number;
  q: number;
  big: boolean;
  tw: boolean;
}

interface Leaf {
  c: HTMLCanvasElement;
  x: number;
  y: number;
  sx: number;
  sy: number;
  edge: number;
  h: number;
  dx: number;
  dy: number;
}

function build() {
  let seed = 11;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Backdrop: sky, ridges, moon, hill, fallen blossoms.
  const [back, b] = canvas(W, H);
  const sky = [
    "#0b0a2e",
    "#120f3c",
    "#1c164d",
    "#2a1d5e",
    "#3d2670",
    "#56327f",
    "#7a4592",
  ];
  const horizon = 176;
  for (let y = 0; y < horizon; y++) {
    const t = (y / horizon) * (sky.length - 1);
    const i = Math.floor(t);
    const f = t - i;
    for (let x = 0; x < W; x++) {
      b.fillStyle =
        sky[Math.min(sky.length - 1, i + (f > bayer(x, y) ? 1 : 0))];
      b.fillRect(x, y, 1, 1);
    }
  }
  b.fillStyle = "#2c1f62";
  for (let x = 0; x < W; x++) {
    const h = Math.round(
      170 -
        Math.abs(Math.sin(x * 0.016 + 2)) * 10 -
        Math.sin(x * 0.05 + 2) * 2.5,
    );
    b.fillRect(x, h, 1, horizon - h + 2);
  }
  const [mx, my, mr] = [300, 40, 13];
  for (let y = -mr; y <= mr; y++) {
    for (let x = -mr; x <= mr; x++) {
      const d = x * x + y * y;
      const d2 = (x - mr * 0.45) ** 2 + (y + mr * 0.2) ** 2;
      if (d <= mr * mr && d2 > (mr * 0.85) ** 2) {
        b.fillStyle = d > (mr - 1.5) ** 2 ? "#c79ad8" : "#f6d9f0";
        b.fillRect(mx + x, my + y, 1, 1);
      }
    }
  }
  for (let x = 0; x < W; x++) {
    const h = Math.round(
      178 + Math.sin(x * 0.018 + 1.2) * 4 + Math.sin(x * 0.05) * 1.5,
    );
    b.fillStyle = "#120f33";
    b.fillRect(x, h, 1, H - h);
    b.fillStyle = "#2a2160";
    b.fillRect(x, h, 1, 1);
    if (rand() < 0.25) b.fillRect(x, h - 1, 1, 1);
  }
  for (let i = 0; i < 70; i++) {
    const x = Math.floor(rand() * W);
    const y = 184 + Math.floor(rand() * 38);
    b.fillStyle = rand() < 0.5 ? "#3a2a78" : "#5a3f96";
    b.fillRect(x, y, 1, 1);
  }
  for (let i = 0; i < 60; i++) {
    const a = rand() * 6.28;
    const r = rand();
    const x = Math.round(100 + Math.cos(a) * r * 70);
    const y = Math.round(192 + Math.sin(a) * r * 7);
    if (y > 183) {
      b.fillStyle = rand() < 0.5 ? "#a83f94" : "#d462a8";
      b.fillRect(x, y, 1, 1);
    }
  }
  const stars: Star[] = [];
  for (let i = 0; i < 140; i++) {
    stars.push({
      x: Math.floor(rand() * W),
      y: Math.floor(rand() * 150),
      p: rand() * 6.28,
      s: 0.4 + rand() * 0.8,
      big: rand() > 0.94,
    });
  }

  // Tree crown.
  const bark = "#0d0820";
  const TX = 100;
  const TY = 192;
  const CY0 = 40;
  const CW = 210;
  const CH = 130;
  const [crown, k] = canvas(CW, CH);
  const cx = 105;
  const cy = 62;
  const rx = 92;
  const ry = 50;
  const lumps: [number, number, number][] = [];
  for (let i = 0; i < 7; i++)
    lumps.push([rand() * 0.14, rand() * 6.28, 3 + Math.floor(rand() * 4)]);
  // Below 1 is inside the crown.
  const field = (x: number, y: number) => {
    const dx = (x - cx) / rx;
    const dy = (y - cy) / ry;
    const a = Math.atan2(dy, dx);
    let r = 1;
    for (const [m, ph, f] of lumps) r += m * Math.sin(a * f + ph);
    if (dy > 0) r *= 0.86;
    return Math.hypot(dx, dy) / r;
  };
  const N: number[] = [];
  for (let i = 0; i < 64 * 64; i++) N.push(rand());
  const noise = (x: number, y: number) => {
    const xi = Math.floor(x) & 63;
    const yi = Math.floor(y) & 63;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const a = N[yi * 64 + xi];
    const b2 = N[yi * 64 + ((xi + 1) & 63)];
    const c = N[((yi + 1) & 63) * 64 + xi];
    const d = N[((yi + 1) & 63) * 64 + ((xi + 1) & 63)];
    return a + (b2 - a) * xf + (c - a) * yf + (a - b2 - c + d) * xf * yf;
  };

  // 1) Dark blossom mass with a ragged, dithered edge and shadowed pockets.
  const mass = ["#3a1450", "#561d68", "#76287c", "#963690"];
  for (let y = 0; y < CH; y++) {
    for (let x = 0; x < CW; x++) {
      const f = field(x, y);
      const n = noise(x / 7, y / 7) * 0.6 + noise(x / 3, y / 3) * 0.4;
      if (f < 0.78 + n * 0.32) {
        const h = 1 - y / CH;
        let v = 0.25 + h * 0.45 + (n - 0.5) * 0.5 - (f > 0.85 ? 0.15 : 0);
        if (n < 0.32) v -= 0.25;
        const q = Math.max(
          0,
          Math.min(
            mass.length - 1,
            Math.floor((v + bayer(x, y) * 0.25) * mass.length),
          ),
        );
        k.fillStyle = mass[q];
        k.fillRect(x, y, 1, 1);
      }
    }
  }

  // 2) Limbs threading through the crown.
  const limbs: [number, number, number, number, number, number][] = [];
  const grow = (
    x: number,
    y: number,
    ang: number,
    len: number,
    w: number,
    d: number,
  ) => {
    ang = Math.max(0.15 * Math.PI, Math.min(0.85 * Math.PI, ang));
    const x2 = x + Math.cos(ang) * len;
    const y2 = y - Math.sin(ang) * len;
    limbs.push([x, y, x2, y2, w, d]);
    if (d >= 4) return;
    for (let i = 0; i < 2; i++) {
      grow(
        x2,
        y2,
        ang + (i ? -1 : 1) * (0.45 + rand() * 0.35),
        len * (0.62 + rand() * 0.12),
        Math.max(1, w * 0.6),
        d + 1,
      );
    }
  };
  grow(TX + 5, TY - 42, Math.PI / 2 - 0.12, 24, 10, 1);
  const line = (
    ctx: CanvasRenderingContext2D,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    w: number,
  ) => {
    ctx.fillStyle = bark;
    const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1)) * 2;
    const ww = Math.max(1, Math.round(w));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      ctx.fillRect(
        Math.round(x1 + (x2 - x1) * t - ww / 2),
        Math.round(y1 + (y2 - y1) * t),
        ww,
        1,
      );
    }
  };
  for (const [x1, y1, x2, y2, w, d] of limbs) {
    if (d > 3) continue;
    const ox = TX - cx;
    if (field(x2 - ox, y2 - CY0) > 0.9) continue;
    line(k, x1 - ox, y1 - CY0, x2 - ox, y2 - CY0, w);
  }

  // 3) Hundreds of pixel flowers, brighter toward the top left.
  const petal = ["#b84d9c", "#d462a8", "#f08cc0", "#ffc4e0", "#fff0f8"];
  const glyphs: Glyph[] = [];
  for (let i = 0; i < 1400; i++) {
    const x = Math.floor(rand() * CW);
    const y = Math.floor(rand() * CH);
    const f = field(x, y);
    if (f > 1.02 + rand() * 0.08) continue;
    const n = noise(x / 7, y / 7);
    if (n < 0.3 && rand() < 0.85) continue;
    const h = 1 - y / CH;
    const l = ((cx - x) / rx) * 0.15;
    const v = h * 0.6 + l + rand() * 0.35 + (f > 0.9 ? -0.1 : 0);
    const q = Math.max(
      0,
      Math.min(petal.length - 1, Math.floor(v * petal.length)),
    );
    const big = rand() < 0.35;
    glyphs.push({ x, y, q, big, tw: rand() < 0.3 });
    rand();
  }
  glyphs.sort((a, b2) => a.q - b2.q);
  const drawGlyph = (
    ctx: CanvasRenderingContext2D,
    glyph: Glyph,
    colour: string,
  ) => {
    ctx.fillStyle = colour;
    if (glyph.big) {
      ctx.fillRect(glyph.x, glyph.y - 1, 1, 3);
      ctx.fillRect(glyph.x - 1, glyph.y, 3, 1);
      ctx.fillStyle = petal[Math.min(4, glyph.q + 1)];
      ctx.fillRect(glyph.x, glyph.y, 1, 1);
    } else ctx.fillRect(glyph.x, glyph.y, 1, 1);
  };
  for (const glyph of glyphs)
    if (!glyph.tw) drawGlyph(k, glyph, petal[glyph.q]);

  // Leaf clusters: the crown split into small Voronoi cells that move alone.
  const img = k.getImageData(0, 0, CW, CH).data;
  const SP = 6;
  const seeds: [number, number][] = [];
  for (let gy = 0; gy < CH; gy += SP) {
    for (let gx = 0; gx < CW; gx += SP)
      seeds.push([gx + rand() * SP, gy + rand() * SP]);
  }
  const cols = Math.ceil(CW / SP);
  const owner = new Int32Array(CW * CH).fill(-1);
  for (let y = 0; y < CH; y++) {
    for (let x = 0; x < CW; x++) {
      if (img[(y * CW + x) * 4 + 3] === 0) continue;
      let best = -1;
      let bd = 1e9;
      const gx = Math.floor(x / SP);
      const gy = Math.floor(y / SP);
      for (let j = -1; j <= 1; j++) {
        for (let i = -1; i <= 1; i++) {
          const sx = gx + i;
          const sy = gy + j;
          if (sx < 0 || sy < 0 || sx >= cols) continue;
          const id = sy * cols + sx;
          const sd = seeds[id];
          if (!sd) continue;
          const d = (sd[0] - x) ** 2 + (sd[1] - y) ** 2;
          if (d < bd) {
            bd = d;
            best = id;
          }
        }
      }
      owner[y * CW + x] = best;
    }
  }
  const clusters = new Map<
    number,
    { x0: number; y0: number; x1: number; y1: number; px: number[] }
  >();
  for (let y = 0; y < CH; y++) {
    for (let x = 0; x < CW; x++) {
      const o = owner[y * CW + x];
      if (o < 0) continue;
      let c = clusters.get(o);
      if (!c) {
        c = { x0: x, y0: y, x1: x, y1: y, px: [] };
        clusters.set(o, c);
      }
      c.x0 = Math.min(c.x0, x);
      c.y0 = Math.min(c.y0, y);
      c.x1 = Math.max(c.x1, x);
      c.y1 = Math.max(c.y1, y);
      c.px.push(x, y);
    }
  }
  const leaves: Leaf[] = [];
  const leafById = new Map<number, Leaf>();
  for (const [id, c] of clusters) {
    const w = c.x1 - c.x0 + 1;
    const h = c.y1 - c.y0 + 1;
    const [cc, ck] = canvas(w, h);
    const data = ck.createImageData(w, h);
    for (let i = 0; i < c.px.length; i += 2) {
      const x = c.px[i];
      const y = c.px[i + 1];
      const si = (y * CW + x) * 4;
      const di = ((y - c.y0) * w + (x - c.x0)) * 4;
      for (let q = 0; q < 4; q++) data.data[di + q] = img[si + q];
    }
    ck.putImageData(data, 0, 0);
    const [sx, sy] = seeds[id];
    const leaf: Leaf = {
      c: cc,
      x: c.x0,
      y: c.y0,
      sx,
      sy,
      edge: Math.min(1, Math.max(0.25, (field(sx, sy) - 0.35) * 1.6)),
      h: 1 - sy / CH,
      dx: 0,
      dy: 0,
    };
    leaves.push(leaf);
    leafById.set(id, leaf);
  }
  leaves.sort((a, b2) => a.sy - b2.sy);

  // A static darker under-layer so moving clusters never open holes.
  const [under, uk] = canvas(CW, CH);
  uk.drawImage(crown, 0, 0);
  uk.globalCompositeOperation = "source-atop";
  uk.fillStyle = "rgba(40,10,60,.72)";
  uk.fillRect(0, 0, CW, CH);

  return {
    rand,
    back,
    stars,
    noise,
    under,
    leaves,
    leafById,
    owner,
    glyphs,
    petal,
    drawGlyph,
    TX,
    TY,
    cx,
    CY0,
    CW,
    CH,
  };
}

let current: Scene | undefined;

/** The page's scene, drawn into the canvases the layout renders. */
export function getScene(): Scene {
  current ??= createScene(
    document.querySelector<HTMLCanvasElement>("#scene")!,
    document.querySelector<HTMLCanvasElement>("#glow")!,
  );
  return current;
}

function createScene(view: HTMLCanvasElement, glow: HTMLCanvasElement): Scene {
  const g = view.getContext("2d")!;
  const gl = glow.getContext("2d")!;
  const s = build();
  // A strip of the hill's ground, tiled below the canvas on tall screens.
  const [tile, tk] = canvas(W, 45);
  tk.drawImage(s.back, 0, 200, W, 25, 0, 0, W, 25);
  tk.drawImage(s.back, 0, 200, W, 20, 0, 25, W, 20);
  view.parentElement!.style.setProperty(
    "--ground-tile",
    `url(${tile.toDataURL()})`,
  );
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  let gust = 0;
  let gustTarget = 0;
  let shoot: { x: number; y: number; t: number } | null = null;
  let flare: { x: number; y: number; t: number } | null = null;
  let frameId = 0;
  let settled = false;
  // The clock is wall time, so the sky carries on across page loads.
  const now = () => (Date.now() / 1000) % 100000;

  function brighten() {
    glow.classList.remove("react");
    void glow.offsetWidth;
    glow.classList.add("react");
  }

  function frame() {
    const still = reducedMotion.matches;
    const t = still ? 0 : now();
    const clock = now();
    g.drawImage(s.back, 0, 0);

    for (const star of s.stars) {
      const v = Math.sin(t * star.s * 1.4 + star.p);
      if (v > -0.3) {
        g.fillStyle = v > 0.6 ? "#fbe9ff" : "#8c79c8";
        g.fillRect(star.x, star.y, 1, 1);
        if (star.big && v > 0.5) {
          g.globalAlpha = 0.55;
          g.fillRect(star.x - 1, star.y, 3, 1);
          g.fillRect(star.x, star.y - 1, 1, 3);
          g.globalAlpha = 1;
        }
      }
    }
    if (flare) {
      const kk = clock - flare.t;
      if (kk < 1.6) {
        const r = still ? 3 : Math.round(4 * Math.sin((kk / 1.6) * Math.PI));
        g.fillStyle = "#fff6fd";
        g.fillRect(flare.x - r, flare.y, r * 2 + 1, 1);
        g.fillRect(flare.x, flare.y - r, 1, r * 2 + 1);
      } else flare = null;
    }
    if (shoot && !still) {
      const kk = (clock - shoot.t) / 1.3;
      if (kk < 1) {
        const e = 1 - (1 - kk) ** 2;
        for (let i = 0; i < 18; i++) {
          g.globalAlpha = (1 - i / 18) * (1 - kk * 0.6);
          g.fillStyle = i < 2 ? "#fff" : "#f6d9f0";
          g.fillRect(
            Math.round(shoot.x - e * 130 + i * 2.2),
            Math.round(shoot.y + e * 48 - i * 0.8),
            1,
            1,
          );
        }
        g.globalAlpha = 1;
      } else shoot = null;
    } else if (still) shoot = null;

    // Trunk: thick, with a strong bend and a root flare.
    for (let y = s.TY - 44; y <= s.TY; y++) {
      const tt = (y - (s.TY - 44)) / 44;
      const w = Math.round(12 + tt * tt * tt * 12);
      const bend = Math.sin((1 - tt) * 2.6) * 9 - tt * 2;
      const x = Math.round(s.TX + bend - w / 2);
      g.fillStyle = "#0d0820";
      g.fillRect(x, y, w, 1);
      g.fillStyle = "#2a1640";
      g.fillRect(x + 2, y, 2, 1);
      g.fillStyle = "#1a0f30";
      g.fillRect(x + 3, y, Math.round(w * 0.35), 1);
      if (tt > 0.25 && y % 6 === 0) {
        g.fillStyle = "#2a1640";
        g.fillRect(x + Math.round(w * 0.65), y, 1, 3);
      }
    }

    // Wind always blows left to right: a calm sway plus irregular gusts.
    gust += (gustTarget - gust) * 0.03;
    gustTarget *= 0.988;
    const breeze =
      Math.max(
        0,
        Math.sin(t * 0.31) * 0.5 +
          Math.sin(t * 0.73 + 2) * 0.3 +
          Math.sin(t * 1.9) * 0.12,
      ) + gust;
    const wave = ((t * 38) % (s.CW + 120)) - 60;
    const ox = s.TX - s.cx;
    g.drawImage(s.under, ox, s.CY0);
    // A soft noise field drifts across; each cluster is nudged along the wind
    // and slightly down, then eases back.
    const drift = t * 9;
    for (const leaf of s.leaves) {
      if (!still) {
        const n =
          s.noise((leaf.sx - drift) / 9 + 20, leaf.sy / 11) * 0.65 +
          s.noise((leaf.sx - drift * 1.7) / 4.5 + 7, leaf.sy / 5) * 0.35;
        const push =
          Math.max(0, n - 0.42) *
          (1.1 + breeze * 1.3) *
          leaf.edge *
          (0.55 + leaf.h * 0.6) *
          1.6;
        const tx = push;
        const ty = push * 0.55 - Math.max(0, 0.5 - n) * leaf.edge * 0.5;
        const ease = settled ? 0.12 : 1;
        leaf.dx += (tx - leaf.dx) * ease;
        leaf.dy += (ty - leaf.dy) * ease;
      } else {
        leaf.dx = 0;
        leaf.dy = 0;
      }
      g.drawImage(
        leaf.c,
        ox + leaf.x + Math.round(leaf.dx),
        s.CY0 + leaf.y + Math.round(leaf.dy),
      );
    }
    settled = true;
    // A brightness ripple sweeps across some of the blossoms.
    for (const glyph of s.glyphs) {
      if (!glyph.tw) continue;
      const near = !still && Math.abs(glyph.x - wave) < 14 && breeze > 0.35;
      const v = near ? Math.min(4, glyph.q + 1) : glyph.q;
      const leaf = s.leafById.get(
        s.owner[
          Math.min(s.CH - 1, glyph.y) * s.CW + Math.min(s.CW - 1, glyph.x)
        ],
      );
      const lx = leaf ? Math.round(leaf.dx) : 0;
      const ly = leaf ? Math.round(leaf.dy) : 0;
      s.drawGlyph(
        g,
        { ...glyph, x: glyph.x + ox + lx, y: glyph.y + s.CY0 + ly },
        s.petal[v],
      );
    }
    gl.clearRect(0, 0, W, H);
    gl.drawImage(view, 0, 0);

    // A still scene only redraws while a reaction is showing.
    if (still && !flare) frameId = 0;
    else frameId = requestAnimationFrame(frame);
  }

  function run() {
    if (!frameId && !document.hidden) frameId = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(frameId);
    frameId = 0;
  }

  const scene: Scene = {
    gust(strength = 0.9) {
      if (reducedMotion.matches) brighten();
      else gustTarget = Math.max(gustTarget, strength);
    },
    flare() {
      const star = s.stars[Math.floor(s.rand() * s.stars.length)];
      flare = { x: star.x, y: star.y, t: now() };
      run();
    },
    shootingStar() {
      if (reducedMotion.matches) {
        brighten();
        return;
      }
      shoot = { x: 220 + s.rand() * 80, y: 10 + s.rand() * 25, t: now() };
    },
  };

  const sweep = () => {
    if (!document.hidden && !reducedMotion.matches) scene.shootingStar();
  };
  setTimeout(sweep, 1600);
  setInterval(sweep, 9000);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else run();
  });
  reducedMotion.addEventListener("change", run);
  run();
  return scene;
}
