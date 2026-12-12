import type { ArchivePlate } from '../data/plates';
import { ResilientImage } from './ResilientImage';

interface GalleryIndexProps {
  plates: ArchivePlate[];
  currentIndex: number;
  onSelectPlate: (index: number) => void;
}

export function GalleryIndex({
  plates,
  currentIndex,
  onSelectPlate,
}: GalleryIndexProps) {
  return (
    <section
      id="gallery"
      className="border-t border-light-outline-variant bg-light-surface-container-low py-8 lg:py-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-widest text-light-on-surface-variant">
              Selected Plates
            </span>
            <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.5px] font-medium text-light-on-surface text-balance">
              Gallery Index
            </h2>
          </div>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-md text-pretty">
            Select any plate below to bring it into focus in the primary slider.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-stretch">
          {plates.map((plate, idx) => {
            const isActive = idx === currentIndex;
            const isLast = idx === plates.length - 1;

            return (
              <button
                key={plate.id}
                type="button"
                onClick={() => onSelectPlate(idx)}
                aria-pressed={isActive}
                className={`gallery-card group text-left bg-light-surface-container-lowest border rounded-[4px] p-2 flex flex-col gap-2 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary h-full cursor-pointer ${
                  isActive
                    ? 'border-accent'
                    : 'border-light-outline-variant hover:border-light-primary'
                } ${isLast ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-[2px] bg-light-surface-container ${
                    isLast
                      ? 'aspect-[16/10] sm:aspect-[32/10] lg:aspect-[16/10]'
                      : 'aspect-[16/10]'
                  }`}
                >
                  <ResilientImage
                    src={plate.imageSrc}
                    alt={`${plate.title} thumbnail`}
                    fallbackTitle={plate.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-2 px-1 pb-1">
                  <span className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface">
                    {plate.title}
                  </span>
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] text-light-on-surface-variant tabular-nums">
                    {plate.number}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
