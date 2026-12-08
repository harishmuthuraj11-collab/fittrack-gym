import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ProgramsPage } from './pages/ProgramsPage.tsx';
import { SchedulePage } from './pages/SchedulePage.tsx';
import { TrainersPage } from './pages/TrainersPage.tsx';
import { PricingPage } from './pages/PricingPage.tsx';
import { LocationsPage } from './pages/LocationsPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { TestimonialsPage } from './pages/TestimonialsPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { BookTrialPage } from './pages/BookTrialPage.tsx';
import { StaffPortalPage } from './pages/StaffPortalPage.tsx';
import type { PageRoute } from './types/fittrack.ts';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/programs',
  '/schedule',
  '/trainers',
  '/pricing',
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
      'Get stronger, healthier, and more confident with FitTrack Gym & Personal Training Studio in Coimbatore. Claim your free 7-day gym trial today.',
  },
  '/about': {
    title: 'About FitTrack Studio | Personal Training in Coimbatore',
    description:
      'Learn about FitTrack Gym & Personal Training Studio in Peelamedu, Coimbatore—coaching philosophy, modern equipment, and supportive community.',
  },
  '/programs': {
    title: 'Fitness Programs | Strength, HIIT, Weight Loss & Yoga – FitTrack',
    description:
      'Explore Strength Training, Weight Loss, HIIT, Yoga & Flexibility, 1-on-1 Personal Training, and Nutrition Coaching at FitTrack Coimbatore.',
  },
  '/schedule': {
    title: 'Class Schedule | Weekly Fitness Classes in Coimbatore – FitTrack',
    description:
      'Browse FitTrack weekly Monday to Sunday group fitness schedule. Filter classes by branch and training category.',
  },
  '/trainers': {
    title: 'Personal Trainers | FitTrack Gym & Personal Training Studio',
    description:
      'Meet FitTrack coaches across strength training, HIIT, yoga, weight loss, and nutrition coaching. Book a personal training consultation.',
  },
  '/pricing': {
    title: 'Membership Pricing | Basic, Premium & Elite Plans – FitTrack',
    description:
      'Compare Basic, Premium, and Elite FitTrack memberships or start with a free 7-day gym trial in Coimbatore.',
  },
  '/locations': {
    title: 'Gym Locations | Peelamedu Coimbatore & Branches – FitTrack',
    description:
      'Find FitTrack Gym & Personal Training Studio branches, including our Peelamedu Avinashi Road flagship near Prozone Mall, Coimbatore.',
  },
  '/gallery': {
    title: 'Studio Gallery | Gym Equipment & Training Zones – FitTrack',
    description:
      'Take a visual tour of FitTrack training floors, Olympic squat racks, functional turf, cardio bays, and personal training zones.',
  },
  '/testimonials': {
    title: 'Member Stories & Testimonials | FitTrack Studio Coimbatore',
    description:
      'Read member experiences with strength coaching, weight loss, HIIT classes, and personal training at FitTrack.',
  },
  '/contact': {
    title: 'Contact FitTrack Gym Coimbatore | +91 98765 43210',
    description:
      'Contact FitTrack Gym & Personal Training Studio in Peelamedu, Coimbatore for memberships, class enquiries, and personal training.',
  },
  '/book-trial': {
    title: 'Book Free 7-Day Gym Trial | FitTrack Studio Coimbatore',
    description:
      'Register for a free 7-day trial or personal training consultation at FitTrack Gym & Personal Training Studio in Coimbatore.',
  },
  '/staff-portal': {
    title: 'Staff Lead Portal | FitTrack Studio Operations',
    description:
      'Internal FitTrack studio staff portal for reviewing free trial bookings and contact notifications.',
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

  const searchParams = new URLSearchParams(searchString);

  const renderPage = (): ReactNode => {
    switch (currentPath) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/programs':
        return (
          <ProgramsPage
            initialFocusSlug={searchParams.get('focus')}
            onNavigate={navigate}
          />
        );
      case '/schedule':
        return <SchedulePage onNavigate={navigate} />;
      case '/trainers':
        return (
          <TrainersPage
            initialTrainerId={searchParams.get('trainer')}
            onNavigate={navigate}
          />
        );
      case '/pricing':
        return <PricingPage onNavigate={navigate} />;
      case '/locations':
        return <LocationsPage onNavigate={navigate} />;
      case '/gallery':
        return <GalleryPage onNavigate={navigate} />;
      case '/testimonials':
        return <TestimonialsPage onNavigate={navigate} />;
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
        return <HomePage onNavigate={navigate} />;
    }
  };

  const content = (
    <div className="flex min-h-screen flex-col bg-[#0D0D0D] text-[#F5F5F5]">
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
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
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
