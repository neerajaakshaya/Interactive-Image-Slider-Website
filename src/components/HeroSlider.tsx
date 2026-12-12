import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';
import type { ArchivePlate } from '../data/plates';
import { ResilientImage } from './ResilientImage';

interface HeroSliderProps {
  plates: ArchivePlate[];
  currentIndex: number;
  isAutoPlaying: boolean;
  onSelectSlide: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleAutoplay: () => void;
  onHoverChange: (hovered: boolean) => void;
  onOpenFullscreen: () => void;
}

export function HeroSlider({
  plates,
  currentIndex,
  isAutoPlaying,
  onSelectSlide,
  onPrev,
  onNext,
  onToggleAutoplay,
  onHoverChange,
  onOpenFullscreen,
}: HeroSliderProps) {
  const touchStartX = useRef<number | null>(null);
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
    <section className="w-full pt-4 pb-8 md:pt-6 lg:pb-16">
      <div
        id="hero-carousel"
        aria-label="Featured desert and mineral photography"
        aria-roledescription="carousel"
        onMouseEnter={() => onHoverChange(true)}
        onMouseLeave={() => onHoverChange(false)}
        className="w-full"
      >
        {/* Full-Width Slider Frame */}
        <div className="relative w-full overflow-hidden bg-light-inverse-surface border-y border-light-outline-variant">
          {/* Sliding Track */}
          <div
            id="slider-track"
            aria-live="polite"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="slider-track flex w-full touch-pan-y transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {plates.map((plate, idx) => {
              const isActive = idx === currentIndex;
              const HeadingTag = idx === 0 ? 'h1' : 'h2';

              return (
                <article
                  key={plate.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${totalSlides}`}
                  aria-hidden={!isActive}
                  className="relative w-full shrink-0 min-h-[440px] sm:min-h-[520px] lg:min-h-[640px] flex items-end overflow-hidden"
                >
                  <ResilientImage
                    src={plate.imageSrc}
                    alt={plate.alt}
                    fallbackTitle={plate.title}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`slide-image absolute inset-0 w-full h-full object-cover transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'scale-100' : 'scale-105'
                    }`}
                  />

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                    aria-hidden="true"
                  />

                  <div
                    className={`slide-caption relative z-10 w-full max-w-[1360px] mx-auto px-4 md:px-6 lg:px-8 pb-8 md:pb-12 transition-[opacity,transform] duration-[400ms] delay-[120ms] ease-[cubic-bezier(0.2,0,0,1)] ${
                      isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                    }`}
                  >
                    <div className="max-w-2xl flex flex-col gap-2">
                      <span className="font-label text-[12px] leading-[16px] uppercase tracking-widest text-light-inverse-on-surface/90">
                        {plate.plateLabel}
                      </span>
                      <HeadingTag className="font-display text-[32px] leading-[38px] tracking-[-0.75px] md:text-[56px] md:leading-[62px] md:tracking-[-1.5px] font-medium text-light-on-primary text-balance">
                        {plate.title}
                      </HeadingTag>
                      <p className="font-body text-[18px] leading-[28px] font-normal text-light-inverse-on-surface max-w-prose text-pretty">
                        {plate.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Fullscreen Trigger */}
          <div className="absolute top-4 right-4 md:top-6 md:right-6 z-20">
            <button
              id="open-fullscreen-btn"
              type="button"
              onClick={onOpenFullscreen}
              aria-label="View image in fullscreen"
              className="inline-flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface border border-light-outline-variant hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary hover:scale-105 active:scale-95 transition-[background-color,color,border-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
            >
              <Maximize2 className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Previous & Next Navigation Arrows */}
          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 md:px-6 lg:px-8 pointer-events-none z-20">
            <button
              id="prev-slide-btn"
              type="button"
              onClick={onPrev}
              aria-label="Previous slide"
              className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface border border-light-outline-variant hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary hover:scale-105 active:scale-95 transition-[background-color,color,border-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              id="next-slide-btn"
              type="button"
              onClick={onNext}
              aria-label="Next slide"
              className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface border border-light-outline-variant hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary hover:scale-105 active:scale-95 transition-[background-color,color,border-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Pagination Dots & Controls Below the Slider */}
        <div className="max-w-[1360px] mx-auto px-4 md:px-6 lg:px-8 pt-4 flex items-center justify-between gap-4">
          <span
            id="slide-counter"
            className="font-label text-[12px] leading-[16px] tracking-[0.5px] text-light-on-surface-variant tabular-nums"
          >
            {formattedCurrent} / {formattedTotal}
          </span>

          <div
            id="pagination-dots"
            role="group"
            aria-label="Slide controls"
            className="flex items-center justify-center gap-2"
          >
            {plates.map((plate, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => onSelectSlide(idx)}
                  aria-label={`Slide ${idx + 1}: ${plate.title}`}
                  aria-current={isActive ? 'true' : 'false'}
                  className={`h-2 rounded-full transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                    isActive
                      ? 'w-6 bg-accent'
                      : 'w-2 bg-light-outline-variant hover:bg-light-on-surface-variant'
                  }`}
                />
              );
            })}
          </div>

          <button
            id="autoplay-toggle"
            type="button"
            aria-pressed={isAutoPlaying}
            onClick={onToggleAutoplay}
            className="inline-flex items-center gap-1.5 px-2 py-1 text-light-on-surface-variant hover:text-light-primary font-label text-[12px] leading-[16px] tracking-[0.5px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-[2px] cursor-pointer whitespace-nowrap shrink-0"
          >
            {isAutoPlaying ? (
              <Pause className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{isAutoPlaying ? 'Auto' : 'Paused'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
