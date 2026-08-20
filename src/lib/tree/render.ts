import { generateTree, type GeneratedTree } from "./generate";
import { lerpRgb, PALETTES, rgba } from "./palettes";
import type { OverlayMode, Palette, RGB, TreeNode, TreeParams } from "./types";

const TAU = Math.PI * 2;

export type RenderState = {
  tree: GeneratedTree;
  params: TreeParams;
  growth: number;
  time: number;
  gust: number;
  width: number;
  height: number;
  reducedMotion: boolean;
};

export function easeOutCubic(t: number) {
  const x = t < 0 ? 0 : t > 1 ? 1 : t;
  return 1 - (1 - x) ** 3;
}

export function buildState(
  params: TreeParams,
  width: number,
  height: number,
): GeneratedTree {
  return generateTree(params, width, height);
}

export function paint(ctx: CanvasRenderingContext2D, state: RenderState) {
  const { width: w, height: h, params, growth, time, gust } = state;
  const pal = PALETTES[params.palette];
  const groundY = w < 768 ? h * 0.8 : h * 0.86;
  const panel = w >= 768 ? 400 : 0;
  const originX = panel + (w - panel) * 0.5;

  drawSky(ctx, w, h, pal, time);
  drawCelestial(ctx, w, h, pal, time);
  drawHills(ctx, w, groundY, pal);
  drawHaze(ctx, w, h, pal);

  ctx.save();
  ctx.translate(originX, groundY + 6);
  drawTree(ctx, state.tree.root, {
    growth,
    time,
    wind: params.wind * 0.22 + gust * 0.55,
    pal,
    overlay: params.overlay,
    reduced: state.reducedMotion,
  });
  ctx.restore();

  drawGround(ctx, w, h, groundY, pal, originX);
  drawGrass(ctx, w, groundY, pal, params.seed);
  drawParticles(ctx, state, pal, groundY);
  drawVignette(ctx, w, h);
}

function drawSky(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  pal: Palette,
  time: number,
) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, rgba(pal.skyTop));
  g.addColorStop(0.62, rgba(lerpRgb(pal.skyTop, pal.skyBottom, 0.55)));
  g.addColorStop(1, rgba(pal.skyBottom));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  if (pal.id === "moon" || pal.id === "frost") {
    ctx.fillStyle = rgba(pal.celestial, 0.55);
    const n = pal.id === "moon" ? 28 : 12;
    for (let i = 0; i < n; i++) {
      const x = ((i * 97 + 13) % 200) / 200;
      const y = ((i * 53 + 29) % 160) / 220;
      const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * 1.3 + i));
      ctx.globalAlpha = 0.25 + tw * 0.5;
      ctx.beginPath();
      ctx.arc(x * w, y * h * 0.55, i % 5 === 0 ? 1.4 : 0.8, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

function drawCelestial(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  pal: Palette,
  time: number,
) {
  const cx = w * 0.72;
  const cy = h * 0.18;
  const r = Math.min(w, h) * 0.055;
  const pulse = 0.92 + Math.sin(time * 0.35) * 0.08;

  const glow = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 7);
  glow.addColorStop(0, rgba(pal.celestial, 0.55 * pulse));
  glow.addColorStop(0.18, rgba(pal.celestialGlow, 0.22));
  glow.addColorStop(1, rgba(pal.celestialGlow, 0));
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 7, 0, TAU);
  ctx.fill();

  const disc = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.1, cx, cy, r);
  disc.addColorStop(0, rgba(pal.celestial, 1));
  disc.addColorStop(1, rgba(lerpRgb(pal.celestial, pal.celestialGlow, 0.45), 1));
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  ctx.fill();
}

