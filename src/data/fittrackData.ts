import type {
  ClassCategory,
  ClassSession,
  FitnessProgram,
  GalleryPhoto,
  GymLocation,
  MembershipPlan,
  TestimonialItem,
  TrainerProfile,
} from '../types/fittrack.ts';

export const BRAND_ASSETS = {
  emblemLogo: '/assets/images/fittrack-logo-emblem.png',
  heroReference: '/assets/images/fittrack-hero-reference.png',
  heroBackground: '/assets/images/hero-personal-training.jpg',
  aboutStudio: '/assets/images/about-fittrack-studio.jpg',
  appDashboard: '/assets/images/dashboard-workout.jpg',
};

export const BUSINESS_CONTACT = {
  name: 'FitTrack – Gym & Personal Training Studio',
  shortName: 'FitTrack',
  tagline: 'STRONGER • FITTER • HAPPIER',
  eyebrow: 'TRAIN • TRANSFORM • THRIVE',
  motto: 'No Excuses, Just Results',
  mobile: '+91 8023634512',
  mobileHref: 'tel:+918023634512',
  whatsappHref:
    'https://wa.me/918023634512?text=Hello%20FitTrack%20Studio%2C%20I%20would%20like%20to%20book%20a%20free%20trial%20and%20enquire%20about%20memberships.',
  email: 'fittrackgym@gmail.com',
  emailHref: 'mailto:fittrackgym@gmail.com',
  operatingHours: 'Monday – Saturday: 06:00 AM – 10:00 PM',
  accessAndParking: 'Key-fob 24/7 member access · Dedicated visitor parking available',
  flagshipAddress:
    'No 20, Opp. Prozone Mall, Avinashi Road, Coimbatore – 641002.',
  instagramUrl: 'https://www.instagram.com/',
  youtubeUrl: 'https://www.youtube.com/',
};

export const WHY_CHOOSE_BENEFITS = [
  {
    id: 'expert-trainers',
    title: 'Expert Trainers',
    subtitle: 'Learn from the best.',
    iconName: 'dumbbell' as const,
  },
  {
    id: 'modern-equipment',
    title: 'Modern Equipment',
    subtitle: 'Train with confidence.',
    iconName: 'activity' as const,
  },
  {
    id: 'personalized-programs',
    title: 'Personalized Programs',
    subtitle: 'Your goals, our plan.',
    iconName: 'trophy' as const,
  },
  {
    id: 'supportive-community',
    title: 'Supportive Community',
    subtitle: 'Grow together.',
    iconName: 'users' as const,
  },
];

export const GYM_STATS = [
  {
    id: 'members',
    target: 500,
    suffix: '+',
    label: 'Active Members',
    note: 'Editable placeholder metric',
    isNumeric: true,
  },
  {
    id: 'locations',
    target: 1,
    suffix: '',
    label: 'Coimbatore Studio',
    note: 'Avinashi Road Flagship',
    isNumeric: true,
  },
  {
    id: 'hours',
    target: 16,
    suffix: ' hrs/day',
    label: '06:00 AM – 10:00 PM',
    note: 'Mon–Sat · 24/7 Key-Fob Access',
    isNumeric: true,
  },
];

export const HYBRID_MODEL_PILLARS = [
  {
    id: 'open-floor',
    title: 'Open-Floor Gym Memberships',
    description:
      'Train on commercial strength machines, calibrated free weights, and conditioning stations at your pace with 24/7 key-fob access.',
  },
  {
    id: 'small-group',
    title: 'Small-Group Coached Classes',
    description:
      'High-accountability coached sessions across Strength, HIIT, Conditioning, and Mobility with real-time form scaling.',
  },
  {
    id: 'one-to-one',
    title: 'One-to-One Performance Training',
    description:
      'Dedicated personal coaching tailored to your movement assessment, strength targets, and busy Coimbatore schedule.',
  },
  {
    id: 'member-app',
    title: 'FitTrack Member App',
    description:
      'Automatic workout logging, coach-visible history, reps/weight/heart-rate tracking, and measurable progress trends.',
  },
];

