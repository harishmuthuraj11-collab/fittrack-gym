export type PageRoute =
  | '/'
  | '/about'
  | '/programs'
  | '/schedule'
  | '/trainers'
  | '/pricing'
  | '/app'
  | '/locations'
  | '/gallery'
  | '/testimonials'
  | '/contact'
  | '/book-trial'
  | '/staff-portal';

export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday';

export type SessionPeriod = 'Morning' | 'Evening';

export type ClassCategory =
  | 'Strength Training'
  | 'Personal Training'
  | 'HIIT'
  | 'Weight Loss'
  | 'Nutrition'
  | 'Yoga';

export type BookingType = 'Free Trial' | 'Personal Training Consultation';

export type LeadStatus = 'New' | 'Contacted' | 'Trial Scheduled' | 'Completed';

export interface FitnessProgram {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  focusAreas: string[];
  duration: string;
  sessionFormat: string;
  image: string;
  imageAlt: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  designation: 'Gym Owner' | 'Gym Trainer' | 'Gym Coach' | 'Gym Receptionist';
  role: string;
  specialties: string[];
  certificationsNote: string;
  experienceNote: string;
  shortBio: string;
  fullBio: string;
  branchId: string;
  isPlaceholder: boolean;
  image: string;
  imageAlt: string;
}

export interface ClassSession {
  id: string;
  day: DayOfWeek;
  period: SessionPeriod;
  className: string;
  category: ClassCategory;
  trainerName: string;
  time: string;
  duration: string;
  branchId: string;
  branchName: string;
  intensity: 'All Levels' | 'Moderate' | 'High Intensity';
  availability: 'Available' | 'Limited Spots';
  isPlaceholder: boolean;
}

export interface MembershipPlan {
  id: 'self-guided' | 'coached' | 'performance';
  name: 'Basic' | 'Premium' | 'Elite';
  pricePlaceholder: string;
  billingNote: string;
  summary: string;
  recommended?: boolean;
  trainingAccess: string;
  features: string[];
  ctaLabel: string;
}

export interface GymLocation {
  id: string;
  name: string;
  statusLabel: string;
  isPlaceholder: boolean;
  addressLines: string[];
  fullAddress: string;
  openingHours: string;
  accessNotes: string;
  phone: string;
  email: string;
  mapsQueryUrl: string;
  mapsEmbedUrl: string;
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  memberName: string;
  programTag: string;
  branchName: string;
  rating: number;
  journeyHighlight: string;
  quote: string;
  mediaType: 'quote' | 'video-placeholder';
  isPlaceholder: boolean;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Strength Zone' | 'Coaching Floor' | 'Conditioning & Mobility' | 'App & Nutrition';
  caption: string;
  image: string;
  imageAlt: string;
}

export interface BookingFormValues {
  fullName: string;
  email: string;
  mobile: string;
  preferredLocation: string;
  interestedProgram: string;
  preferredDate: string;
  preferredTime: string;
  bookingType: BookingType;
  message: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  preferredLocation: string;
  subject: string;
  message: string;
}

export interface LeadRecord extends BookingFormValues {
  id: string;
  referenceCode: string;
  status: LeadStatus;
  createdAt: string;
}

export interface ContactInquiryRecord extends ContactFormValues {
  id: string;
  referenceCode: string;
  status: 'Unread' | 'Replied';
  createdAt: string;
}

export interface AdminNotification {
  id: string;
  type: 'trial_booking' | 'consultation_booking' | 'contact_inquiry';
  title: string;
  summary: string;
  referenceCode: string;
  createdAt: string;
  read: boolean;
}