function drawHills(
  ctx: CanvasRenderingContext2D,
  w: number,
  groundY: number,
  pal: Palette,
) {
  ctx.fillStyle = rgba(pal.hill, 0.55);
  ctx.beginPath();
  ctx.moveTo(0, groundY + 40);
  ctx.quadraticCurveTo(w * 0.22, groundY - 48, w * 0.48, groundY + 18);
  ctx.quadraticCurveTo(w * 0.72, groundY + 56, w, groundY - 10);
  ctx.lineTo(w, groundY + 80);
  ctx.lineTo(0, groundY + 80);
  ctx.fill();

  ctx.fillStyle = rgba(pal.hill, 0.85);
  ctx.beginPath();
  ctx.moveTo(0, groundY + 28);
  ctx.quadraticCurveTo(w * 0.3, groundY + 8, w * 0.55, groundY + 32);
  ctx.quadraticCurveTo(w * 0.8, groundY + 52, w, groundY + 22);
  ctx.lineTo(w, groundY + 90);
  ctx.lineTo(0, groundY + 90);
  ctx.fill();
}

function drawHaze(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  pal: Palette,
) {
  const g = ctx.createLinearGradient(0, h * 0.45, 0, h * 0.86);
  g.addColorStop(0, rgba(pal.haze, 0));
  g.addColorStop(1, rgba(pal.haze, 0.12));
  ctx.fillStyle = g;
  ctx.fillRect(0, h * 0.45, w, h * 0.45);
}

function drawGround(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  groundY: number,
  pal: Palette,
  originX: number,
) {
  const g = ctx.createLinearGradient(0, groundY - 16, 0, h);
  g.addColorStop(0, rgba(pal.groundTop, 1));
  g.addColorStop(0.35, rgba(pal.ground, 1));
  g.addColorStop(1, rgba(pal.skyTop, 1));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, groundY + 10);
  ctx.quadraticCurveTo(w * 0.5, groundY - 18, w, groundY + 16);
  ctx.lineTo(w, h);
  ctx.fill();

  const shade = ctx.createRadialGradient(originX, groundY, 8, originX, groundY, w * 0.28);
  shade.addColorStop(0, "rgba(0,0,0,0.28)");
  shade.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = shade;
  ctx.fillRect(originX - w * 0.3, groundY - 24, w * 0.6, 50);
}

function drawGrass(
  ctx: CanvasRenderingContext2D,
  w: number,
  groundY: number,
  pal: Palette,
  seed: number,
) {
  ctx.strokeStyle = rgba(pal.grass, 0.85);
  ctx.lineCap = "round";
  const n = Math.floor(w / 14);
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    const x = u * w;
    const y =
      groundY +
      10 +
      Math.sin(u * Math.PI) * -16 +
      ((Math.sin(seed * 0.01 + i * 1.7) + 1) * 3);
    const hgt = 6 + ((i * 17 + seed) % 11);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + ((i % 2) * 2 - 1) * 3, y - hgt * 0.5, x + ((i % 3) - 1) * 2, y - hgt);
    ctx.stroke();
  }
}

type WalkCtx = {
  growth: number;
  time: number;
  wind: number;
  pal: Palette;
  overlay: OverlayMode;
  reduced: boolean;
};

function drawTree(ctx: CanvasRenderingContext2D, node: TreeNode, env: WalkCtx) {
  const local = easeOutCubic(
    Math.min(1, Math.max(0, (env.growth - node.start) / node.dur)),
  );
  if (local <= 0.001) return;

  const sway = env.reduced
    ? 0
    : (Math.sin(env.time * 0.85 + node.phase) * 0.62 +
        Math.sin(env.time * 1.65 + node.phase * 1.7) * 0.38) *
      env.wind *
      node.sway;

  ctx.save();
  ctx.rotate(node.angle + sway);

  const drawn = node.length * local;
  const tDepth = Math.min(1, node.depth / 10);
  const bark = lerpRgb(env.pal.barkDark, env.pal.barkLight, tDepth * 0.85);
  const faded = lerpRgb(bark, env.pal.skyBottom, tDepth * 0.12);
  const curve = Math.sin(node.phase * 3.1) * node.length * 0.09 * local;

  ctx.strokeStyle = rgba(faded, 0.25 + local * 0.75);
  ctx.lineWidth = Math.max(0.6, node.width * (1 - tDepth * 0.15));
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(curve, -drawn * 0.48, 0, -drawn);
  ctx.stroke();

  if (node.depth === 0 && local > 0.2) {
    ctx.fillStyle = rgba(env.pal.barkDark, 0.95);
    ctx.beginPath();
    const flare = node.width * 1.35;
    ctx.moveTo(-flare, 8);
    ctx.quadraticCurveTo(-node.width * 0.2, 2, -node.width * 0.45, -drawn * 0.12);
    ctx.lineTo(node.width * 0.45, -drawn * 0.12);
    ctx.quadraticCurveTo(node.width * 0.2, 2, flare, 8);
    ctx.closePath();
    ctx.fill();
  }

  ctx.translate(0, -drawn);

  if (local > 0.52) {
    for (let i = 0; i < node.children.length; i++) {
      drawTree(ctx, node.children[i], env);
    }
  }

  if (env.overlay !== "bare" && local > 0.78 && node.foliage.length) {
    drawFoliage(ctx, node, env, local);
  }

  ctx.restore();
}