export const FITNESS_PROGRAMS: FitnessProgram[] = [
  {
    id: 'strength-training',
    slug: 'strength-training',
    title: 'Strength Training',
    tagline: 'Progressive overload & barbell mechanics',
    shortDescription:
      'Build functional muscle, joint stability, and measurable lifting strength with structured progression.',
    fullDescription:
      'Our Strength Training track pairs free-weight stations, Olympic barbells, and selectorized machines with attentive form coaching. Sessions focus on squat, hinge, push, pull, and core mechanics tailored to your starting baseline.',
    focusAreas: [
      'Compound barbell & hex dumbbell mechanics',
      'Rep-by-rep load tracking in the FitTrack app',
      'Joint stability & posture alignment',
    ],
    duration: '60 min',
    sessionFormat: 'Open Floor & Small Group · 60 min',
    image: '/assets/images/strength-training.jpg',
    imageAlt: 'Athlete gripping hex dumbbells on the FitTrack strength training rack',
  },
  {
    id: 'personal-training',
    slug: 'personal-training',
    title: 'Personal Training',
    tagline: 'Dedicated 1-on-1 coaching built around you',
    shortDescription:
      'Work directly with a dedicated FitTrack coach on a custom training roadmap, technique feedback, and accountability.',
    fullDescription:
      'One-on-one Personal Training starts with a comprehensive movement screen and goal consultation. Your coach builds each session around your schedule, training history, and performance milestones with real-time feedback.',
    focusAreas: [
      'Initial movement screen & strength baseline',
      'Custom weekly programming & coach-visible logs',
      'Flexible morning & evening appointment slots',
    ],
    duration: '60 min',
    sessionFormat: '1-on-1 Performance Coaching · 60 min',
    image: '/assets/images/personal-training.jpg',
    imageAlt: 'Member performing coached lat pulldown during personal training session at FitTrack',
  },
  {
    id: 'hiit-training',
    slug: 'hiit-training',
    title: 'HIIT Training',
    tagline: 'High-energy interval conditioning',
    shortDescription:
      'Push cardiovascular capacity and athletic stamina through coached battle-rope, sled, and kettlebell intervals.',
    fullDescription:
      'High-Intensity Interval Training at FitTrack alternates controlled work bursts with structured recovery. Coaches monitor intensity and scale movements to your fitness level so every session stays challenging and safe.',
    focusAreas: [
      'Heart-rate zone & conditioning intervals',
      'Battle ropes, kettlebells & metabolic circuits',
      'Athletic agility and stamina',
    ],
    duration: '45 min',
    sessionFormat: 'Small-Group Coached Class · 45 min',
    image: '/assets/images/hiit-training.jpg',
    imageAlt: 'Athlete performing high-intensity battle rope intervals at FitTrack studio',
  },
  {
    id: 'weight-loss',
    slug: 'weight-loss',
    title: 'Weight Loss',
    tagline: 'Sustainable fat loss & metabolic conditioning',
    shortDescription:
      'Combine resistance circuits with sustainable movement habits and progress tracking for lasting body composition results.',
    fullDescription:
      'Built for working adults and returning lifters, our Weight Loss track blends full-body metabolic resistance work with measurable weekly targets and coach accountability so progress stays consistent.',
    focusAreas: [
      'Full-body metabolic resistance circuits',
      'Low-impact & scalable conditioning progressions',
      'Consistent weekly progress & habit check-ins',
    ],
    duration: '50 min',
    sessionFormat: 'Coached Conditioning · 50 min',
    image: '/assets/images/weight-loss.jpg',
    imageAlt: 'Body composition and waist transformation focus for FitTrack Weight Loss program',
  },
  {
    id: 'nutrition-coaching',
    slug: 'nutrition-coaching',
    title: 'Nutrition Coaching',
    tagline: 'Practical fueling for everyday meals',
    shortDescription:
      'Align daily nutrition with your training output through realistic protein targets, macro structure, and weekly guidance.',
    fullDescription:
      'Training is only half the equation. FitTrack Nutrition Coaching helps you structure balanced whole-food meals, protein intake, and hydration around realistic home-cooked dishes and busy workdays—without crash diets.',
    focusAreas: [
      'Whole-food meal structure & protein targets',
      'Sustainable fat-loss or strength fueling',
      'Weekly coach check-ins & adjustments',
    ],
    duration: '45 min Consult',
    sessionFormat: '1-on-1 Nutrition Guidance · 45 min',
    image: '/assets/images/nutrition-coaching.jpg',
    imageAlt: 'Balanced whole-food bowl with avocado, chicken, eggs, tomatoes, and grapefruit for FitTrack Nutrition Coaching',
  },
  {
    id: 'yoga-flexibility',
    slug: 'yoga-and-flexibility',
    title: 'Yoga & Flexibility',
    tagline: 'Mobility, breathwork & active recovery',
    shortDescription:
      'Restore joint range of motion, release desk-bound stiffness, and build core balance in guided mobility sessions.',
    fullDescription:
      'Our Yoga & Flexibility sessions bridge athletic recovery and mindful movement. Targeted hip, spine, and shoulder sequences help lifters and busy professionals move freely and recover faster between heavy training days.',
    focusAreas: [
      'Dynamic joint mobility & deep stretching',
      'Core stabilization & breath control',
      'Active recovery between strength sessions',
    ],
    duration: '60 min',
    sessionFormat: 'Mindful Studio Class · 60 min',
    image: '/assets/images/yoga-flexibility.jpg',
    imageAlt: 'Instructor demonstrating standing balance and flexibility pose for FitTrack Yoga & Flexibility',
  },
];

