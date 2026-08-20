import type { CSSProperties, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "onChange"
> & {
  value: number;
  onValueChange: (value: number) => void;
};

export function Slider({
  className,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  ...props
}: Props) {
  const minN = Number(min);
  const maxN = Number(max);
  const pct = maxN === minN ? 0 : ((value - minN) / (maxN - minN)) * 100;
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onValueChange(Number(e.target.value))}
      className={cn("tree-slider", className)}
      style={{ "--pct": `${pct}%` } as CSSProperties}
      {...props}
    />
  );
}
