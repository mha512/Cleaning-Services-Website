export const SERVICES_DATA = [
  {
    id: 'residential',
    title: 'Residential Cleaning',
    shortDesc: 'Spotless, healthy homes tailored to your family schedule with eco-friendly, non-toxic products.',
    description:
      'From recurring weekly housekeeping to deep seasonal refreshes and move-in/move-out turnovers, our vetted residential specialists treat every room with white-glove precision.',
    image: '/images/residential-cleaning.jpg',
    badge: 'Most Popular',
    priceFrom: '$149',
    features: [
      'Kitchen, bathroom & living area deep sanitization',
      'HEPA-filter vacuuming & hardwood/tile care',
      'Eco-friendly, child- & pet-safe solutions',
      '100% 24-hour satisfaction re-clean guarantee',
    ],
  },
  {
    id: 'commercial',
    title: 'Commercial Cleaning',
    shortDesc: 'Reliable janitorial and facility maintenance for offices, retail spaces, clinics, and corporate campuses.',
    description:
      'Maintain a spotless, productive workplace that impresses clients and protects employee wellness. Flexible after-hours and day-porter schedules tailored to your building.',
    image: '/images/commercial-cleaning.jpg',
    badge: 'Enterprise Ready',
    priceFrom: '$299',
    features: [
      'Boardroom, workstation & high-touch disinfection',
      'Restroom sanitation & breakroom restocking',
      'Floor stripping, waxing & carpet extraction',
      'Bonded, insured & OSHA-trained crews',
    ],
  },
  {
    id: 'window',
    title: 'Window Cleaning',
    shortDesc: 'Crystal-clear, streak-free interior and exterior glass cleaning for homes and multi-story buildings.',
    description:
      'Using pure deionized water-fed poles and traditional precision squeegee craftsmanship, we leave glass, frames, sills, and screens gleaming without streaks or residue.',
    image: '/images/window-cleaning.jpg',
    badge: 'Streak-Free',
    priceFrom: '$189',
    features: [
      'Interior & exterior glass, tracks, and sills',
      'Screen washing & hard-water spot removal',
      'High-reach pure-water pole & rope-access teams',
      'Post-construction glass & frame detailing',
    ],
  },
  {
    id: 'gutter',
    title: 'Gutter Cleaning',
    shortDesc: 'Thorough debris removal, downspout flushing, and roof-line inspection to prevent water damage.',
    description:
      'Clogged gutters can lead to costly foundation, fascia, and roof leaks. Our technicians safely clear all leaves and debris, flush downspouts, and inspect for proper drainage.',
    image: '/images/gutter-cleaning.jpg',
    badge: 'Seasonal Care',
    priceFrom: '$169',
    features: [
      'Hand-bagged leaf & debris removal (no mess left)',
      'Full downspout flushing & flow verification',
      'Minor bracket tightening & leak inspection',
      'Before-and-after photo report included',
    ],
  },
  {
    id: 'pressure-washing',
    title: 'Pressure Washing',
    shortDesc: 'Restore driveways, walkways, siding, decks, and commercial facades to like-new condition.',
    description:
      'We combine calibrated high-pressure surface cleaners for concrete and brick with gentle soft-wash treatments for delicate siding, stucco, and cedar decks.',
    image: '/images/pressure-washing.jpg',
    badge: 'Curb Appeal',
    priceFrom: '$219',
    features: [
      'Concrete driveways, patios, walkways & pavers',
      'Low-pressure soft washing for vinyl & stucco',
      'Oil stain, algae, moss & mildew elimination',
      'Commercial storefront & loading dock washing',
    ],
  },
];

