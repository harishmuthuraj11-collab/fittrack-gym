import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { Navbar } from '@/components/Navbar.tsx';
import { Footer } from '@/components/Footer.tsx';
import { BookTrialModal } from '@/components/BookTrialModal.tsx';
import type { BookingInitialValues } from '@/components/forms/TrialBookingForm.tsx';
import { BUSINESS_CONTACT } from '@/data/fittrackData.ts';
import { HomePage } from '@/pages/HomePage.tsx';
import { AboutPage } from '@/pages/AboutPage.tsx';
import { ProgramsPage } from '@/pages/ProgramsPage.tsx';
import { SchedulePage } from '@/pages/SchedulePage.tsx';
import { TrainersPage } from '@/pages/TrainersPage.tsx';
import { PricingPage } from '@/pages/PricingPage.tsx';
import { AppShowcasePage } from '@/pages/AppShowcasePage.tsx';
import { LocationsPage } from '@/pages/LocationsPage.tsx';
import { GalleryPage } from '@/pages/GalleryPage.tsx';
import { TestimonialsPage } from '@/pages/TestimonialsPage.tsx';
import { ContactPage } from '@/pages/ContactPage.tsx';
import { BookTrialPage } from '@/pages/BookTrialPage.tsx';
import { StaffPortalPage } from '@/pages/StaffPortalPage.tsx';
import type { PageRoute } from '@/types/fittrack.ts';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/programs',
  '/schedule',
  '/trainers',
  '/pricing',
  '/app',
  '/locations',
  '/gallery',
  '/testimonials',
  '/contact',
  '/book-trial',
  '/staff-portal',
];

const ROUTE_SEO: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'FitTrack – Gym & Personal Training Studio | Coimbatore',
    description:
      'Get stronger, healthier and more confident with FitTrack – Your Personal Training Studio opposite Prozone Mall, Avinashi Road, Coimbatore. Book your free trial today.',
  },
  '/about': {
    title: 'About FitTrack Studio | Hybrid Gym & Personal Training Coimbatore',
    description:
      'Learn about FitTrack Gym & Personal Training Studio on Avinashi Road, Coimbatore—our mission, hybrid fitness model, facilities, and personal coaching.',
  },
  '/programs': {
    title: 'Programs & Classes | Strength, HIIT, Weight Loss & Yoga – FitTrack',
    description:
      'Explore Strength Training, Personal Training, HIIT Training, Weight Loss, Nutrition Coaching, and Yoga & Flexibility at FitTrack Coimbatore.',
  },
  '/schedule': {
    title: 'Weekly Class Schedule | Mon–Sat Sessions – FitTrack Coimbatore',
    description:
      'Browse morning and evening fitness classes from Monday to Saturday at FitTrack Gym & Personal Training Studio, Coimbatore.',
  },
  '/trainers': {
    title: 'Trainers & Studio Team | FitTrack – Gym & Personal Training Studio',
    description:
      'Meet the FitTrack studio owner, trainers, coaches, and member support desk. Book a personal training session in Coimbatore.',
  },
  '/pricing': {
    title: 'Membership & Pricing | Basic, Premium & Elite – FitTrack',
    description:
      'Compare Basic (₹800/month), Premium (₹1,200/month), and Elite (₹1,800/month) membership tiers at FitTrack Coimbatore or start with a Free Trial.',
  },
  '/app': {
    title: 'FitTrack Member App | Workout Logging & Progress Tracking',
    description:
      'Discover how FitTrack members log reps, working weights, heart rate, and coach-visible training history in the FitTrack Member App.',
  },
  '/locations': {
    title: 'Location & Access | Avinashi Road, Coimbatore – FitTrack',
    description:
      'Visit FitTrack at No 20, Opp. Prozone Mall, Avinashi Road, Coimbatore – 641002. Open Mon–Sat 06:00 AM–10:00 PM with 24/7 key-fob access and visitor parking.',
  },
  '/gallery': {
    title: 'Studio Gallery | Training Floor & Equipment – FitTrack Coimbatore',
    description:
      'View FitTrack training spaces, strength equipment, HIIT conditioning, yoga, nutrition coaching, and workout tracking.',
  },
  '/testimonials': {
    title: 'Testimonials & Member Results | FitTrack Studio Coimbatore',
    description:
      'Explore FitTrack member experiences and fitness journey highlights across strength training, HIIT, and nutrition coaching.',
  },
  '/contact': {
    title: 'Contact FitTrack Gym Coimbatore | +91 8023634512',
    description:
      'Contact FitTrack Gym & Personal Training Studio at No 20, Opp. Prozone Mall, Avinashi Road, Coimbatore – 641002 or call +91 8023634512.',
  },
  '/book-trial': {
    title: 'Book Free Trial | FitTrack – Gym & Personal Training Studio',
    description:
      'Reserve your free gym trial or personal training consultation at FitTrack Studio on Avinashi Road, Coimbatore.',
  },
  '/staff-portal': {
    title: 'Staff Lead Portal | FitTrack Studio Operations',
    description:
      'Internal FitTrack studio staff portal for reviewing free trial bookings and contact enquiries.',
  },
};

