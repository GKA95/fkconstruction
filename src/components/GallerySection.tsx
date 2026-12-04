import React, { useEffect, useState } from 'react';
import { Expand, X, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { GALLERY_ITEMS, SiteImage } from '../config/images';
import { SafeImage } from './SafeImage';

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Structural & Site', 'Finishes'] as const;
type GalleryCategory = (typeof CATEGORIES)[number];

interface GallerySectionProps {
  limit?: number;
}

export function GallerySection({ limit }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<SiteImage | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const displayedItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = displayedItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(displayedItems[(idx + 1) % displayedItems.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = displayedItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(
            displayedItems[(idx - 1 + displayedItems.length) % displayedItems.length]
          );
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxItem, displayedItems]);

  const currentIndex = lightboxItem
    ? displayedItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  return (
    <div className="space-y-8">
      {/* Category Filters + Illustrative Note */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="flex flex-wrap items-center gap-1.5 bg-white border border-slate-200 p-1.5"
        >
          {CATEGORIES.map((category) => {
            const isSelected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#101D2C] text-white'
                    : 'text-[#64748B] hover:text-[#101D2C] hover:bg-[#F8F7F3]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-start gap-2 text-xs text-[#64748B] max-w-md">
          <Info className="w-4 h-4 text-[#D4A437] shrink-0 mt-0.5" />
          <span>
            Illustrative Ghanaian architecture and site scenes prepared as placeholders until genuine
            F.K Construction Ltd photographs are added.
          </span>
        </div>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedItems.map((item) => (
          <figure
            key={item.id}
            className="group bg-white border border-slate-200 overflow-hidden flex flex-col"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(item)}
              aria-label={`View full-screen image: ${item.title}`}
              className="relative aspect-[4/3] w-full overflow-hidden bg-[#101D2C] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4A437]"
            >
              <SafeImage
                src={item.src}
                alt={item.alt}
                fallbackTitle={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute top-3 right-3 w-9 h-9 bg-[#101D2C]/80 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity"
              >
                <Expand className="w-4 h-4" />
              </span>
            </button>

            <figcaption className="p-5 space-y-1.5 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs font-medium text-[#64748B] flex items-center gap-2">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Illustrative Scene</span>
                </div>
                <h3 className="font-display text-base font-semibold text-[#101D2C] mt-1">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-[#64748B] leading-relaxed">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#101D2C]/95 flex flex-col justify-between p-4 sm:p-6"
        >
          <div className="flex items-center justify-between text-white">
            <div className="text-xs sm:text-sm text-slate-300">
              <span>{lightboxItem.category}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Illustrative Ghanaian Photography</span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close full-screen image viewer"
              className="w-11 h-11 flex items-center justify-center border border-white/25 text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center my-4 relative max-h-[75vh]">
            {displayedItems.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxItem(
                    displayedItems[
                      (currentIndex - 1 + displayedItems.length) % displayedItems.length
                    ]
                  )
                }
                aria-label="Previous image"
                className="hidden sm:flex w-11 h-11 items-center justify-center bg-[#101D2C]/80 border border-white/25 text-white hover:bg-white/15 mr-4 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <div className="max-w-5xl max-h-full flex items-center justify-center overflow-hidden">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            {displayedItems.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxItem(displayedItems[(currentIndex + 1) % displayedItems.length])
                }
                aria-label="Next image"
                className="hidden sm:flex w-11 h-11 items-center justify-center bg-[#101D2C]/80 border border-white/25 text-white hover:bg-white/15 ml-4 shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="text-center text-white space-y-1 max-w-2xl mx-auto">
            <p className="font-display text-base sm:text-lg font-semibold">{lightboxItem.title}</p>
            <p className="text-xs sm:text-sm text-slate-300">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