export const STATS_DATA = [
  { label: 'Properties Cleaned', value: 48500, suffix: '+' },
  { label: 'Client Satisfaction', value: 99, suffix: '.4%' },
  { label: 'Certified Technicians', value: 320, suffix: '+' },
  { label: 'Years of Excellence', value: 18, suffix: '+' },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Request Your Free Quote',
    description:
      'Fill out our 60-second online form or call our dispatch team. Tell us your property size, service needs, and preferred date.',
  },
  {
    step: '02',
    title: 'Transparent Custom Plan',
    description:
      'Receive a clear, itemized estimate with upfront pricing—no hidden fees, no surprise add-ons, and flexible scheduling.',
  },
  {
    step: '03',
    title: 'Certified Crew Arrives On Time',
    description:
      'Uniformed, background-checked Aurum technicians arrive in branded vehicles equipped with commercial-grade eco-safe gear.',
  },
  {
    step: '04',
    title: 'Final Walkthrough & Guarantee',
    description:
      'We inspect every detail against our 40-point checklist. Not 100% thrilled? We return within 24 hours to make it right.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Marcus Vance',
    role: 'Director of Operations',
    experience: '15+ Years in Commercial & High-Rise Care',
    bio: 'Leads safety compliance, rope-access window crews, and enterprise quality assurance across North America.',
    image: '/images/team-professionals.jpg',
  },
  {
    name: 'Elena Rostova',
    role: 'Head of Residential Standards',
    experience: '12+ Years in Hospitality & Home Care',
    bio: 'Designs our eco-friendly sanitization protocols and trains every residential specialist in white-glove care.',
    image: '/images/residential-cleaning.jpg',
  },
  {
    name: 'David Chen',
    role: 'Exterior & Pressure Wash Lead',
    experience: '10+ Years in Exterior Restoration',
    bio: 'Specialist in soft-wash siding restoration, concrete degreasing, and multi-story gutter drainage systems.',
    image: '/images/pressure-washing.jpg',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Jenkins',
    role: 'Homeowner · Toronto, ON',
    service: 'Window & Gutter Cleaning',
    quote:
      'Aurum transformed our two-story home in a single afternoon. Every window is invisible-clean, the gutters flow perfectly, and the crew left zero mess behind.',
    rating: 5,
  },
  {
    name: 'Michael Torres',
    role: 'Facility Manager · Chicago, IL',
    service: 'Commercial Office Cleaning',
    quote:
      'Switching our 28,000 sq ft corporate office to Aurum was the best operational decision we made this year. Their night crew is punctual, thorough, and communicative.',
    rating: 5,
  },
  {
    name: 'Claire Beaumont',
    role: 'Property Director · Vancouver, BC',
    service: 'Pressure Washing & Exterior',
    quote:
      'Our stone courtyard and storefront looked ten years younger after their pressure washing team finished. Upfront pricing and phenomenal attention to detail.',
    rating: 5,
  },
];

export const SERVICE_AREAS = [
  { region: 'Greater Toronto Area', cities: 'Toronto, Mississauga, Vaughan, Markham, Oakville' },
  { region: 'New York Metro', cities: 'Manhattan, Brooklyn, Queens, Westchester, Hoboken' },
  { region: 'Chicagoland', cities: 'Downtown Chicago, Evanston, Naperville, Oak Brook' },
  { region: 'Metro Vancouver', cities: 'Vancouver, Burnaby, Richmond, North Vancouver' },
  { region: 'South Florida', cities: 'Miami, Coral Gables, Fort Lauderdale, Boca Raton' },
  { region: 'Calgary & Surroundings', cities: 'Calgary, Airdrie, Cochrane, Okotoks' },
];

export const FAQS = [
  {
    q: 'Are your cleaning technicians insured, bonded, and background-checked?',
    a: 'Yes. Every Aurum technician undergoes a comprehensive background check, multi-week safety and quality training, and is covered by $5M commercial general liability insurance and full workers’ compensation.',
  },
  {
    q: 'Do you bring your own cleaning supplies and equipment?',
    a: 'Always. Our crews arrive fully stocked with hospital-grade HEPA vacuums, deionized pure-water window systems, commercial pressure washers, and eco-friendly, biodegradable solutions.',
  },
  {
    q: 'How quickly can I get a free quote or emergency service?',
    a: 'Online quote requests receive a response within 2 business hours. For urgent spills, storm-damaged gutters, or post-event commercial cleanups, call our 24/7 Emergency Line for rapid dispatch.',
  },
  {
    q: 'What if I am not completely satisfied with the cleaning?',
    a: 'Every service is backed by our 100% Sparkling Guarantee. Let us know within 24 hours of your appointment and we will send a supervisor and crew back at no additional charge.',
  },
  {
    q: 'Do I need to be home during a residential or exterior service?',
    a: 'No. For exterior window, gutter, and pressure washing services, we only need clear exterior access and an outdoor water spigot. For interior cleanings, many clients provide lockbox or smart-lock access.',
  },
];
