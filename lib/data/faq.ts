export interface FAQItem {
  id: string;
  category: "General" | "Darshan & Stays" | "Transport & Seniors" | "Booking";
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    id: "faq-1",
    category: "General",
    question: "How do I plan a Tirupati Yatra with TTD Yatra?",
    answer: "Planning is simple! Choose one of our pre-designed packages (2-Day, 3-Day, or 4-Day) or submit an enquiry with your preferred travel dates, number of pilgrims, and requirements. Our dedicated Yatra coordinator will call you back within 30 minutes with a customized itinerary and clear pricing quote."
  },
  {
    id: "faq-2",
    category: "Darshan & Stays",
    question: "Do you provide hotel accommodation in Tirupati?",
    answer: "Yes, all our packages include pre-verified 3-star, 4-star, or luxury boutique accommodations in Tirupati with sanitized rooms, modern amenities, pure vegetarian South Indian breakfast, and quiet surroundings conducive to prayer and rest."
  },
  {
    id: "faq-3",
    category: "Transport & Seniors",
    question: "Do you arrange dedicated local transportation?",
    answer: "Absolutely. We provide private AC sedans, Innova Crystas, and luxury Tempo Travellers with experienced drivers who have extensive driving experience on the Tirumala Ghat roads and deep knowledge of all local temple routes and timings."
  },
  {
    id: "faq-4",
    category: "Transport & Seniors",
    question: "Can you help families with senior citizens and infants?",
    answer: "Yes, senior citizen comfort is our top priority. We plan unhurried itineraries, arrange ground-floor or elevator-accessible rooms, provide guidance on TTD Senior Citizen / Infant special entry tokens, advise on battery vehicle routes at Tirumala, and can arrange wheelchair assistance upon prior request."
  },
  {
    id: "faq-5",
    category: "Booking",
    question: "Can I customize a package for my family's needs?",
    answer: "Yes! Every family is unique. We can customize hotel star categories, add excursions to Sri Kalahasti, Kanipakam, Golden Temple Vellore, adjust pickup/drop points (Renigunta Airport, Tirupati Station, or Chennai/Bengaluru), and tailor the pace to your requirements."
  },
  {
    id: "faq-6",
    category: "General",
    question: "How early should I plan my Tirupati trip?",
    answer: "We recommend planning at least 3 to 6 weeks in advance. TTD releases Special Entry Darshan (SED) quotas online on specific dates every month. Planning early allows us to help align your accommodation, transit, and darshan window seamlessly."
  },
  {
    id: "faq-7",
    category: "Darshan & Stays",
    question: "Do you provide sightseeing options around Tirupati?",
    answer: "Yes, our packages and custom plans include visits to Sri Padmavathi Ammavari Temple (Tiruchanur), Sri Kapila Theertham, Sri Govindaraja Swamy Temple, Akasa Ganga, Papavinasam, Silathoranam, Sri Kalahasteeswara Temple, and Kanipakam Vinayaka Temple."
  },
  {
    id: "faq-8",
    category: "Booking",
    question: "How can I request a quote or speak with a coordinator?",
    answer: "You can fill out the simple enquiry form on our website, click 'Plan My Yatra', or directly call or WhatsApp our helpline at +91 94400 12345. We provide transparent upfront quotes with zero hidden surcharges."
  }
];