export const GYM_LOCATIONS: GymLocation[] = [
  {
    id: 'coimbatore-avinashi',
    name: 'FitTrack Coimbatore – Avinashi Road',
    statusLabel: 'Confirmed Flagship Studio',
    isPlaceholder: false,
    addressLines: [
      'No 20, Opp. Prozone Mall,',
      'Avinashi Road,',
      'Coimbatore – 641002.',
    ],
    fullAddress:
      'No 20, Opp. Prozone Mall, Avinashi Road, Coimbatore – 641002',
    openingHours: 'Monday – Saturday: 06:00 AM – 10:00 PM',
    accessNotes: 'Key-fob 24/7 member access · Visitor parking available on-site',
    phone: '+91 8023634512',
    email: 'fittrackgym@gmail.com',
    mapsQueryUrl:
      'https://www.google.com/maps/dir/?api=1&destination=No+20,+Opposite+Prozone+Mall,+Avinashi+Road,+Coimbatore+641002',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Opposite+Prozone+Mall+Avinashi+Road+Coimbatore+641002&t=&z=15&ie=UTF8&iwloc=&output=embed',
    image: '/assets/images/about-fittrack-studio.jpg',
    imageAlt: 'Inside FitTrack Gym & Personal Training Studio on Avinashi Road, Coimbatore',
  },
];

