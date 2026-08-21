export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  travellerType: string;
  rating: number;
  quote: string;
  packageTaken: string;
  avatarText: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Rameshwaram & Sunitha S.",
    location: "Bengaluru, Karnataka",
    travellerType: "Family with Senior Citizens",
    rating: 5,
    quote: "The entire Tirupati trip was planned perfectly. Traveling with my 76-year-old mother, we were anxious about queues and long walks. The TTD Yatra team coordinated everything from our hotel to the ghat road transfers and darshan assistance with immense care and dignity.",
    packageTaken: "3-Day Family Pilgrimage",
    avatarText: "RS"
  },
  {
    id: "test-2",
    name: "Venkata Krishna Rao",
    location: "Hyderabad, Telangana",
    travellerType: "Couple Pilgrimage",
    rating: 5,
    quote: "Very helpful team and excellent on-ground support throughout our pilgrimage. Their driver was extremely courteous and knowledgeable about all temple timings. We had zero stress from the moment we reached Renigunta airport until departure.",
    packageTaken: "2-Day Tirupati Darshan",
    avatarText: "VK"
  },
  {
    id: "test-3",
    name: "Ananya & Deepak Iyer",
    location: "Chennai, Tamil Nadu",
    travellerType: "Extended Family Group (8 Pax)",
    rating: 5,
    quote: "The itinerary was simple, comfortable, and well organized. The Innova Crysta was spotless, hotel was pure veg and very clean, and the visit to Sri Kalahasti and Padmavathi temple on the circuit was smooth. Highly recommended for peace of mind.",
    packageTaken: "4-Day Temple Circuit",
    avatarText: "AD"
  },
  {
    id: "test-4",
    name: "Dr. Arvind Kulkarni",
    location: "Pune, Maharashtra",
    travellerType: "Solo Devotee",
    rating: 5,
    quote: "Transparency was what stood out most. Clear package breakdown without hidden surcharges, polite coordination on WhatsApp, and punctual vehicle arrival. Truly a divine and calm experience.",
    packageTaken: "2-Day Tirupati Darshan",
    avatarText: "AK"
  }
];
