import { SlidersHorizontal } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Drawer } from "vaul";
import { AuthSlot } from "@/components/auth-slot";
import { ControlPanel } from "@/components/control-panel";
import { TreeCanvas } from "@/components/tree-canvas";
import { Button } from "@/components/ui/button";
import { randomSeed } from "@/lib/tree/rng";
import { DEFAULT_PARAMS, type TreeParams } from "@/lib/tree/types";

export function TreeStudio() {
  const [params, setParams] = useState<TreeParams>(DEFAULT_PARAMS);
  const [growKey, setGrowKey] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const patch = useCallback((next: Partial<TreeParams>) => {
    setParams((p) => ({ ...p, ...next }));
  }, []);

  const regenerate = useCallback(() => {
    setParams((p) => ({ ...p, seed: randomSeed() }));
    setGrowKey((k) => k + 1);
  }, []);

  const grow = useCallback(() => {
    setGrowKey((k) => k + 1);
  }, []);

  const download = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.download = `arbor-${params.seed}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  }, [params.seed]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        regenerate();
      } else if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        grow();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [regenerate, grow]);

  return (
    <div className="relative isolate h-dvh w-full overflow-hidden bg-bg text-fg">
      <div className="absolute inset-0">
        <TreeCanvas
          params={params}
          growKey={growKey}
          onReady={(c) => {
            canvasRef.current = c;
          }}
        />
      </div>

      <header className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 p-4 md:p-6">
        <div className="pointer-events-auto">
          <p className="title-shadow font-display text-2xl font-medium tracking-tight text-balance text-fg md:text-3xl">
            Arbor
          </p>
          <p className="title-shadow mt-0.5 text-sm text-muted">Living fractal trees</p>
        </div>
        <div className="pointer-events-auto">
          <AuthSlot />
        </div>
      </header>

      <aside className="pointer-events-none absolute bottom-6 left-6 top-24 z-10 hidden w-96 md:block">
        <div className="panel pointer-events-auto flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface p-4">
          <div className="min-h-0 flex-1 overflow-y-auto pr-1">
            <ControlPanel
              params={params}
              onChange={patch}
              onRegenerate={regenerate}
              onGrow={grow}
              onDownload={download}
            />
          </div>
        </div>
      </aside>

      <div className="absolute inset-x-0 bottom-0 z-10 p-3 md:hidden">
        <Drawer.Root>
          <div className="panel flex items-center gap-2 rounded-xl border border-border bg-surface p-2">
            <Button
              type="button"
              onClick={regenerate}
              className="min-h-11 flex-1"
            >
              Regenerate
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={grow}
              className="min-h-11"
            >
              Grow
            </Button>
            <Drawer.Trigger asChild>
              <Button
                type="button"
                variant="secondary"
                className="min-h-11 min-w-11"
                aria-label="Open controls"
              >
                <SlidersHorizontal />
              </Button>
            </Drawer.Trigger>
          </div>
          <Drawer.Portal>
            <Drawer.Overlay className="fixed inset-0 z-40 bg-bg/70" />
            <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col rounded-t-xl border border-border bg-surface outline-none">
              <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-border" />
              <div className="overflow-y-auto px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4">
                <p className="mb-4 font-display text-lg text-fg">Shape the tree</p>
                <ControlPanel
                  params={params}
                  onChange={patch}
                  onRegenerate={regenerate}
                  onGrow={grow}
                  onDownload={download}
                />
              </div>
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root>
      </div>
    </div>
  );
}
