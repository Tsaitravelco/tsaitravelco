import type { ImageSourcePropType } from 'react-native';

export const images = {
  logo: require('@/assets/images/tsai-travel-logo.png') as ImageSourcePropType,
  hero: require('@/assets/images/tsai-home-hero.jpg') as ImageSourcePropType,
  africa: require('@/assets/images/tsai-africa.jpg') as ImageSourcePropType,
  asia: require('@/assets/images/tsai-asia.jpg') as ImageSourcePropType,
  europe: require('@/assets/images/tsai-europe.jpg') as ImageSourcePropType,
  northAmerica: require('@/assets/images/tsai-north-america.jpg') as ImageSourcePropType,
  amalfi: require('@/assets/images/tsai-gallery-amalfi.jpg') as ImageSourcePropType,
  kyoto: require('@/assets/images/tsai-gallery-kyoto.jpg') as ImageSourcePropType,
  serengeti: require('@/assets/images/tsai-gallery-serengeti.jpg') as ImageSourcePropType,
  patagonia: require('@/assets/images/tsai-gallery-patagonia.jpg') as ImageSourcePropType,
};

export interface Region {
  name: string;
  kicker: string;
  text: string;
  image: ImageSourcePropType;
}

export const regions: Region[] = [
  {
    name: 'Africa',
    kicker: 'Wild, wide open',
    text: 'Dawn game drives, warm welcomes, and the kind of silence that stays with you.',
    image: images.africa,
  },
  {
    name: 'Asia',
    kicker: 'A world of contrast',
    text: 'Lantern-lit lanes, ancient rituals, and a table set for one more story.',
    image: images.asia,
  },
  {
    name: 'Europe',
    kicker: 'The art of lingering',
    text: 'Long lunches, hidden coastlines, and a better pace for seeing it all.',
    image: images.europe,
  },
  {
    name: 'North America',
    kicker: 'Closer than you think',
    text: 'Big landscapes, small towns, and room to follow the road a little further.',
    image: images.northAmerica,
  },
];

export type PackageCategory =
  | 'All'
  | 'Planning support'
  | 'Concierge support'
  | 'Travel companion'
  | 'Events & places';

export const packageCategories: PackageCategory[] = [
  'All',
  'Planning support',
  'Concierge support',
  'Travel companion',
  'Events & places',
];

export interface TravelPackage {
  category: Exclude<PackageCategory, 'All'>;
  eyebrow: string;
  title: string;
  service: string;
  description: string;
  image: ImageSourcePropType;
}

