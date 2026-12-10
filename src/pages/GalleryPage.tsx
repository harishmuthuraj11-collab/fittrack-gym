import { useState } from 'react';
import { motion } from 'motion/react';
import { CalendarCheck, Maximize2, X } from 'lucide-react';
import { STUDIO_GALLERY } from '@/data/fittrackData.ts';
import type { GalleryPhoto, PageRoute } from '@/types/fittrack.ts';
import { SafeImage } from '@/components/SafeImage.tsx';

interface GalleryPageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
  onOpenBookModal: () => void;
}

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Strength Zone',
  'Coaching Floor',
  'Conditioning & Mobility',
  'App & Nutrition',
];

export function GalleryPage({ onOpenBookModal }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | GalleryPhoto['category']
  >('All');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const photos =
    selectedCategory === 'All'
      ? STUDIO_GALLERY
      : STUDIO_GALLERY.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#101010] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              Studio Gallery
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              FitTrack Equipment &amp; Training Zones
            </h1>
            <p className="mt-3 text-base text-[#BDBDBD]">
              Explore our training floor, coaching sessions, conditioning zones, and FitTrack
              app workout tracking before booking your free trial.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBookModal}
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-5 py-2.5 text-sm font-bold text-white hover:brightness-110 sm:self-auto cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Free Trial</span>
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
                  ? 'bg-[#FF5722] text-white'
                  : 'border border-[#333333] bg-[#181818] text-white hover:border-[#FF5722]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <motion.article
              key={photo.id}
              layout
              whileHover={{ y: -3 }}
              transition={{ duration: 0.18 }}
              className="group overflow-hidden rounded-2xl border border-[#333333] bg-[#202020] hover:border-[#FF5722]/70"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101010]">
                <SafeImage
                  src={photo.image}
                  alt={photo.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <button
                  type="button"
                  aria-label={`Enlarge ${photo.title}`}
                  onClick={() => setLightboxPhoto(photo)}
                  className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#333333] bg-[#101010]/85 text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold text-[#FF8A00]">{photo.category}</p>
                <h2 className="mt-1 text-lg font-bold text-white">{photo.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#BDBDBD]">
                  {photo.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxPhoto(null);
          }}
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#333333] bg-[#181818]">
            <div className="flex items-center justify-between border-b border-[#333333] px-5 py-3.5">
              <div>
                <p className="text-xs font-semibold text-[#FF8A00]">{lightboxPhoto.category}</p>
                <h3 className="text-base font-bold text-white">{lightboxPhoto.title}</h3>
              </div>
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setLightboxPhoto(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#333333] bg-[#101010] text-white hover:border-[#FF5722] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#101010]">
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