export const TRAINER_PROFILES: TrainerProfile[] = [
  {
    id: 'staff-owner',
    name: 'HARISH',
    designation: 'Gym Owner',
    role: 'Gym Owner · Studio Leadership & Performance Strategy',
    specialties: ['Strength Programming', 'Studio Standards', 'Performance Coaching'],
    certificationsNote: 'Placeholder — Official certifications to be provided by FitTrack.',
    experienceNote: 'Placeholder — Years of experience to be confirmed.',
    shortBio:
      'Founder-led oversight focused on serious strength training standards, clean studio operations, and results-driven member coaching.',
    fullBio:
      'HARISH oversees FitTrack studio culture, equipment standards, coaching quality, and the hybrid training model across open-floor, small-group, and 1-on-1 coaching.',
    branchId: 'coimbatore-avinashi',
    isPlaceholder: false,
    image: '/assets/coaches/gym-owner.jpg',
    imageAlt: 'HARISH — FitTrack Gym Owner portrait inside the training studio',
  },
  {
    id: 'staff-trainer',
    name: 'SURYA',
    designation: 'Gym Trainer',
    role: 'Gym Trainer · Strength & Hypertrophy Specialist',
    specialties: ['Strength Training', 'Personal Training', 'Body Recomposition'],
    certificationsNote: 'Placeholder — Official trainer certifications to be provided by FitTrack.',
    experienceNote: 'Placeholder — Years of experience to be confirmed.',
    shortBio:
      'Guides members through progressive resistance blocks, dumbbell and barbell technique, and structured 1-on-1 performance workouts.',
    fullBio:
      'SURYA works directly with clients on progressive overload, exercise form, and measurable strength milestones tracked inside the FitTrack app.',
    branchId: 'coimbatore-avinashi',
    isPlaceholder: false,
    image: '/assets/coaches/gym-trainer.jpg',
    imageAlt: 'SURYA — FitTrack Gym Trainer holding dumbbells in studio',
  },
  {
    id: 'staff-coach',
    name: 'SRIRAM',
    designation: 'Gym Coach',
    role: 'Gym Coach · Functional Conditioning & HIIT',
    specialties: ['HIIT Training', 'Weight Loss', 'Functional Conditioning'],
    certificationsNote: 'Placeholder — Official coaching credentials to be provided by FitTrack.',
    experienceNote: 'Placeholder — Years of experience to be confirmed.',
    shortBio:
      'Leads high-energy small-group sessions, interval conditioning, and supportive coaching tailored to every member’s pace.',
    fullBio:
      'SRIRAM focuses on heart-rate conditioning, metabolic circuits, and scalable movement coaching for beginners and experienced athletes.',
    branchId: 'coimbatore-avinashi',
    isPlaceholder: false,
    image: '/assets/coaches/gym-coach.jpg',
    imageAlt: 'SRIRAM — FitTrack Gym Coach on the training floor',
  },
  {
    id: 'staff-receptionist',
    name: 'SENTHIL',
    designation: 'Gym Receptionist',
    role: 'Gym Receptionist · Member Experience & Trial Desk',
    specialties: ['Free Trial Onboarding', 'Schedule Coordination', 'Member Support'],
    certificationsNote: 'Studio Operations & Member Onboarding Desk',
    experienceNote: 'Placeholder — Staff tenure to be confirmed.',
    shortBio:
      'Welcomes visitors at the Avinashi Road front desk, coordinates free trial orientations, key-fob access, and class bookings.',
    fullBio:
      'SENTHIL is your first point of contact at the Avinashi Road front desk for studio tours, free trial scheduling, FitTrack app onboarding, and membership enquiries.',
    branchId: 'coimbatore-avinashi',
    isPlaceholder: false,
    image: '/assets/coaches/gym-receptionist.jpg',
    imageAlt: 'SENTHIL — FitTrack Gym Receptionist at the studio',
  },
];

export const CLASS_CATEGORIES: ClassCategory[] = [
  'Strength Training',
  'HIIT',
  'Weight Loss',
  'Yoga',
  'Personal Training',
  'Nutrition',
];

