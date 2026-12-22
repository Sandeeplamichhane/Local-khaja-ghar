"use client";

import { Camera } from "lucide-react";
import { useEffect, useState } from "react";

export interface PreparedPhoto {
  large: Blob;
  small: Blob;
  preview: string;
}

/** Shrinks a phone photo so it uploads fast. This also removes its location data. */
async function prepare(file: File): Promise<PreparedPhoto> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const shrink = (longest: number, quality: number) => {
      const scale = Math.min(1, longest / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.naturalWidth * scale);
      canvas.height = Math.round(image.naturalHeight * scale);
      const context = canvas.getContext("2d")!;
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      return new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject()), "image/jpeg", quality),
      );
    };
    const [large, small] = await Promise.all([shrink(1600, 0.82), shrink(640, 0.78)]);
    return { large, small, preview: URL.createObjectURL(small) };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function appendPhoto(form: FormData, photo: PreparedPhoto | null) {
  if (!photo) return;
  form.set("large", photo.large, "large.jpg");
  form.set("small", photo.small, "small.jpg");
}

interface PhotoFieldProps {
  label: string;
  photo: PreparedPhoto | null;
  onChange: (photo: PreparedPhoto) => void;
}

export function PhotoField({ label, photo, onChange }: PhotoFieldProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const preview = photo?.preview;

  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview);
  }, [preview]);

  return (
    <div>
      <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-forest/45 bg-white px-4 font-bold text-forest focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-amber hover:bg-cream">
        <Camera size={18} aria-hidden />
        {busy ? "Preparing photo" : label}
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          disabled={busy}
          onChange={async (event) => {
            const input = event.currentTarget;
            const file = input.files?.[0];
            if (!file) return;
            setBusy(true);
            setError("");
            try {
              onChange(await prepare(file));
            } catch {
              setError("This photo could not be opened. Try a JPG photo.");
            }
            input.value = "";
            setBusy(false);
          }}
        />
      </label>
      {error && (
        <p role="alert" className="mt-1.5 text-sm font-bold text-[#a3230f]">
          {error}
        </p>
      )}
    </div>
  );
}
