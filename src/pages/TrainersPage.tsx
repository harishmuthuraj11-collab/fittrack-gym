import { useEffect, useState } from 'react';
import { Award, CalendarCheck, Clock, Info, MapPin, X } from 'lucide-react';
import { GYM_LOCATIONS, TRAINER_PROFILES } from '@/data/fittrackData.ts';
import type { PageRoute, TrainerProfile } from '@/types/fittrack.ts';
import { SafeImage } from '@/components/SafeImage.tsx';

interface TrainersPageProps {
  initialTrainerId?: string | null;
  onNavigate: (path: PageRoute, query?: string) => void;
  onOpenBookModal: (program?: string, trainerName?: string) => void;
}

export function TrainersPage({
  initialTrainerId,
  onOpenBookModal,
}: TrainersPageProps) {
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerProfile | null>(null);

  useEffect(() => {
    if (initialTrainerId) {
      const found = TRAINER_PROFILES.find((t) => t.id === initialTrainerId);
      if (found) setSelectedTrainer(found);
    }
  }, [initialTrainerId]);

  const getBranchName = (branchId: string) =>
    GYM_LOCATIONS.find((b) => b.id === branchId)?.name ?? 'FitTrack Coimbatore Studio';

  return (
    <div className="bg-[#101010] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
            FitTrack Coaching &amp; Studio Team
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Meet Our Studio Owner, Trainers &amp; Staff
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
            Real photographs of our FitTrack team across studio leadership, strength training,
            group coaching, and front-desk onboarding.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#333333] bg-[#181818] p-4 text-xs leading-relaxed text-[#BDBDBD]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A00]" aria-hidden="true" />
          <span>
            <strong className="text-white">Studio Team Directory:</strong> Meet HARISH (Gym
            Owner), SURYA (Gym Trainer), SRIRAM (Gym Coach), and SENTHIL (Gym Receptionist).
            Official certification and tenure details remain editable until supplied.
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {TRAINER_PROFILES.map((trainer) => (
            <article
              key={trainer.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#333333] bg-[#202020] sm:flex-row transition-colors hover:border-[#FF5722]/80"
            >
              <div className="aspect-[3/4] w-full shrink-0 bg-[#101010] sm:w-56">
                <SafeImage
                  src={trainer.image}
                  alt={trainer.imageAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="inline-flex rounded-full bg-[#FF5722]/15 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#FF8A00]">
                    {trainer.designation}
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-white">{trainer.name}</h2>
                  <p className="mt-1 text-xs font-medium text-[#BDBDBD]">
                    {trainer.specialties.join(' · ')}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#BDBDBD]">
                    {trainer.shortBio}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-[#333333] pt-3 text-xs text-[#BDBDBD]">
                    <div className="flex items-start gap-2">
                      <Award
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5722]"
                        aria-hidden="true"
                      />
                      <span>{trainer.certificationsNote}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5722]"
                        aria-hidden="true"
                      />
                      <span>{trainer.experienceNote}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBookModal('Personal Training', `${trainer.name} (${trainer.designation})`)
                    }
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-4 py-2 text-xs font-bold text-white hover:brightness-110 cursor-pointer"
                  >
                    <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Book a Session</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTrainer(trainer)}
                    className="inline-flex min-h-[42px] items-center rounded-full border border-[#333333] bg-[#101010] px-4 py-2 text-xs font-semibold text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Individual Profile Detail Modal */}
      {selectedTrainer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Staff profile: ${selectedTrainer.designation}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedTrainer(null);
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#333333] bg-[#181818]">
            <div className="flex items-center justify-between border-b border-[#333333] px-6 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A00]">
                  {selectedTrainer.designation}
                </p>
                <h3 className="text-xl font-bold text-white">{selectedTrainer.name}</h3>
              </div>
              <button
                type="button"
                aria-label="Close staff profile"
                onClick={() => setSelectedTrainer(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#333333] bg-[#101010] text-white hover:border-[#FF5722] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <SafeImage
                  src={selectedTrainer.image}
                  alt={selectedTrainer.imageAlt}
                  className="aspect-[3/4] w-full rounded-xl object-cover object-top"
                />
              </div>
              <div className="space-y-4 sm:col-span-7">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FF5722]">
                    Specialities
                  </h4>
                  <p className="mt-1 text-sm text-white">
                    {selectedTrainer.specialties.join(' · ')}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FF5722]">
                    Introduction
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#BDBDBD]">
                    {selectedTrainer.fullBio}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FF5722]">
                    Certifications &amp; Experience
                  </h4>
                  <p className="mt-1 text-xs text-[#BDBDBD]">
                    {selectedTrainer.certificationsNote}
                  </p>
                  <p className="mt-1 text-xs text-[#BDBDBD]">
                    {selectedTrainer.experienceNote}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FF5722]">
                    Studio Location
                  </h4>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-white">
                    <MapPin className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
                    <span>{getBranchName(selectedTrainer.branchId)}</span>
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const target = `${selectedTrainer.name} (${selectedTrainer.designation})`;
                      setSelectedTrainer(null);
                      onOpenBookModal('Personal Training', target);
                    }}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-5 py-2.5 text-sm font-bold text-white hover:brightness-110 cursor-pointer"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Book a Session</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