export const SAMPLE_CLASS_SCHEDULE: ClassSession[] = [
  {
    id: 'mon-am-1',
    day: 'Monday',
    period: 'Morning',
    className: 'Foundational Barbell Strength (Placeholder)',
    category: 'Strength Training',
    trainerName: 'Gym Trainer (Editable)',
    time: '06:30 AM',
    duration: '60 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'Moderate',
    availability: 'Available',
    isPlaceholder: true,
  },
  {
    id: 'mon-pm-1',
    day: 'Monday',
    period: 'Evening',
    className: 'Metabolic Battle-Rope HIIT (Placeholder)',
    category: 'HIIT',
    trainerName: 'Gym Coach (Editable)',
    time: '06:30 PM',
    duration: '45 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'High Intensity',
    availability: 'Available',
    isPlaceholder: true,
  },
  {
    id: 'tue-am-1',
    day: 'Tuesday',
    period: 'Morning',
    className: 'Fat-Loss Conditioning Circuit (Placeholder)',
    category: 'Weight Loss',
    trainerName: 'Gym Coach (Editable)',
    time: '07:00 AM',
    duration: '50 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'Moderate',
    availability: 'Available',
    isPlaceholder: true,
  },
  {
    id: 'tue-pm-1',
    day: 'Tuesday',
    period: 'Evening',
    className: 'Mobility & Core Yoga Flow (Placeholder)',
    category: 'Yoga',
    trainerName: 'Studio Coach (Editable)',
    time: '07:00 PM',
    duration: '60 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'All Levels',
    availability: 'Limited Spots',
    isPlaceholder: true,
  },
  {
    id: 'wed-am-1',
    day: 'Wednesday',
    period: 'Morning',
    className: 'Upper / Lower Strength Split (Placeholder)',
    category: 'Strength Training',
    trainerName: 'Gym Trainer (Editable)',
    time: '06:30 AM',
    duration: '60 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'Moderate',
    availability: 'Available',
    isPlaceholder: true,
  },
  {
    id: 'wed-pm-1',
    day: 'Wednesday',
    period: 'Evening',
    className: 'After-Work Sweat HIIT (Placeholder)',
    category: 'HIIT',
    trainerName: 'Gym Coach (Editable)',
    time: '07:15 PM',
    duration: '45 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'High Intensity',
    availability: 'Available',
    isPlaceholder: true,
  },
  {
    id: 'thu-am-1',
    day: 'Thursday',
    period: 'Morning',
    className: 'Sunrise Flexibility & Recovery (Placeholder)',
    category: 'Yoga',
    trainerName: 'Studio Coach (Editable)',
    time: '07:00 AM',
    duration: '60 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'All Levels',
    availability: 'Available',
    isPlaceholder: true,
  },
  {
    id: 'thu-pm-1',
    day: 'Thursday',
    period: 'Evening',
    className: '1-on-1 Assessment & PT Slots (Placeholder)',
    category: 'Personal Training',
    trainerName: 'Gym Trainer (Editable)',
    time: '06:00 PM',
    duration: '60 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'All Levels',
    availability: 'Limited Spots',
    isPlaceholder: true,
  },
  {
    id: 'fri-am-1',
    day: 'Friday',
    period: 'Morning',
    className: 'Full-Body Metabolic Burn (Placeholder)',
    category: 'Weight Loss',
    trainerName: 'Gym Coach (Editable)',
    time: '06:30 AM',
    duration: '50 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'Moderate',
    availability: 'Available',
    isPlaceholder: true,
  },
  {
    id: 'fri-pm-1',
    day: 'Friday',
    period: 'Evening',
    className: 'Friday Finisher HIIT & Core (Placeholder)',
    category: 'HIIT',
    trainerName: 'Gym Coach (Editable)',
    time: '06:45 PM',
    duration: '45 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'High Intensity',
    availability: 'Available',
    isPlaceholder: true,
  },
  {
    id: 'sat-am-1',
    day: 'Saturday',
    period: 'Morning',
    className: 'Weekend Community Strength & Turf (Placeholder)',
    category: 'Strength Training',
    trainerName: 'Gym Trainer & Coach (Editable)',
    time: '07:30 AM',
    duration: '60 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'All Levels',
    availability: 'Available',
    isPlaceholder: true,
  },
  {
    id: 'sat-pm-1',
    day: 'Saturday',
    period: 'Evening',
    className: 'Nutrition Check-In & Mobility Reset (Placeholder)',
    category: 'Nutrition',
    trainerName: 'Studio Coaching Team (Editable)',
    time: '05:30 PM',
    duration: '45 min',
    branchId: 'coimbatore-avinashi',
    branchName: 'FitTrack Coimbatore – Avinashi Road',
    intensity: 'All Levels',
    availability: 'Available',
    isPlaceholder: true,
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'self-guided',
    name: 'Basic',
    pricePlaceholder: '₹800 / month',
    billingNote: 'Self-Guided · Open-floor gym access',
    summary:
      'Open-floor strength & cardio access with key-fob entry and FitTrack app workout logging.',
    trainingAccess: 'Open-floor gym access (Mon–Sat 06:00 AM–10:00 PM + 24/7 key-fob)',
    features: [
      'Full open-floor gym & free-weight access',
      '24/7 key-fob studio entry & visitor parking',
      'FitTrack member app automatic workout logging',
      'Initial equipment orientation session',
    ],
    ctaLabel: 'Book Free Trial',
  },
  {
    id: 'coached',
    name: 'Premium',
    pricePlaceholder: '₹1,200 / month',
    billingNote: 'Coached · Most popular hybrid tier',
    summary:
      'Combine open-floor freedom with structured small-group coached classes and coach-visible progress history.',
    recommended: true,
    trainingAccess: 'Open-floor access + Unlimited small-group coached classes',
    features: [
      'Everything in Basic membership',
      'Small-group HIIT, Strength & Mobility classes',
      'Coach-visible workout history & form cues',
      'Monthly progress trend & performance review',
    ],
    ctaLabel: 'Book Free Trial',
  },
  {
    id: 'performance',
    name: 'Elite',
    pricePlaceholder: '₹1,800 / month',
    billingNote: 'Performance · Comprehensive 1-on-1 coaching',
    summary:
      'Dedicated 1-on-1 personal training, custom nutrition structure, and priority coaching oversight.',
    trainingAccess: 'Full studio + Classes + Dedicated 1-on-1 Personal Training',
    features: [
      'Everything in Premium membership',
      'Dedicated 1-on-1 personal training sessions',
      'Personalized nutrition & fueling roadmap',
      'Priority scheduling & weekly coach check-ins',
    ],
    ctaLabel: 'Book Free Trial',
  },
];

