import { ImagePlus } from "lucide-react";

type SlotAspect = "16/10" | "16/9" | "4/5" | "3/4" | "square";

const aspectClasses: Record<SlotAspect, string> = {
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-video",
  "4/5": "aspect-[4/5]",
  "3/4": "aspect-[3/4]",
  square: "aspect-square",
};

interface ImageSlotProps {
  label: string;
  hint?: string;
  aspect?: SlotAspect;
  className?: string;
}

export default function ImageSlot({
  label,
  hint,
  aspect = "16/10",
  className = "",
}: ImageSlotProps) {
  return (
    <div
      className={`w-full ${aspectClasses[aspect]} rounded-xl border border-dashed border-border-strong bg-bg-secondary flex flex-col items-center justify-center gap-3 p-6 text-center select-none ${className}`}
      role="img"
      aria-label={`Placeholder image slot: ${label}`}
    >
      <span className="w-10 h-10 rounded-lg border border-border-light bg-bg-primary text-text-muted flex items-center justify-center">
        <ImagePlus size={18} strokeWidth={1.5} />
      </span>
      <div className="space-y-1">
        <p className="text-sm font-medium text-text-secondary">{label}</p>
        {hint && (
          <p className="font-mono text-xs text-text-muted tabular-nums">
            {hint}
          </p>
        )}
      </div>
    </div>
  );
}