function drawFoliage(
  ctx: CanvasRenderingContext2D,
  node: TreeNode,
  env: WalkCtx,
  local: number,
) {
  const fade = easeOutCubic((local - 0.78) / 0.22);
  const detailed = node.width > 2.2;
  for (let i = 0; i < node.foliage.length; i++) {
    const f = node.foliage[i];
    const useBlossom =
      env.overlay === "blossoms" || (env.overlay === "orchard" && f.kind === 1);
    const size = (5.4 + node.width * 1.45) * f.size * fade;
    ctx.save();
    ctx.rotate(f.angle + (env.reduced ? 0 : Math.sin(env.time * 1.4 + f.mix * 8) * 0.08));
    ctx.translate(0, size * (f.along - 1) * 0.4);

    if (useBlossom) {
      const col = lerpRgb(env.pal.blossomA, env.pal.blossomB, f.mix);
      if (detailed) {
        ctx.fillStyle = rgba(col, 0.82 * fade);
        for (let p = 0; p < 5; p++) {
          ctx.save();
          ctx.rotate((p / 5) * TAU);
          ctx.beginPath();
          ctx.ellipse(0, -size * 0.42, size * 0.22, size * 0.42, 0, 0, TAU);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = rgba(env.pal.blossomCenter, 0.95 * fade);
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.16, 0, TAU);
        ctx.fill();
      } else {
        ctx.fillStyle = rgba(col, 0.78 * fade);
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.55, 0, TAU);
        ctx.fill();
      }
    } else {
      const col = lerpRgb(env.pal.leafA, env.pal.leafB, f.mix);
      ctx.fillStyle = rgba(col, 0.88 * fade);
      if (detailed) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(size * 0.55, -size * 0.28, 0, -size);
        ctx.quadraticCurveTo(-size * 0.55, -size * 0.28, 0, 0);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(0, -size * 0.15, size * 0.42, size * 0.62, f.angle * 0.2, 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
  }
}

function drawParticles(
  ctx: CanvasRenderingContext2D,
  state: RenderState,
  pal: Palette,
  groundY: number,
) {
  if (state.params.overlay === "bare") return;
  const appear = easeOutCubic(Math.min(1, Math.max(0, (state.growth - 0.45) / 0.4)));
  if (appear <= 0) return;
  const { width: w, time, params, gust } = state;
  const drift = (0.15 + params.wind * 0.7 + gust) * appear;

  ctx.fillStyle = rgba(pal.particle, 0.55 * appear);
  for (let i = 0; i < state.tree.particles.length; i++) {
    const p = state.tree.particles[i];
    const x = ((p.x + time * p.speed * drift) % 1) * w;
    const y = p.y * groundY + Math.sin(time * p.wobble + p.phase) * 14;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(time * p.spin);
    if (params.overlay === "blossoms" || (params.overlay === "orchard" && i % 2 === 0)) {
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 1.1, p.size * 0.7, 0.4, 0, TAU);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.7, p.size * 1.4, 0.6, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawVignette(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const g = ctx.createRadialGradient(w * 0.5, h * 0.42, h * 0.2, w * 0.5, h * 0.5, h * 0.82);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,0.38)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
