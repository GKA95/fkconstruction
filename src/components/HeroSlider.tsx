import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Phone, ArrowRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { COMPANY_CONFIG } from '../config/company';
import { SITE_IMAGES } from '../config/images';
import { HERO_SLIDES } from '../data/content';
import { AppLink } from '../context/RouterContext';
import { SafeImage } from './SafeImage';

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex((index + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion, totalSlides]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured Ghanaian Construction Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] bg-[#101D2C] overflow-hidden flex items-center"
    >
      {HERO_SLIDES.map((slide, idx) => {
        const image = SITE_IMAGES[slide.imageKey];
        const isCurrent = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isCurrent}
            className={`absolute inset-0 transition-opacity duration-700 ${
              isCurrent ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <SafeImage
              src={image.src}
              alt={image.alt}
              priority={idx === 0}
              fallbackTitle={COMPANY_CONFIG.name}
              className={`w-full h-full object-cover ${
                !shouldReduceMotion && isCurrent ? 'scale-[1.03] transition-transform duration-[6500ms] ease-out' : ''
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#101D2C]/90 via-[#101D2C]/70 to-[#101D2C]/35" />
          </div>
        );
      })}

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#D4A437] tracking-wide">
            <span>{COMPANY_CONFIG.name}</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="text-slate-200">{COMPANY_CONFIG.location}</span>
          </div>

          <h1
            className="font-display font-bold text-white tracking-tight leading-[1.12]"
            style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.75rem)' }}
          >
            {activeSlide.headline}
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {activeSlide.subheadline}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <AppLink
              to="/quote"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>

            <AppLink
              to="/services"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#101D2C]/70 border border-white/35 hover:bg-white hover:text-[#101D2C] transition-colors whitespace-nowrap shrink-0"
            >
              Explore Our Services
            </AppLink>

            <a
              href={COMPANY_CONFIG.telephoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-[#D4A437]/70 bg-[#101D2C]/60 hover:bg-[#D4A437] hover:text-[#101D2C] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>

          <div className="pt-6 flex items-center justify-between max-w-md border-t border-white/15">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose hero slide">
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1}: ${slide.headline}`}
                    onClick={() => goToSlide(idx)}
                    className={`h-1.5 transition-all cursor-pointer ${
                      isSelected ? 'w-10 bg-[#D4A437]' : 'w-5 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-300 tabular-nums mr-2">
                0{activeIndex + 1} / 0{totalSlides}
              </span>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="w-10 h-10 flex items-center justify-center border border-white/25 text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="w-10 h-10 flex items-center justify-center border border-white/25 text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:block absolute bottom-4 right-6 z-10 text-[11px] text-slate-300/90 bg-[#101D2C]/75 px-3 py-1.5 border border-white/10">
        Illustrative Ghanaian construction photography · Ready for company photos
      </div>
    </section>
  );
}
