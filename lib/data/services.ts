export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: "Hotel" | "Car" | "Sparkles" | "Calendar" | "MapPin" | "ShieldCheck";
  features: string[];
  ctaText: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "hotels-stays",
    number: "01",
    title: "Hotels & Stays",
    shortDesc: "Comfortable accommodation options close to important pilgrimage locations.",
    fullDesc: "Handpicked 3-star, 4-star, and premium boutique properties located close to Alipiri and Tirupati Central with clean amenities, pure vegetarian dining, and family suites.",
    iconName: "Hotel",
    features: [
      "Walking distance to key transit hubs",
      "Pure vegetarian South Indian dining",
      "Early check-in / late checkout support",
      "Sanitized, quiet family suites"
    ],
    ctaText: "Explore Stays",
  },
  {
    id: "car-rentals",
    number: "02",
    title: "Car Rentals & Transfers",
    shortDesc: "Reliable local transportation for families, groups, and individual travellers.",
    fullDesc: "Chauffeur-driven AC sedans, Innova Crystas, and Tempo Travellers with experienced drivers well-versed in the ghat road regulations and temple timings.",
    iconName: "Car",
    features: [
      "Airport & Railway Station pickup",
      "Dedicated Tirumala Ghat road drivers",
      "Clean, air-conditioned vehicle fleet",
      "24/7 on-call vehicle backup"
    ],
    ctaText: "View Fleet",
  },
  {
    id: "darshan-guidance",
    number: "03",
    title: "Darshan Assistance",
    shortDesc: "Guidance and assistance to make your temple visit smoother and peaceful.",
    fullDesc: "Complete walkthrough of official TTD booking protocols, dress code requirements, queue management updates, and step-by-step guidance for special entry and senior citizens.",
    iconName: "Sparkles",
    features: [
      "TTD protocol & slot scheduling advisory",
      "Senior citizen & infant queue assistance guidance",
      "Traditional dress code compliance advice",
      "Luggage & mobile locker management guidance"
    ],
    ctaText: "Get Guidance",
  },
  {
    id: "trip-planning",
    number: "04",
    title: "Trip Planning & Itineraries",
    shortDesc: "Personalized Tirupati itineraries based on your schedule, group, and preferences.",
    fullDesc: "Custom-crafted travel plans balancing spiritual darshans, rest periods for elders, meal timings, and local sacred sights without rushing.",
    iconName: "Calendar",
    features: [
      "Tailored 1 to 4-day travel schedules",
      "Elder & children-friendly pace",
      "Real-time itinerary adjustments",
      "Dedicated trip coordinator"
    ],
    ctaText: "Plan My Itinerary",
  },
  {
    id: "local-sightseeing",
    number: "05",
    title: "Local Sightseeing",
    shortDesc: "Explore sacred temples and historic destinations around Tirupati and Tirumala.",
    fullDesc: "Curated tours to Padmavathi Ammavari Temple, Kapila Theertham, Sri Kalahasti (Rahu Ketu Kshetram), Kanipakam, and Chandragiri Fort with local cultural commentary.",
    iconName: "MapPin",
    features: [
      "Surrounding temple circuit tours",
      "Sri Kalahasti & Kanipakam day trips",
      "Scenic viewpoints & waterfalls",
      "Knowledgeable local driver-guides"
    ],
    ctaText: "Explore Sights",
  },
  {
    id: "complete-yatra",
    number: "06",
    title: "Complete Yatra Packages",
    shortDesc: "An end-to-end pilgrimage experience managed by one dedicated team.",
    fullDesc: "Seamless door-to-darshan coordination bundling premium stays, private chauffeur transit, meal arrangements, and dedicated yatra manager on ground.",
    iconName: "ShieldCheck",
    features: [
      "End-to-end doorstep coordination",
      "All meals & prasadam arrangements",
      "Priority customer care on WhatsApp",
      "Zero hidden fees guaranteed"
    ],
    ctaText: "View Complete Yatra",
  },
];