export const packages: TravelPackage[] = [
  {
    category: 'Planning support',
    eyebrow: 'Independent travel / thoughtful preparation',
    title: 'Essential Travel Package',
    service: 'Itinerary design',
    description:
      'The Basic Itinerary Package is created for travellers who require an expertly designed itinerary without any booking assistance. This package includes a three to seven day customised itinerary that outlines cultural expectations, safety guidance, neighbourhood assessments, medical and embassy information, and personalised recommendations for restaurants, sightseeing, and activities. It allows the client to travel independently with confidence and clarity.',
    image: images.hero,
  },
  {
    category: 'Concierge support',
    eyebrow: 'Itinerary / bookings / pre-departure',
    title: 'Complete Concierge Package',
    service: 'Full trip coordination',
    description:
      'The Standard Concierge Package is suited to clients who want both an itinerary and help with booking essential elements of their trip. This package includes full itinerary design as well as coordination for accommodation, transport, and selected activities where available. It also includes budget planning and pre-departure support to ensure the trip is organised, smooth, and stress-free.',
    image: images.africa,
  },
  {
    category: 'Concierge support',
    eyebrow: 'Continuous support / before and during travel',
    title: 'Signature Concierge Package',
    service: 'Premium trip support',
    description:
      'The Premium Concierge Package is a comprehensive service designed for travellers who want continuous support before and during their trip. In addition to itinerary curation and booking assistance, clients receive real-time messaging support for the duration of their travel, help with unexpected changes, and restaurant reservations where possible. Daily check-ins are provided to ensure continuous reassurance and guidance throughout the trip.',
    image: images.asia,
  },
  {
    category: 'Travel companion',
    eyebrow: 'Reassurance / organisation / companionship',
    title: 'Travel Buddy Package',
    service: 'Travel Buddy support',
    description:
      'For clients who would like someone from Tsai Travel Co to travel with them, the Travel Buddy Package provides one-on-one travel support throughout the trip. Tsai will travel alongside you and assist with navigating airports and destinations, getting around unfamiliar places, staying on schedule with your itinerary, coordinating daily activities and handling practical travel arrangements along the way. Whether you\u2019re travelling solo or simply prefer having an experienced travel professional with you, the Travel Buddy service is designed to make your journey smoother, more organised and enjoyable. The client is responsible for covering the travel expenses associated with the Travel Buddy, including flights and accommodation.',
    image: images.europe,
  },
  {
    category: 'Events & places',
    eyebrow: 'Concerts / sport / theatre / exhibitions',
    title: 'Event and Experience Package',
    service: 'Event travel planning',
    description:
      'This package is ideal for travellers attending concerts, sports events, theatre productions, exhibitions, or other special events. Tsai Travel researches ticket options, recommends suitable seating areas, identifies convenient accommodation options near the event venue, and plans safe and efficient transport routes. In addition to planning around the main event, Tsai Travel can also help clients discover and plan local tourism experiences, including sightseeing, attractions, cultural experiences, dining and other activities that allow them to make the most of their time at the destination.',
    image: images.kyoto,
  },
];

export type GalleryRegion = 'All regions' | 'Europe' | 'Asia' | 'Africa' | 'Americas';

export const galleryFilters: GalleryRegion[] = ['All regions', 'Europe', 'Asia', 'Africa', 'Americas'];

export interface GalleryEntry {
  region: Exclude<GalleryRegion, 'All regions'>;
  place: string;
  season: string;
  text: string;
  image: ImageSourcePropType;
}

export const galleryEntries: GalleryEntry[] = [
  {
    region: 'Europe',
    place: 'Amalfi Coast, Italy',
    season: 'May \u2014 September',
    text: 'Slow mornings above the Tyrrhenian Sea, with a private boat day and the trattoria tables locals actually return to.',
    image: images.amalfi,
  },
  {
    region: 'Asia',
    place: 'Kyoto, Japan',
    season: 'October \u2014 November',
    text: 'Temple bells, tea in a machiya townhouse, and a gentle route through Kyoto that leaves room for getting lost.',
    image: images.kyoto,
  },
  {
    region: 'Africa',
    place: 'Serengeti, Tanzania',
    season: 'June \u2014 October',
    text: 'A private guide, dawn drives, and a camp chosen for its sense of place \u2014 not its distance from the next camp.',
    image: images.serengeti,
  },
  {
    region: 'Americas',
    place: 'Patagonia, Chile',
    season: 'November \u2014 March',
    text: 'Wind-carved trails, glacier-blue water, and a well-earned glass of wine at a lodge that feels wonderfully remote.',
    image: images.patagonia,
  },
];

export interface Faq {
  category: string;
  question: string;
  answer: string;
}

export const faqCategories = [
  'All questions',
  'Why use a travel advisor',
  'Your itinerary',
  'Payments & changes',
];

