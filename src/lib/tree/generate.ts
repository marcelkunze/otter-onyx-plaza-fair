import { mulberry32, randInt, randRange } from "./rng";
import type { Foliage, TreeNode, TreeParams } from "./types";

const TAU = Math.PI * 2;

export type GeneratedTree = {
  root: TreeNode;
  trunkLength: number;
  particles: Particle[];
};

export type Particle = {
  x: number;
  y: number;
  size: number;
  speed: number;
  wobble: number;
  phase: number;
  spin: number;
};

export function generateTree(
  params: TreeParams,
  canvasW: number,
  canvasH: number,
): GeneratedTree {
  const rng = mulberry32(params.seed);
  const span =
    canvasW < 720
      ? Math.min(canvasW * 1.35, canvasH * 0.56)
      : Math.min(canvasW, canvasH);
  const trunkLength = span * (0.17 + params.length * 0.075);
  const trunkWidth = trunkLength * 0.11;
  const spread = (params.angle * Math.PI) / 180;
  const maxDepth = params.depth;

  const root: TreeNode = buildBranch({
    depth: 0,
    maxDepth,
    length: trunkLength,
    width: trunkWidth,
    angle: randRange(rng, -0.05, 0.05),
    spread,
    rng,
  });

  const particles: Particle[] = [];
  const count = 28;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: rng(),
      y: 0.08 + rng() * 0.7,
      size: randRange(rng, 1.2, 3.4),
      speed: randRange(rng, 0.012, 0.04),
      wobble: randRange(rng, 0.4, 1.4),
      phase: rng() * TAU,
      spin: randRange(rng, -1.2, 1.2),
    });
  }

  return { root, trunkLength, particles };
}

function buildBranch(opts: {
  depth: number;
  maxDepth: number;
  length: number;
  width: number;
  angle: number;
  spread: number;
  rng: () => number;
}): TreeNode {
  const { depth, maxDepth, length, width, angle, spread, rng } = opts;
  const start = (depth / (maxDepth + 0.4)) * 0.58;
  const dur = 0.42 + rng() * 0.08;

  const node: TreeNode = {
    length,
    width,
    angle,
    depth,
    phase: rng() * TAU,
    sway: 0.1 + depth * 0.085,
    start,
    dur,
    children: [],
    foliage: [],
  };

  if (depth >= maxDepth) {
    node.foliage = makeFoliage(rng, maxDepth, true);
    return node;
  }

  if (depth >= Math.max(2, maxDepth - 2)) {
    node.foliage = makeFoliage(rng, maxDepth, false);
  }

  const forks =
    depth === 0 ? 2 : depth < 3 ? (rng() < 0.22 ? 3 : 2) : rng() < 0.16 ? 3 : 2;

  for (let i = 0; i < forks; i++) {
    const t = i / (forks - 1);
    const signed = (t - 0.5) * 2;
    const jitter = randRange(rng, -0.28, 0.28) * spread;
    const childAngle = signed * spread * (0.82 + rng() * 0.38) + jitter;
    const shrink = randRange(rng, 0.68, 0.82);
    const childLen = length * shrink * (0.92 + Math.abs(signed) * 0.04);
    const childWidth = Math.max(0.55, width * randRange(rng, 0.55, 0.7));

    node.children.push(
      buildBranch({
        depth: depth + 1,
        maxDepth,
        length: childLen,
        width: childWidth,
        angle: childAngle,
        spread: spread * (0.92 + rng() * 0.12),
        rng,
      }),
    );
  }

  if (depth > 1 && depth < maxDepth - 1 && rng() < 0.18) {
    const twigSide = rng() < 0.5 ? -1 : 1;
    node.children.push(
      buildBranch({
        depth: depth + 2,
        maxDepth,
        length: length * randRange(rng, 0.32, 0.48),
        width: Math.max(0.5, width * 0.4),
        angle: twigSide * spread * randRange(rng, 0.7, 1.25),
        spread: spread * 0.8,
        rng,
      }),
    );
  }

  return node;
}

function makeFoliage(rng: () => number, maxDepth: number, tip: boolean): Foliage[] {
  const detailed = maxDepth <= 8;
  const count = tip
    ? detailed
      ? randInt(rng, 4, 7)
      : randInt(rng, 2, 4)
    : detailed
      ? randInt(rng, 1, 3)
      : rng() < 0.55
        ? 1
        : 0;
  const out: Foliage[] = [];
  for (let i = 0; i < count; i++) {
    out.push({
      along: tip ? randRange(rng, 0.72, 1) : randRange(rng, 0.45, 0.95),
      angle: randRange(rng, -1.1, 1.1),
      size: randRange(rng, tip ? 0.7 : 0.45, tip ? 1.35 : 0.9),
      mix: rng(),
      kind: rng() < 0.55 ? 0 : 1,
    });
  }
  return out;
}
