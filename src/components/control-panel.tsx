import { Download, RotateCcw, Shuffle } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { PALETTE_LIST } from "@/lib/tree/palettes";
import type { OverlayMode, PaletteId, TreeParams } from "@/lib/tree/types";
import { cn } from "@/lib/utils";

const OVERLAYS: { id: OverlayMode; label: string }[] = [
  { id: "bare", label: "Bare" },
  { id: "leaves", label: "Leaves" },
  { id: "blossoms", label: "Blossoms" },
  { id: "orchard", label: "Orchard" },
];

type Props = {
  params: TreeParams;
  onChange: (patch: Partial<TreeParams>) => void;
  onRegenerate: () => void;
  onGrow: () => void;
  onDownload: () => void;
};

export function ControlPanel({
  params,
  onChange,
  onRegenerate,
  onGrow,
  onDownload,
}: Props) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={onRegenerate} className="min-h-11 flex-1">
          <Shuffle />
          Regenerate
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={onGrow}
          className="min-h-11"
        >
          <RotateCcw />
          Grow
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="icon"
          onClick={onDownload}
          aria-label="Download image"
          className="min-h-11 min-w-11"
        >
          <Download />
        </Button>
      </div>

      <Field label="Branching angle" value={`${Math.round(params.angle)}°`}>
        <Slider
          min={14}
          max={44}
          step={1}
          value={params.angle}
          onValueChange={(angle) => onChange({ angle })}
          aria-label="Branching angle"
        />
      </Field>

      <Field label="Depth" value={String(params.depth)}>
        <Slider
          min={6}
          max={12}
          step={1}
          value={params.depth}
          onValueChange={(depth) => onChange({ depth })}
          aria-label="Recursion depth"
        />
      </Field>

      <Field label="Length" value={`${Math.round(params.length * 100)}%`}>
        <Slider
          min={0.7}
          max={1.4}
          step={0.01}
          value={params.length}
          onValueChange={(length) => onChange({ length })}
          aria-label="Branch length"
        />
      </Field>

      <Field label="Wind" value={`${Math.round(params.wind * 100)}%`}>
        <Slider
          min={0}
          max={1}
          step={0.01}
          value={params.wind}
          onValueChange={(wind) => onChange({ wind })}
          aria-label="Wind strength"
        />
      </Field>

      <div className="flex flex-col gap-2">
        <Label>Palette</Label>
        <div className="grid grid-cols-3 gap-2">
          {PALETTE_LIST.map((p) => (
            <PaletteChip
              key={p.id}
              id={p.id}
              name={p.name}
              swatches={[p.skyBottom, p.barkLight, p.leafB, p.blossomA]}
              active={params.palette === p.id}
              onSelect={() => onChange({ palette: p.id })}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label>Canopy</Label>
        <div className="grid grid-cols-2 gap-2">
          {OVERLAYS.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => onChange({ overlay: o.id })}
              className={cn(
                "min-h-11 rounded-md border px-3 text-sm font-medium transition-colors duration-150",
                params.overlay === o.id
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-border bg-surface text-fg hover:bg-surface-2",
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-subtle">
        Seed {params.seed}
        <span className="mx-1.5 text-border">·</span>
        Tap the grove to send a breeze
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <Label>{label}</Label>
        <span className="font-sans text-xs tabular-nums text-fg">{value}</span>
      </div>
      {children}
    </div>
  );
}

function PaletteChip({
  id,
  name,
  swatches,
  active,
  onSelect,
}: {
  id: PaletteId;
  name: string;
  swatches: readonly (readonly [number, number, number])[];
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-label={name}
      className={cn(
        "flex min-h-11 flex-col items-stretch gap-1.5 rounded-md border px-2 py-2 text-left transition-colors duration-150",
        active
          ? "border-accent bg-surface-2"
          : "border-border bg-surface hover:bg-surface-2",
      )}
    >
      <span className="flex h-3 overflow-hidden rounded-sm">
        {swatches.map((s, i) => (
          <span
            key={`${id}-${i}`}
            className="h-full flex-1"
            style={{ backgroundColor: `rgb(${s[0]} ${s[1]} ${s[2]})` }}
          />
        ))}
      </span>
      <span className="text-xs font-medium text-fg">{name}</span>
    </button>
  );
}
