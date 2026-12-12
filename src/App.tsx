/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ARCHIVE_PLATES } from './data/plates';
import { Navbar, type NavSection } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { GalleryIndex } from './components/GalleryIndex';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { FullscreenLightbox } from './components/FullscreenLightbox';
import { CatalogModal } from './components/CatalogModal';

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => !getPrefersReducedMotion());
  const [isHovered, setIsHovered] = useState(false);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>('home');

  const totalSlides = ARCHIVE_PLATES.length;

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentIndex(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  // Autoplay interval (pauses on hover, fullscreen, catalog modal, or user toggle)
  useEffect(() => {
    if (
      !isAutoPlaying ||
      isHovered ||
      isFullscreenOpen ||
      isCatalogOpen ||
      getPrefersReducedMotion()
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, isFullscreenOpen, isCatalogOpen, totalSlides]);

  // Keyboard navigation (ArrowLeft, ArrowRight, Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isCatalogOpen) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (e.key === 'Escape' && isFullscreenOpen) {
        setIsFullscreenOpen(false);
        return;
      }

      if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreenOpen, isCatalogOpen, goPrev, goNext]);

  // Sync active nav highlight on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const galleryEl = document.getElementById('gallery');
      const aboutEl = document.getElementById('about');
      const contactEl = document.getElementById('contact');

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('contact');
        return;
      }
      if (contactEl && scrollY >= contactEl.offsetTop - 220) {
        setActiveSection('contact');
      } else if (aboutEl && scrollY >= aboutEl.offsetTop - 160) {
        setActiveSection('about');
      } else if (galleryEl && scrollY >= galleryEl.offsetTop - 160) {
        setActiveSection('gallery');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectPlateFromGallery = (index: number) => {
    goToSlide(index);
    const reduced = getPrefersReducedMotion();
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

      <main id="home" className="flex-1">
        <HeroSlider
          plates={ARCHIVE_PLATES}
          currentIndex={currentIndex}
          isAutoPlaying={isAutoPlaying}
          onSelectSlide={goToSlide}
          onPrev={goPrev}
          onNext={goNext}
          onToggleAutoplay={() => setIsAutoPlaying((prev) => !prev)}
          onHoverChange={setIsHovered}
          onOpenFullscreen={() => setIsFullscreenOpen(true)}
        />

        <GalleryIndex
          plates={ARCHIVE_PLATES}
          currentIndex={currentIndex}
          onSelectPlate={handleSelectPlateFromGallery}
        />

        <AboutSection />
      </main>

      <Footer onOpenCatalog={() => setIsCatalogOpen(true)} />

      <FullscreenLightbox
        isOpen={isFullscreenOpen}
        plates={ARCHIVE_PLATES}
        currentIndex={currentIndex}
        onClose={() => setIsFullscreenOpen(false)}
        onPrev={goPrev}
        onNext={goNext}
      />

      <CatalogModal
        isOpen={isCatalogOpen}
        plates={ARCHIVE_PLATES}
        initialPlateId={ARCHIVE_PLATES[currentIndex].id}
        onClose={() => setIsCatalogOpen(false)}
      />
    </div>
  );
}
