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
    title: 'Olympic Strength & Racks',
    caption: 'Dedicated squat racks, calibrated plates, and clean free-weight stations.',
    image: STUDIO_GALLERY[0].image,
  },
  {
    title: 'High-Energy HIIT & Conditioning',
    caption: 'Scalable group conditioning sessions built around busy Coimbatore schedules.',
    image: STUDIO_GALLERY[4].image,
  },
  {
    title: 'Mobility & Recovery Studio',
    caption: 'Guided yoga and flexibility flows to restore posture and joint longevity.',
    image: STUDIO_GALLERY[7].image,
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
    >
      <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-border-dark bg-charcoal shadow-2xl">
        <div className="flex items-center justify-between border-b border-border-dark px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ember">
              Studio Highlights Reel
            </p>
            <h2 className="text-lg font-bold text-[#F5F5F5]">
              Inside FitTrack – Peelamedu Flagship &amp; Studios
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close studio video preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-dark bg-obsidian text-[#F5F5F5] hover:border-ember hover:text-ember cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-obsidian">
          <SafeImage
            src={scene.image}
            alt={scene.title}
            className="h-full w-full object-cover transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-glow">
                Scene {sceneIndex + 1} of {PREVIEW_SCENES.length}
              </p>
              <h3 className="text-xl font-bold text-[#F5F5F5]">{scene.title}</h3>
              <p className="mt-1 text-sm text-[#BDBDBD]">{scene.caption}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((prev) => !prev)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border-dark bg-obsidian/90 px-3 py-2 text-xs font-semibold text-[#F5F5F5] hover:border-ember cursor-pointer"
              >
                {playing ? (
                  <>
                    <Pause className="h-4 w-4 text-ember" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 text-ember" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setSceneIndex((prev) => (prev + 1) % PREVIEW_SCENES.length)}
                className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-border-dark bg-obsidian/90 px-3 py-2 text-xs font-semibold text-[#F5F5F5] hover:border-ember cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border-dark bg-obsidian px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-1.5">
            {PREVIEW_SCENES.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                aria-label={`View scene ${idx + 1}: ${item.title}`}
                onClick={() => setSceneIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === sceneIndex ? 'w-8 bg-ember' : 'w-3 bg-border-dark hover:bg-[#BDBDBD]'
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
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-amber-glow cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Your Free 7-Day Trial</span>
          </button>
        </div>
      </div>
    </div>
  );
}
