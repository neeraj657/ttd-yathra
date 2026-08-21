export interface DayPlan {
  day: number;
  title: string;
  activities: string[];
}

export interface PackageItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  duration: string;
  nights: string;
  description: string;
  startingPrice: string;
  pricePerPerson: number;
  isPopular?: boolean;
  heroImage: string;
  inclusions: string[];
  exclusions: string[];
  itinerary: DayPlan[];
  highlights: string[];
  idealFor: string;
}

export const packagesData: PackageItem[] = [
  {
    id: "pkg-1",
    slug: "2-day-tirupati-darshan",
    title: "2-Day Tirupati Darshan",
    tagline: "Short, comfortable & spiritually fulfilling pilgrimage",
    duration: "2 Days",
    nights: "1 Night",
    description: "Perfect for devotees looking for a focused and comfortable weekend pilgrimage with seamless transfers, comfortable hotel stay, and complete darshan coordination.",
    startingPrice: "₹4,999",
    pricePerPerson: 4999,
    isPopular: false,
    heroImage: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Dedicated AC vehicle from Tirupati arrival to departure",
      "1 Night accommodation in 3-star deluxe hotel",
      "Padmavathi Ammavari temple visit",
      "Tirumala Ghat road round-trip transit",
      "Tirupati Laddu Prasadam coordination"
    ],
    inclusions: [
      "Tirupati Railway Station / Airport pickup & drop",
      "1 Night AC Deluxe Hotel Stay with Breakfast",
      "Dedicated AC Private Vehicle (Sedan / Ertiga / Crysta)",
      "Tirumala Ghat road toll fees, parking & driver allowance",
      "Padmavathi Temple (Tiruchanur) & Kapila Theertham visit",
      "Darshan queue guidance & schedule briefing",
      "24/7 dedicated telephone support coordinator"
    ],
    exclusions: [
      "Official TTD Darshan entry ticket charges (guided booking assistance provided)",
      "Lunch, dinner, and personal shopping expenses",
      "Special pooja rituals directly payable to TTD",
      "GST (5%)"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival, Hotel Check-in & Lower Tirupati Temples",
        activities: [
          "Warm welcome at Tirupati Railway Station / Airport by dedicated chauffeur.",
          "Check-in at premium hotel, relax and freshen up.",
          "Afternoon visit to Sri Padmavathi Ammavari Temple at Tiruchanur.",
          "Evening visit to Sri Kapila Theertham & sacred waterfall.",
          "Detailed briefing by Yatra coordinator for next morning's Tirumala journey."
        ]
      },
      {
        day: 2,
        title: "Tirumala Ascent, Lord Venkateswara Darshan & Departure",
        activities: [
          "Early morning departure to Tirumala via scenic Alipiri Ghat road.",
          "Assistance with locker, mobile deposit, and entry queue orientation.",
          "Sacred Darshan of Lord Sri Venkateswara Swamy.",
          "Prasadam collection & visit to sacred pushkarini (temple pond).",
          "Descent to Tirupati with evening drop-off at Airport or Railway station."
        ]
      }
    ],
    idealFor: "Working professionals, couples, and devotees with limited weekend time."
  },
  {
    id: "pkg-2",
    slug: "3-day-family-pilgrimage",
    title: "3-Day Family Pilgrimage",
    tagline: "Relaxed, unhurried divine journey designed for families & seniors",
    duration: "3 Days",
    nights: "2 Nights",
    description: "Designed specifically for families wanting a relaxed, deeply peaceful pilgrimage experience with special care for senior citizens, spacious vehicles, and leisure time.",
    startingPrice: "₹8,499",
    pricePerPerson: 8499,
    isPopular: true,
    heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "2 Nights stay in premium 4-star family suites",
      "Priority assistance for elders and children",
      "Private Innova Crysta throughout the journey",
      "Sri Kalahasti Rahu-Ketu Kshetram day tour",
      "Curated South Indian vegetarian breakfast included"
    ],
    inclusions: [
      "Private airport/station transfers in luxury AC MPV (Innova Crysta)",
      "2 Nights premium 4-star hotel stay with daily breakfast",
      "Exclusive vehicle for all 3 days with all tolls & permits",
      "Senior citizen queue advisory & wheelchair booking guidance",
      "Visit to Sri Kalahasti (Rahu-Ketu Kshetram) & Tiruchanur",
      "Tirupati local sightseeing: ISKCON & Sri Govindaraja Swamy temple",
      "Dedicated personal yatra concierge"
    ],
    exclusions: [
      "Special seva/darshan passes (assisted booking available)",
      "Lunches and dinners (curated restaurant suggestions provided)",
      "Camera/video fees at specific heritage sights",
      "Applicable 5% GST"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Tirupati & Local Heritage Temples",
        activities: [
          "Arrival greeting at Tirupati; smooth transfer and check-in to 4-star hotel.",
          "Leisure afternoon to rest after travel.",
          "Visit Sri Govindaraja Swamy Temple in Tirupati town.",
          "Evening visit to Sri Padmavathi Ammavari Temple with traditional lamp offering.",
          "Return to hotel for a restful dinner."
        ]
      },
      {
        day: 2,
        title: "Divine Tirumala Darshan & Sacred Sights",
        activities: [
          "Comfortable morning drive up the scenic Tirumala Hills.",
          "Step-by-step guidance for entry, tonsure (kalyanakatta if desired), and darshan queue.",
          "Blessed Darshan of Lord Venkateswara (Balaji).",
          "Visit Akasa Ganga, Papavinasam sacred springs, and Srivari Padalu.",
          "Descent to Tirupati hotel with evening relaxing time."
        ]
      },
      {
        day: 3,
        title: "Sri Kalahasti Excursion & Farewell Departure",
        activities: [
          "Hearty breakfast followed by check-out.",
          "Scenic drive to Sri Kalahasti Temple (famous Vayu Lingam & Rahu-Ketu Kshetram).",
          "Darshan and temple exploration with local cultural insights.",
          "Return drive to Tirupati for traditional souvenir shopping.",
          "Timely drop-off at Airport / Railway Station with sweet memories."
        ]
      }
    ],
    idealFor: "Families with elders or young kids looking for unhurried comfort & care."
  },
  {
    id: "pkg-3",
    slug: "4-day-temple-circuit",
    title: "4-Day Complete Temple Circuit",
    tagline: "The definitive holy pilgrimage across Tirupati, Tirumala & sacred surrounding kshetrams",
    duration: "4 Days",
    nights: "3 Nights",
    description: "For devotees wanting to experience the full spiritual glory of Lord Venkateswara alongside iconic pilgrimage powerhouses including Sri Kalahasti, Kanipakam Varasiddhi Vinayaka, and Golden Temple Vellore.",
    startingPrice: "₹12,999",
    pricePerPerson: 12999,
    isPopular: false,
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Comprehensive 5+ temple holy circuit",
      "3 Nights luxury accommodation with daily buffet breakfast",
      "Kanipakam Vinayaka & Sri Kalahasti included",
      "Optional Golden Temple Sripuram extension",
      "Complete worry-free pilgrimage management"
    ],
    inclusions: [
      "All inter-city and intra-city private AC vehicle transport",
      "3 Nights Deluxe/Luxury stay in Tirupati with breakfast",
      "Covering Tirumala, Tirupati, Sri Kalahasti, Kanipakam, and Srinivasamangapuram",
      "Expert chauffeur with profound knowledge of temple rituals & traditions",
      "Complimentary Tirupati Laddu gift pack for the family",
      "VIP queue guidance & timing strategy for each temple",
      "Zero hidden fees guarantee"
    ],
    exclusions: [
      "Direct temple pooja/seva tickets",
      "Meals other than specified breakfast",
      "Personal tips and porter charges",
      "GST (5%)"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival, Tirupati Local Temples & Alipiri",
        activities: [
          "Pickup from Tirupati / Renigunta and transfer to luxury hotel.",
          "Visit Sri Venkateswara Dhyana Vanam and ISKCON Lotus Temple.",
          "Visit Sri Kalyana Venkateswara Swamy Temple at Srinivasa Mangapuram.",
          "Evening briefing and relaxation."
        ]
      },
      {
        day: 2,
        title: "The Holy Tirumala Hill & Srivari Darshan",
        activities: [
          "Early morning drive to Tirumala via the second ghat road.",
          "Smooth coordination for Darshan of Lord Sri Venkateswara.",
          "Explore Silathoranam (Natural Rock Arch) & Chakra Theertham.",
          "Prasadam distribution and leisurely descent back to hotel."
        ]
      },
      {
        day: 3,
        title: "Sri Kalahasti & Kanipakam Divine Excursion",
        activities: [
          "Breakfast followed by drive to Kanipakam Sri Varasiddhi Vinayaka Swamy Temple.",
          "Afternoon pilgrimage to Sri Kalahastiswara Temple.",
          "Experience the sacred rituals in the sanctum of the Vayu Lingam.",
          "Return to hotel for a restful evening."
        ]
      },
      {
        day: 4,
        title: "Padmavathi Temple, Chandragiri Fort & Departure",
        activities: [
          "Morning visit to Goddess Padmavathi Ammavari Temple at Tiruchanur.",
          "Visit historical Chandragiri Raja Mahal Fort & museum (optional).",
          "Last-minute shopping for genuine Tirupati prasadam & brass idols.",
          "Departure drop at Railway Station / Airport."
        ]
      }
    ],
    idealFor: "Spiritual seekers, devout families, and temple heritage enthusiasts."
  }
];