export const MEMBERSHIP_COMPARISON_ROWS = [
  {
    feature: 'Open-Floor Strength & Conditioning Access',
    selfGuided: 'Included',
    coached: 'Included',
    performance: 'Priority access',
  },
  {
    feature: 'Key-Fob 24/7 Access & Visitor Parking',
    selfGuided: 'Included',
    coached: 'Included',
    performance: 'Included',
  },
  {
    feature: 'Small-Group Coached Classes (HIIT, Strength, Yoga)',
    selfGuided: 'Drop-in add-on',
    coached: 'Included',
    performance: 'Included',
  },
  {
    feature: 'FitTrack Member App (Reps, Weight, HR & Trends)',
    selfGuided: 'Self-logging',
    coached: 'Coach-visible history',
    performance: 'Coach-managed programming',
  },
  {
    feature: '1-on-1 Personal Training Sessions',
    selfGuided: '—',
    coached: 'Intro assessment',
    performance: 'Dedicated coaching blocks',
  },
  {
    feature: 'Nutrition Coaching & Weekly Check-Ins',
    selfGuided: '—',
    coached: 'Optional add-on',
    performance: 'Included',
  },
];

export const APP_TRACKING_METRICS = [
  {
    id: 'reps',
    label: 'Reps & Sets',
    value: '4 × 10',
    detail: 'Auto-logged per exercise so you never lose track of working volume.',
  },
  {
    id: 'weight',
    label: 'Working Weight',
    value: '85 kg',
    detail: 'Progressive overload history across barbells, dumbbells, and machines.',
  },
  {
    id: 'heart-rate',
    label: 'Heart Rate',
    value: '148 bpm',
    detail: 'Zone tracking during HIIT intervals and conditioning blocks.',
  },
  {
    id: 'progress',
    label: 'Workout Progress',
    value: '+14% Vol',
    detail: 'Weekly performance trends visible to both you and your FitTrack coach.',
  },
];

export const APP_FEATURES_LIST = [
  {
    id: 'auto-logging',
    title: 'Automatic Workout Logging',
    description:
      'Capture sets, reps, working weights, and rest intervals effortlessly as you train on the studio floor.',
  },
  {
    id: 'coach-history',
    title: 'Coach-Visible Workout History',
    description:
      'Your trainer reviews every logged session before you step in, adjusting loads and volume without guesswork.',
  },
  {
    id: 'progress-tracking',
    title: 'Progress Tracking',
    description:
      'Track measurable milestones across strength lifts, conditioning capacity, and consistency streaks.',
  },
  {
    id: 'performance-trends',
    title: 'Performance Trends',
    description:
      'Visualize week-over-week progression charts for reps, weight moved, and heart-rate recovery.',
  },
  {
    id: 'workout-stats',
    title: 'Workout Statistics',
    description:
      'Instant summaries of weekly session frequency, total tonnage, and active training minutes.',
  },
  {
    id: 'training-history',
    title: 'Complete Training History',
    description:
      'Searchable archive of past workouts, personal bests, and coach notes all in one place.',
  },
];

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    memberName: 'Sample Member A (Placeholder)',
    programTag: 'Strength & Personal Training',
    branchName: 'Coimbatore – Avinashi Road',
    rating: 5,
    journeyHighlight: 'Sample Milestone: Consistent 4x/week barbell progression',
    quote:
      '[Sample Placeholder Review] Having my reps and working weights logged in the FitTrack app made every 1-on-1 session focused. My coach adjusts loads each week based on real numbers, not guesswork.',
    mediaType: 'quote',
    isPlaceholder: true,
  },
  {
    id: 'test-2',
    memberName: 'Sample Member B (Placeholder)',
    programTag: 'Weight Loss & Coached HIIT',
    branchName: 'Coimbatore – Avinashi Road',
    rating: 5,
    journeyHighlight: 'Sample Milestone: 45-min early morning conditioning routine',
    quote:
      '[Sample Placeholder Review] The 06:00 AM coached classes fit cleanly before work, and visitor parking right opposite Prozone Mall saves time every morning.',
    mediaType: 'video-placeholder',
    isPlaceholder: true,
  },
  {
    id: 'test-3',
    memberName: 'Sample Member C (Placeholder)',
    programTag: 'Nutrition Coaching & Yoga',
    branchName: 'Coimbatore – Avinashi Road',
    rating: 5,
    journeyHighlight: 'Sample Milestone: Improved mobility & daily protein habits',
    quote:
      '[Sample Placeholder Review] Pairing evening mobility flows with realistic everyday meal guidance helped me stay consistent without restrictive fad diets.',
    mediaType: 'quote',
    isPlaceholder: true,
  },
];

