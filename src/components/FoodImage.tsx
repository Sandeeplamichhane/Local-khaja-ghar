"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import type { Photo } from "@/types/menu";
import { cn } from "@/lib/utils";
import { Tapari } from "./Tapari";

interface FoodImageProps {
  photo?: Photo;
  sizes: string;
  /** Sets the shape of the frame. */
  className?: string;
  imageClassName?: string;
  preload?: boolean;
}

/** A photo that shimmers while loading and falls back to the leaf plate. */
export function FoodImage({ photo, sizes, className, imageClassName, preload }: FoodImageProps) {
  const [state, setState] = useState<"loading" | "loaded" | "failed">(
    photo ? "loading" : "failed",
  );
  // The photo may finish or fail before React takes over the page.
  const check = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) setState(img.naturalWidth > 0 ? "loaded" : "failed");
  }, []);

  return (
    <div data-state={state} className={cn("photo relative overflow-hidden", className)}>
      {photo && state !== "failed" ? (
        <Image
          ref={check}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          preload={preload}
          onLoad={() => setState("loaded")}
          onError={() => setState("failed")}
          className={cn("object-cover", imageClassName)}
          style={{ objectPosition: photo.position }}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-forest text-amber/60">
          <Tapari className="h-4/5" />
        </div>
      )}
    </div>
  );
}
