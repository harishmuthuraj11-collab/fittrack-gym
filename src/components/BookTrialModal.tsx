import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin, Phone, X } from 'lucide-react';
import { BUSINESS_CONTACT } from '@/data/fittrackData.ts';
import type { PageRoute } from '@/types/fittrack.ts';
import {
  TrialBookingForm,
  type BookingInitialValues,
} from './forms/TrialBookingForm.tsx';

interface BookTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialValues?: BookingInitialValues;
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function BookTrialModal({
  isOpen,
  onClose,
  initialValues,
  onNavigate,
}: BookTrialModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Book Free Trial at FitTrack"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#333333] bg-[#181818] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#333333] bg-[#181818]/95 px-6 py-4 backdrop-blur-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
                  {BUSINESS_CONTACT.eyebrow}
                </p>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Book Your Free Trial
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close booking modal"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#333333] bg-[#101010] text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#333333] bg-[#202020] px-4 py-3 text-xs text-[#BDBDBD]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
                  <span>{BUSINESS_CONTACT.flagshipAddress}</span>
                </span>
                <a
                  href={BUSINESS_CONTACT.mobileHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#FF8A00] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{BUSINESS_CONTACT.mobile}</span>
                </a>
              </div>

              <TrialBookingForm
                compact
                initialValues={initialValues}
                onSuccessExploreSchedule={() => {
                  onClose();
                  onNavigate('/schedule');
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
