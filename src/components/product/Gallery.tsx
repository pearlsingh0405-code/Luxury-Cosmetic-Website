"use client";

import { useState } from "react";
import { Art } from "@/components/ui/Art";
import { ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductAsset } from "@/lib/types";
import type { ArtKind } from "@/components/ui/Art";

const TYPE_TO_KIND: Record<ProductAsset["type"], ArtKind> = {
  packshot: "bottle-dropper",
  texture: "texture",
  on_skin: "lifestyle",
  lifestyle: "lifestyle",
  spin: "abstract",
  ingredient_closeup: "ingredient",
};

export function Gallery({ media, vesselKind }: { media: ProductAsset[]; vesselKind: ArtKind }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const active = media[index];

  function go(delta: number) {
    setIndex((i) => (i + delta + media.length) % media.length);
  }

  return (
    <div className="flex flex-col-reverse gap-4 lg:flex-row">
      <div className="flex gap-2.5 overflow-x-auto lg:flex-col lg:overflow-visible" role="tablist" aria-label="Product images">
        {media.map((m, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === index}
            aria-label={`Show image ${i + 1}: ${m.alt}`}
            onClick={() => setIndex(i)}
            className={cn("w-16 shrink-0 overflow-hidden rounded-md border-2 lg:w-20", i === index ? "border-ink" : "border-transparent")}
          >
            <Art kind={m.type === "packshot" ? vesselKind : TYPE_TO_KIND[m.type]} tone={(m.tone as never) ?? "moss"} aspect="aspect-square" grain={false} />
          </button>
        ))}
      </div>

      <div className="relative flex-1">
        <button
          onClick={() => setZoomed((z) => !z)}
          aria-label={zoomed ? "Zoom out" : "Zoom in on product image"}
          className="group relative block w-full overflow-hidden rounded-md bg-neutral-100"
        >
          <Art
            kind={active.type === "packshot" ? vesselKind : TYPE_TO_KIND[active.type]}
            tone={(active.tone as never) ?? "moss"}
            aspect="aspect-square"
            className={cn("transition-transform duration-[var(--duration-slow)]", zoomed && "scale-[1.6]")}
          />
          <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow-token-sm transition-opacity group-hover:opacity-100">
            <ZoomIn className="h-4 w-4" aria-hidden />
          </span>
        </button>
        <button onClick={() => go(-1)} aria-label="Previous image" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-token-sm lg:hidden">
          <ChevronLeft className="h-4 w-4" aria-hidden />
        </button>
        <button onClick={() => go(1)} aria-label="Next image" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-token-sm lg:hidden">
          <ChevronRight className="h-4 w-4" aria-hidden />
        </button>
        <div className="mt-2 flex justify-center gap-1.5 lg:hidden" aria-hidden>
          {media.map((_, i) => (
            <span key={i} className={cn("h-1.5 w-1.5 rounded-full", i === index ? "bg-ink" : "bg-neutral-300")} />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {active.alt}
        </p>
      </div>
    </div>
  );
}
