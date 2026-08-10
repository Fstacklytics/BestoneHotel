'use client';

import { useEffect, useState } from 'react';
import type { CaptionedImageAsset } from '@bestone/types';

export function GalleryLightbox({ images }: { images: CaptionedImageAsset[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeImage = activeIndex === null ? null : images[activeIndex];

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (activeIndex === null) return;
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') setActiveIndex((activeIndex + 1) % images.length);
      if (event.key === 'ArrowLeft')
        setActiveIndex((activeIndex - 1 + images.length) % images.length);
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, images.length]);

  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="border border-border-subtle bg-surface-elevated text-left transition-transform duration-500 ease-luxury-shift hover:-translate-y-1"
          >
            <div className="h-72 bg-[linear-gradient(135deg,rgb(var(--color-surface-subtle)),rgba(205,127,50,0.24))]" />
            <span className="block p-4 text-sm leading-6 text-text-secondary">
              {image.caption ?? image.altText}
            </span>
          </button>
        ))}
      </div>

      {activeImage ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(25,18,12,0.92)] p-6 text-[#EFE0D5] motion-safe:animate-[luxury-lightbox-in_360ms_var(--ease-luxury-enter)_both]"
        >
          <div className="w-full max-w-5xl">
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#FFB779]">
                {(activeIndex ?? 0) + 1} / {images.length}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFB779]"
              >
                Close
              </button>
            </div>
            <div className="h-[62vh] border border-[#51443A] bg-[linear-gradient(135deg,#261E18,#51443A)]" />
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#D6C3B6]">
              {activeImage.caption ?? activeImage.altText}
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(((activeIndex ?? 0) - 1 + images.length) % images.length)
                }
                className="border border-[#51443A] px-4 py-3 text-xs uppercase tracking-[0.16em] text-[#FFB779]"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex(((activeIndex ?? 0) + 1) % images.length)}
                className="border border-[#51443A] px-4 py-3 text-xs uppercase tracking-[0.16em] text-[#FFB779]"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