export const STUDIO_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'FitTrack Main Studio Floor',
    category: 'Strength Zone',
    caption: 'Plate-loaded machines, mirrored bays, and dedicated training lanes at our Avinashi Road studio.',
    image: '/assets/images/about-fittrack-studio.jpg',
    imageAlt: 'FitTrack Gym & Personal Training Studio main floor with strength equipment',
  },
  {
    id: 'gal-2',
    title: '1-on-1 Personal Coaching',
    category: 'Coaching Floor',
    caption: 'Hands-on spotting, posture cues, and progressive dumbbell strength sessions.',
    image: '/assets/images/hero-personal-training.jpg',
    imageAlt: 'Personal trainer coaching a member on incline dumbbell shoulder press at FitTrack',
  },
  {
    id: 'gal-3',
    title: 'Hex Dumbbell & Free-Weight Rack',
    category: 'Strength Zone',
    caption: 'Calibrated hex dumbbells and free weights ready for progressive overload.',
    image: '/assets/images/strength-training.jpg',
    imageAlt: 'Hands gripping hex dumbbells on the FitTrack strength rack',
  },
  {
    id: 'gal-4',
    title: 'HIIT & Battle Rope Conditioning',
    category: 'Conditioning & Mobility',
    caption: 'High-output interval conditioning with battle ropes and athletic turf.',
    image: '/assets/images/hiit-training.jpg',
    imageAlt: 'Athlete performing battle rope intervals during HIIT training at FitTrack',
  },
  {
    id: 'gal-5',
    title: 'Upper-Body Cable & Lat Station',
    category: 'Coaching Floor',
    caption: 'Dedicated cable stacks and pulldown rigs for guided hypertrophy work.',
    image: '/assets/images/personal-training.jpg',
    imageAlt: 'Member executing lat pulldown exercise in FitTrack studio',
  },
  {
    id: 'gal-6',
    title: 'FitTrack App & Machine Tracking',
    category: 'App & Nutrition',
    caption: 'Log sets, reps, and working weight seamlessly while training on studio machines.',
    image: '/assets/images/dashboard-workout.jpg',
    imageAlt: 'Member training on bicep curl machine tracked with FitTrack app',
  },
  {
    id: 'gal-7',
    title: 'Yoga & Mobility Flow Zone',
    category: 'Conditioning & Mobility',
    caption: 'Focused mobility, flexibility, and active recovery sessions.',
    image: '/assets/images/yoga-flexibility.jpg',
    imageAlt: 'Balance and flexibility pose for FitTrack Yoga & Flexibility sessions',
  },
  {
    id: 'gal-8',
    title: 'Performance Nutrition Fueling',
    category: 'App & Nutrition',
    caption: 'Practical whole-food meal guidance built around sustainable daily protein and energy.',
    image: '/assets/images/nutrition-coaching.jpg',
    imageAlt: 'Nutrient-dense meal bowl supporting FitTrack Nutrition Coaching',
  },
];

export const PREFERRED_TIME_SLOTS = [
  'Morning (06:00 AM – 09:00 AM)',
  'Mid-Morning (09:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 04:00 PM)',
  'Evening (04:00 PM – 07:00 PM)',
  'Late Evening (07:00 PM – 10:00 PM)',
];
