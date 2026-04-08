"use client";

import Image from "next/image";
import { useState } from "react";

type ProductGalleryProps = {
  images: Array<{ url: string; altText: string }>;
  fallbackAlt: string;
};

export function ProductGallery({ images, fallbackAlt }: ProductGalleryProps) {
  const safeImages =
    images.length > 0
      ? images
      : [
          {
            url: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop",
            altText: fallbackAlt,
          },
        ];
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
        <Image
          src={safeImages[activeIndex].url}
          alt={safeImages[activeIndex].altText}
          width={1200}
          height={1500}
          className="aspect-[4/5] w-full object-cover"
        />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {safeImages.map((image, index) => (
          <button
            key={`${image.url}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`overflow-hidden rounded-md border ${
              index === activeIndex ? "border-[var(--accent)]" : "border-[var(--border)]"
            }`}
          >
            <Image src={image.url} alt={image.altText} width={280} height={280} className="aspect-square w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
