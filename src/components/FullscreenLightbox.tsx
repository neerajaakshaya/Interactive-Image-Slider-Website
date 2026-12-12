import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ArchivePlate } from '../data/plates';
import { ResilientImage } from './ResilientImage';

interface FullscreenLightboxProps {
  isOpen: boolean;
  plates: ArchivePlate[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function FullscreenLightbox({
  isOpen,
  plates,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: FullscreenLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const activePlate = plates[currentIndex];
  const totalSlides = plates.length;
  const formattedCurrent = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.screenX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0]?.screenX ?? touchStartX.current;
    const diff = touchStartX.current - touchEndX;
    touchStartX.current = null;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        onNext();
      } else {
        onPrev();
      }
    }
  };

  return (
    <div
      id="fullscreen-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fullscreen-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 bg-dark-background/95 text-dark-on-background flex flex-col justify-between p-4 md:p-8"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] text-dark-on-surface-variant tabular-nums">
            {formattedCurrent} / {formattedTotal}
          </span>
          <span className="font-label text-[12px] leading-[16px] uppercase tracking-widest text-dark-on-surface-variant">
            {activePlate.plateLabel}
          </span>
        </div>

        <button
          ref={closeButtonRef}
          id="close-fullscreen-btn"
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen view"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary hover:scale-105 active:scale-95 transition-[background-color,color,border-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Stage */}
      <div
        id="fullscreen-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
        className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
      >
        <button
          id="fullscreen-prev-btn"
          type="button"
          onClick={onPrev}
          aria-label="Previous image in fullscreen"
          className="absolute left-0 md:left-4 z-10 inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-dark-surface-container-high/90 text-dark-on-surface border border-dark-outline-variant hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary hover:scale-105 active:scale-95 transition-[background-color,color,border-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="relative flex items-center justify-center max-h-[75vh] max-w-full">
          <ResilientImage
            src={activePlate.imageSrc}
            alt={activePlate.alt}
            fallbackTitle={activePlate.title}
            className="max-h-[75vh] max-w-full w-auto object-contain rounded-[4px] border border-dark-outline-variant"
          />
        </div>

        <button
          id="fullscreen-next-btn"
          type="button"
          onClick={onNext}
          aria-label="Next image in fullscreen"
          className="absolute right-0 md:right-4 z-10 inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-dark-surface-container-high/90 text-dark-on-surface border border-dark-outline-variant hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary hover:scale-105 active:scale-95 transition-[background-color,color,border-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Caption & Field Notes */}
      <div className="max-w-2xl mx-auto text-center flex flex-col gap-1">
        <h2
          id="fullscreen-title"
          className="font-display text-[24px] leading-[30px] tracking-[-0.25px] font-medium text-dark-on-surface text-balance"
        >
          {activePlate.title}
        </h2>
        <p className="font-body text-[15px] leading-[24px] text-dark-on-surface-variant text-pretty">
          {activePlate.description}
        </p>
        <p className="font-mono text-[12px] leading-[16px] text-dark-on-surface-variant/80 pt-1">
          {activePlate.coordinates} · {activePlate.solarElevation} · {activePlate.filmStock}
        </p>
      </div>
    </div>
  );
}
