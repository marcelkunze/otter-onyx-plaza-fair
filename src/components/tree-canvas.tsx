import { useEffect, useRef } from "react";
import { buildState, paint } from "@/lib/tree/render";
import type { GeneratedTree } from "@/lib/tree/generate";
import type { TreeParams } from "@/lib/tree/types";
import { cn } from "@/lib/utils";

const GROW_MS = 2800;

type Props = {
  params: TreeParams;
  growKey: number;
  className?: string;
  onReady?: (canvas: HTMLCanvasElement) => void;
};

export function TreeCanvas({ params, growKey, className, onReady }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const treeRef = useRef<GeneratedTree | null>(null);
  const paramsRef = useRef(params);
  const growKeyRef = useRef(growKey);
  const growthRef = useRef(0);
  const growStartRef = useRef(0);
  const gustRef = useRef(0);
  const timeRef = useRef(0);
  const reducedRef = useRef(false);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  paramsRef.current = params;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      reducedRef.current = mq.matches;
    };
    syncMotion();
    mq.addEventListener("change", syncMotion);

    let raf = 0;
    let last = performance.now();
    let cssW = 0;
    let cssH = 0;

    const rebuild = (w: number, h: number) => {
      treeRef.current = buildState(paramsRef.current, w, h);
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      cssW = parent.clientWidth;
      cssH = parent.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.floor(cssW * dpr));
      canvas.height = Math.max(1, Math.floor(cssH * dpr));
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuild(cssW, cssH);
    };

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    resize();
    onReadyRef.current?.(canvas);

    growStartRef.current = performance.now();
    growthRef.current = reducedRef.current ? 1 : 0;

    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      timeRef.current += dt;
      gustRef.current *= Math.exp(-dt * 2.6);

      if (growKeyRef.current !== growKey) {
        growKeyRef.current = growKey;
        growStartRef.current = now;
        growthRef.current = reducedRef.current ? 1 : 0;
      }

      const p = paramsRef.current;
      if (!treeRef.current) rebuild(cssW, cssH);

      if (!reducedRef.current && growthRef.current < 1) {
        growthRef.current = Math.min(1, (now - growStartRef.current) / GROW_MS);
      } else if (reducedRef.current) {
        growthRef.current = 1;
      }

      if (treeRef.current) {
        paint(ctx, {
          tree: treeRef.current,
          params: p,
          growth: growthRef.current,
          time: timeRef.current,
          gust: gustRef.current,
          width: cssW,
          height: cssH,
          reducedMotion: reducedRef.current,
        });
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    const breeze = () => {
      gustRef.current = Math.min(1.4, gustRef.current + 0.85);
    };
    canvas.addEventListener("pointerdown", breeze);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mq.removeEventListener("change", syncMotion);
      canvas.removeEventListener("pointerdown", breeze);
    };
  }, [growKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!parent) return;
    treeRef.current = buildState(
      params,
      parent.clientWidth,
      parent.clientHeight,
    );
  }, [params.seed, params.angle, params.depth, params.length]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("block size-full cursor-pointer touch-manipulation", className)}
      aria-label="Generative fractal tree. Click to send a breeze."
    />
  );
}
