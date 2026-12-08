import { useState } from 'react';
import { CalendarCheck, Maximize2, X } from 'lucide-react';
import { STUDIO_GALLERY } from '../data/fittrackData.ts';
import type { GalleryPhoto, PageRoute } from '../types/fittrack.ts';
import { SafeImage } from '../components/SafeImage.tsx';

interface GalleryPageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
}

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Strength Zone',
  'Cardio & Conditioning',
  'Functional Studio',
  'Equipment',
];

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | GalleryPhoto['category']
  >('All');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const photos =
    selectedCategory === 'All'
      ? STUDIO_GALLERY
      : STUDIO_GALLERY.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#0D0D0D] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
              Studio Tour
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              FitTrack Equipment &amp; Training Zones
            </h1>
            <p className="mt-3 text-base text-[#BDBDBD]">
              Inspect our Olympic racks, free weights, cardio bays, and personal training
              zones before booking your free 7-day visit.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/book-trial')}
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full bg-[#FF8500] px-5 py-2.5 text-sm font-bold text-[#0D0D0D] hover:bg-[#FFAA00] sm:self-auto cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Tour &amp; Free Trial</span>
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery photos">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#FF8500] text-[#0D0D0D]'
                  : 'border border-[#303030] bg-[#171717] text-[#F5F5F5] hover:border-[#FF8500]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <article
              key={photo.id}
              className="group overflow-hidden rounded-2xl border border-[#303030] bg-[#171717]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0D0D]">
                <SafeImage
                  src={photo.image}
                  alt={photo.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <button
                  type="button"
                  aria-label={`Enlarge ${photo.title}`}
                  onClick={() => setLightboxPhoto(photo)}
                  className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#303030] bg-[#0D0D0D]/85 text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500] cursor-pointer"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold text-[#FFAA00]">{photo.category}</p>
                <h2 className="mt-1 text-lg font-bold text-[#F5F5F5]">{photo.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#BDBDBD]">
                  {photo.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#303030] bg-[#171717]">
            <div className="flex items-center justify-between border-b border-[#303030] px-5 py-3.5">
              <div>
                <p className="text-xs font-semibold text-[#FFAA00]">{lightboxPhoto.category}</p>
                <h3 className="text-base font-bold text-[#F5F5F5]">{lightboxPhoto.title}</h3>
              </div>
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setLightboxPhoto(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#303030] bg-[#0D0D0D] text-[#F5F5F5] hover:border-[#FF8500] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#0D0D0D]">
              <SafeImage
                src={lightboxPhoto.image}
                alt={lightboxPhoto.imageAlt}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="px-5 py-4 text-sm text-[#BDBDBD]">{lightboxPhoto.caption}</div>
          </div>
        </div>
      )}
    </div>
  );
}