function parseRoute(pathname: string): PageRoute {
  const clean = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return (VALID_ROUTES.includes(clean as PageRoute) ? clean : '/') as PageRoute;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<PageRoute>(() =>
    parseRoute(window.location.pathname)
  );
  const [searchString, setSearchString] = useState<string>(() => window.location.search);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [bookModalInitial, setBookModalInitial] = useState<BookingInitialValues | undefined>(
    undefined
  );

  const mapsApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim();

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(parseRoute(window.location.pathname));
      setSearchString(window.location.search);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const seo = ROUTE_SEO[currentPath] ?? ROUTE_SEO['/'];
    document.title = seo.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', seo.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
  }, [currentPath]);

  const navigate = useCallback((path: PageRoute, query = '') => {
    const targetUrl = `${path}${query}`;
    window.history.pushState({}, '', targetUrl);
    setCurrentPath(path);
    setSearchString(query);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openBookModal = useCallback((program?: string, trainerName?: string) => {
    setBookModalInitial(
      program || trainerName
        ? {
            program,
            trainerName,
            bookingType: trainerName ? 'Personal Training Consultation' : 'Free Trial',
          }
        : undefined
    );
    setBookModalOpen(true);
  }, []);

  const searchParams = new URLSearchParams(searchString);

  const renderPage = (): ReactNode => {
    switch (currentPath) {
      case '/':
        return <HomePage onNavigate={navigate} onOpenBookModal={openBookModal} />;
      case '/about':
        return <AboutPage onNavigate={navigate} onOpenBookModal={openBookModal} />;
      case '/programs':
        return (
          <ProgramsPage
            initialFocusSlug={searchParams.get('focus')}
            onNavigate={navigate}
            onOpenBookModal={openBookModal}
          />
        );
      case '/schedule':
        return <SchedulePage onNavigate={navigate} onOpenBookModal={openBookModal} />;
      case '/trainers':
        return (
          <TrainersPage
            initialTrainerId={searchParams.get('trainer')}
            onNavigate={navigate}
            onOpenBookModal={openBookModal}
          />
        );
      case '/pricing':
        return <PricingPage onNavigate={navigate} onOpenBookModal={openBookModal} />;
      case '/app':
        return <AppShowcasePage onNavigate={navigate} onOpenBookModal={openBookModal} />;
      case '/locations':
        return <LocationsPage onNavigate={navigate} onOpenBookModal={openBookModal} />;
      case '/gallery':
        return <GalleryPage onNavigate={navigate} onOpenBookModal={openBookModal} />;
      case '/testimonials':
        return <TestimonialsPage onNavigate={navigate} onOpenBookModal={openBookModal} />;
      case '/contact':
        return (
          <ContactPage
            initialSubject={searchParams.get('subject')}
            onNavigate={navigate}
          />
        );
      case '/book-trial':
        return <BookTrialPage initialParams={searchParams} onNavigate={navigate} />;
      case '/staff-portal':
        return <StaffPortalPage />;
      default:
        return <HomePage onNavigate={navigate} onOpenBookModal={openBookModal} />;
    }
  };

  const content = (
    <div className="flex min-h-screen flex-col bg-[#101010] text-white pb-16 sm:pb-0">
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenBookModal={() => openBookModal()}
      />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} onOpenBookModal={() => openBookModal()} />

      <BookTrialModal
        isOpen={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        initialValues={bookModalInitial}
        onNavigate={navigate}
      />

      {/* Mobile Sticky Action Bar: Click-to-Call, WhatsApp & Book Free Trial */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[#333333] bg-[#101010]/95 px-2 py-2 backdrop-blur-md sm:hidden">
        <a
          href={BUSINESS_CONTACT.mobileHref}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-white hover:text-[#FF8A00]"
        >
          <Phone className="h-4 w-4 text-[#FF5722]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={BUSINESS_CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-white hover:text-[#FF8A00]"
        >
          <MessageCircle className="h-4 w-4 text-[#FF8A00]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openBookModal()}
          className="flex items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-2 py-2 text-[11px] font-bold text-white cursor-pointer"
        >
          <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Free Trial</span>
        </button>
      </div>
    </div>
  );

  if (mapsApiKey) {
    return (
      <APIProvider
        apiKey={mapsApiKey}
        libraries={['marker', 'places']}
        language="en"
        region="IN"
      >
        {content}
      </APIProvider>
    );
  }

  return content;
}
