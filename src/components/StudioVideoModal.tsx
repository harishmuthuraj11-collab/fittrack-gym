import { useEffect, useState } from 'react';
import { CalendarCheck, ChevronRight, Pause, Play, X } from 'lucide-react';
import { BRAND_ASSETS, STUDIO_GALLERY } from '../data/fittrackData.ts';
import { SafeImage } from './SafeImage.tsx';

interface StudioVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookTrial: () => void;
}

const PREVIEW_SCENES = [
  {
    title: '1-on-1 Personal Training Floor',
    caption: 'Form-focused coaching tailored to your strength and confidence goals.',
    image: BRAND_ASSETS.heroBackground,
  },
  {
    title: 'FitTrack Main Studio Floor',
    caption: 'Plate-loaded equipment, dedicated lifting lanes, and focused lighting.',
    image: STUDIO_GALLERY[0].image,
  },
  {
    title: 'High-Energy HIIT & Conditioning',
    caption: 'Scalable interval conditioning built around morning & evening schedules.',
    image: STUDIO_GALLERY[3].image,
  },
  {
    title: 'Mobility & Recovery Studio',
    caption: 'Guided yoga and flexibility flows to restore posture and joint longevity.',
    image: STUDIO_GALLERY[6].image,
  },
];

export function StudioVideoModal({
  isOpen,
  onClose,
  onBookTrial,
}: StudioVideoModalProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !playing) return;
    const timer = setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % PREVIEW_SCENES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isOpen, playing]);

  if (!isOpen) return null;

  const scene = PREVIEW_SCENES[sceneIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="FitTrack Studio Walkthrough Preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[#333333] bg-[#181818] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#333333] px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              Studio Highlights Reel
            </p>
            <h2 className="text-lg font-bold text-white">
              Inside FitTrack – Avinashi Road Studio, Coimbatore
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close studio video preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#333333] bg-[#101010] text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-[#101010]">
          <SafeImage
            src={scene.image}
            alt={scene.title}
            className="h-full w-full object-cover transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A00]">
                Scene {sceneIndex + 1} of {PREVIEW_SCENES.length}
              </p>
              <h3 className="text-xl font-bold text-white">{scene.title}</h3>
              <p className="mt-1 text-sm text-[#BDBDBD]">{scene.caption}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((prev) => !prev)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#333333] bg-[#101010]/90 px-3 py-2 text-xs font-semibold text-white hover:border-[#FF5722] cursor-pointer"
              >
                {playing ? (
                  <>
                    <Pause className="h-4 w-4 text-[#FF5722]" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 text-[#FF5722]" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setSceneIndex((prev) => (prev + 1) % PREVIEW_SCENES.length)}
                className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-[#333333] bg-[#101010]/90 px-3 py-2 text-xs font-semibold text-white hover:border-[#FF5722] cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#333333] bg-[#101010] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-1.5">
            {PREVIEW_SCENES.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                aria-label={`View scene ${idx + 1}: ${item.title}`}
                onClick={() => setSceneIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === sceneIndex ? 'w-8 bg-[#FF5722]' : 'w-3 bg-[#333333] hover:bg-[#BDBDBD]'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookTrial();
            }}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-5 py-2.5 text-sm font-bold text-white hover:brightness-110 cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Free Trial</span>
          </button>
        </div>
      </div>
    </div>
  );
}
