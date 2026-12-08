import { useEffect, useState } from 'react';
import { Award, CalendarCheck, Info, MapPin, X } from 'lucide-react';
import { GYM_LOCATIONS, TRAINER_PROFILES } from '../data/fittrackData.ts';
import type { PageRoute, TrainerProfile } from '../types/fittrack.ts';
import { SafeImage } from '../components/SafeImage.tsx';

interface TrainersPageProps {
  initialTrainerId?: string | null;
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function TrainersPage({ initialTrainerId, onNavigate }: TrainersPageProps) {
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerProfile | null>(null);

  useEffect(() => {
    if (initialTrainerId) {
      const found = TRAINER_PROFILES.find((t) => t.id === initialTrainerId);
      if (found) setSelectedTrainer(found);
    }
  }, [initialTrainerId]);

  const getBranchName = (branchId: string) =>
    GYM_LOCATIONS.find((b) => b.id === branchId)?.name ?? 'FitTrack Studio';

  const bookConsultation = (trainer: TrainerProfile) => {
    const branch = getBranchName(trainer.branchId);
    const query = `?type=${encodeURIComponent('Personal Training Consultation')}&program=${encodeURIComponent('Personal Training')}&location=${encodeURIComponent(branch)}`;
    onNavigate('/book-trial', query);
  };

  return (
    <div className="bg-[#0D0D0D] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
            FitTrack Coaching Team
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
            Personal Trainers &amp; Studio Specialists
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
            Meet our coaching specialists across strength training, HIIT conditioning, yoga and
            mobility, and practical nutrition guidance.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#303030] bg-[#171717] p-4 text-xs leading-relaxed text-[#BDBDBD]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FFAA00]" aria-hidden="true" />
          <span>
            <strong className="text-[#F5F5F5]">Placeholder Trainer Profiles:</strong> The
            profiles below use clearly marked placeholder bios and certification placeholders
            until FitTrack provides confirmed trainer biographies and official credentials.
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {TRAINER_PROFILES.map((trainer) => (
            <article
              key={trainer.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#171717] sm:flex-row"
            >
              <div className="aspect-[3/4] w-full shrink-0 bg-[#0D0D0D] sm:w-56">
                <SafeImage
                  src={trainer.image}
                  alt={trainer.imageAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-semibold text-[#FFAA00]">{trainer.role}</p>
                  <h2 className="mt-1 text-2xl font-bold text-[#F5F5F5]">{trainer.name}</h2>
                  <p className="mt-2 text-xs font-medium text-[#BDBDBD]">
                    {trainer.specialties.join(' · ')}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#BDBDBD]">
                    {trainer.shortBio}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-[#303030] pt-3 text-xs text-[#BDBDBD]">
                    <div className="flex items-start gap-2">
                      <Award
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF8500]"
                        aria-hidden="true"
                      />
                      <span>{trainer.certificationsNote}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF8500]"
                        aria-hidden="true"
                      />
                      <span>{getBranchName(trainer.branchId)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => bookConsultation(trainer)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#FF8500] px-4 py-2 text-xs font-bold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
                  >
                    <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Book Consultation</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTrainer(trainer)}
                    className="inline-flex min-h-[42px] items-center rounded-full border border-[#303030] bg-[#0D0D0D] px-4 py-2 text-xs font-semibold text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500] cursor-pointer"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Individual Trainer Profile Detail Modal */}
      {selectedTrainer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Trainer profile: ${selectedTrainer.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#303030] bg-[#171717]">
            <div className="flex items-center justify-between border-b border-[#303030] px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-[#FFAA00]">{selectedTrainer.role}</p>
                <h3 className="text-xl font-bold text-[#F5F5F5]">{selectedTrainer.name}</h3>
              </div>
              <button
                type="button"
                aria-label="Close trainer profile"
                onClick={() => setSelectedTrainer(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#303030] bg-[#0D0D0D] text-[#F5F5F5] hover:border-[#FF8500] cursor-pointer"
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
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FF8500]">
                    Specialties
                  </h4>
                  <p className="mt-1 text-sm text-[#F5F5F5]">
                    {selectedTrainer.specialties.join(' · ')}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FF8500]">
                    Coach Overview
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#BDBDBD]">
                    {selectedTrainer.fullBio}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FF8500]">
                    Credentials &amp; Experience
                  </h4>
                  <p className="mt-1 text-xs text-[#BDBDBD]">
                    {selectedTrainer.certificationsNote}
                  </p>
                  <p className="mt-1 text-xs text-[#BDBDBD]">
                    {selectedTrainer.experienceNote}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FF8500]">
                    Primary Branch
                  </h4>
                  <p className="mt-1 text-xs text-[#F5F5F5]">
                    {getBranchName(selectedTrainer.branchId)}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const t = selectedTrainer;
                      setSelectedTrainer(null);
                      bookConsultation(t);
                    }}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#FF8500] px-5 py-2.5 text-sm font-bold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Book Consultation with Coach</span>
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