export const faqs: Faq[] = [
  {
    category: 'Why use a travel advisor',
    question: 'Why use a Travel Advisor?',
    answer:
      'Planning should be joyful \u2014 not overwhelming. We manage details, tailor your trip, and save you time.',
  },
  {
    category: 'Why use a travel advisor',
    question: 'What else do you provide besides activities?',
    answer:
      'In addition to activities, we curate complete travel experiences including major sporting events, concerts, nightlife, cultural experiences, dining recommendations, and special occasion planning tailored to each trip.',
  },
  {
    category: 'Why use a travel advisor',
    question: 'Do you provide support during the trip?',
    answer:
      'Yes. We provide ongoing support throughout your trip and will be available via phone, email, and WhatsApp to assist with any questions, itinerary updates, or travel-related concerns during your holiday; based on the package you choose.',
  },
  {
    category: 'Why use a travel advisor',
    question: 'Do you travel with clients to the destination?',
    answer:
      'Yes, we can accompany clients on selected trips upon request. In these cases, clients will be responsible for covering the travel-related expenses for our team member, including flights, accommodation, meals, and any applicable travel costs. This service is ideal for group trips, special occasions, or clients who would prefer additional support during their travels.',
  },
  {
    category: 'Your itinerary',
    question: 'What is included in a tour package?',
    answer:
      'All TSai Travel packages include a personalised itinerary tailored to your travel style and destination. Depending upon the package selected, additional services may include booking assistance, accessibility planning, safety guidance, event planning, real-time travel support, daily check-ins, and travel companion services. The level of support varies by package.',
  },
  {
    category: 'Your itinerary',
    question: 'What type of travel itineraries do you offer?',
    answer:
      'We create personalised travel itineraries for a wide range of travellers and travel styles. Whether you\u2019re planning a solo adventure, a romantic getaway, a family holiday, a group trip, or a luxury escape, we tailor every itinerary to your interests, budget, pace and preferences.',
  },
  {
    category: 'Your itinerary',
    question: 'How are itineraries created?',
    answer:
      'Clients submit a booking enquiry with their destination, travel group details, interests, and preferences. We then contact them via their preferred method to discuss and present a customised itinerary tailored to their needs, while keeping the process simple and efficient with minimal back-and-forth communication.',
  },
  {
    category: 'Your itinerary',
    question: 'Can you help plan special celebrations and surprises?',
    answer:
      'Yes! We can help you plan special occasions such as birthdays, anniversaries, proposals, engagements, honeymoons, and other celebrations by incorporating memorable experiences into your personalised itinerary. Our goal is to help make your trip as special and stress-free as possible.',
  },
  {
    category: 'Payments & changes',
    question: 'What payment methods do you accept?',
    answer: 'We accept PayPal, bank transfers, and secure online payments for your convenience.',
  },
  {
    category: 'Payments & changes',
    question: 'Is full payment due immediately?',
    answer:
      'Yes. Payment is required upfront. Our itineraries are customised specifically for each client, so payment is required before we begin planning and creating your personalised travel itinerary.',
  },
  {
    category: 'Payments & changes',
    question: 'Can I cancel my booking?',
    answer:
      'If a client chooses to cancel Sai Travel services after work has commenced, no refund of planning fees will be provided. Cancellations must be submitted in writing. Any supplier bookings already made are subject to the individual supplier\u2019s cancellation and refund terms.',
  },
  {
    category: 'Payments & changes',
    question: 'Will I receive a refund after cancellation?',
    answer:
      'All planning, consultation, and itinerary design fees charged by Sai Travel are non-refundable once work has commenced. This includes research, itinerary development, supplier communications, and time spent coordinating travel arrangements.',
  },
  {
    category: 'Payments & changes',
    question: 'Can I change my travel dates later?',
    answer:
      'Requests to change travel dates, destinations, or major itinerary components may be treated as a cancellation and re-engagement of services. Additional planning fees may apply depending on the scope of changes requested.',
  },
];

export const brand = {
  tagline: 'Curated journeys. Unforgettable memories.',
  promise: '\u201CTravel With Confidence \u2014 Every Trip Planned With Care and Clarity\u201D',
  email: 'hello@tsaitravelco.com',
  metrics: [
    { value: '125+', label: 'successful trips' },
    { value: '99%', label: 'happy travelers' },
    { value: '50+', label: 'top destinations' },
  ],
};
