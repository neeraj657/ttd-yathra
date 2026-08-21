export interface DestinationItem {
  id: string;
  name: string;
  category: "Tirumala Hills" | "Tirupati Valley" | "Sacred Circuit";
  distance: string;
  tagline: string;
  description: string;
  significance: string;
  image: string;
  timings: string;
}

export const destinationsData: DestinationItem[] = [
  {
    id: "dest-1",
    name: "Sri Venkateswara Temple, Tirumala",
    category: "Tirumala Hills",
    distance: "22 km uphill from Tirupati",
    tagline: "The supreme abode of Kaliyuga Varada Lord Balaji",
    description: "Nestled atop the seven sacred peaks of Seshachalam hills, the gold-gilded Ananda Nilayam vimana is one of the most revered and spiritually potent shrines in the world.",
    significance: "Worshipped as Kaliyuga Vaikuntam where Lord Vishnu manifested to protect and bless devotees.",
    image: "https://images.unsplash.com/photo-1609766857329-873b88b779ec?auto=format&fit=crop&w=1200&q=80",
    timings: "Open 03:00 AM - 11:30 PM (TTD slots apply)"
  },
  {
    id: "dest-2",
    name: "Sri Padmavathi Ammavari Temple",
    category: "Tirupati Valley",
    distance: "5 km from Tirupati Center",
    tagline: "The divine shrine of Goddess Padmavathi in Tiruchanur",
    description: "According to tradition, a pilgrimage to Tirumala is complete only after seeking the compassionate blessings of Goddess Lakshmi incarnated as Padmavathi Ammavaru in the golden lotus pond.",
    significance: "Blesses devotees with auspiciousness, prosperity, peace, and domestic harmony.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    timings: "05:00 AM - 09:00 PM"
  },
  {
    id: "dest-3",
    name: "Kapila Theertham",
    category: "Tirupati Valley",
    distance: "3 km from Alipiri Foot",
    tagline: "The ancient cave temple and cascading holy waterfall",
    description: "Located right at the foot of the Tirumala hill range, this sacred Shiva shrine is renowned for its natural mountain waterfall where Sage Kapila Muni performed intense penance.",
    significance: "The only temple dedicated to Lord Shiva situated in the sacred perimeter of Tirupati hills.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
    timings: "05:30 AM - 08:00 PM"
  },
  {
    id: "dest-4",
    name: "Sri Govindaraja Swamy Temple",
    category: "Tirupati Valley",
    distance: "In the heart of Tirupati Town",
    tagline: "12th-century grand temple dedicated by Saint Ramanujacharya",
    description: "With an imposing 7-tier gopuram towering over the historic quarters of Tirupati, this consecrated shrine houses the reclining posture of Lord Govindaraja Swamy, elder brother of Lord Venkateswara.",
    significance: "A masterpiece of Dravidian and Vijayanagara temple architecture and devotion.",
    image: "https://images.unsplash.com/photo-1599818816933-4f96409890a3?auto=format&fit=crop&w=1200&q=80",
    timings: "05:00 AM - 09:30 PM"
  },
  {
    id: "dest-5",
    name: "Akasa Ganga & Papavinasam",
    category: "Tirumala Hills",
    distance: "5 km from Tirumala Main Temple",
    tagline: "Sacred mountain springs and holy bathing theerthams",
    description: "Perennial holy springs in the dense verdant forest hills of Tirumala. The holy water from Akasa Ganga is carried daily to the sanctum for the sacred Abhishekam of Lord Venkateswara.",
    significance: "Bathing in Papavinasam is traditionally believed to cleanse sins and bestow inner tranquility.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    timings: "06:00 AM - 06:00 PM"
  },
  {
    id: "dest-6",
    name: "Sri Kalahasteeswara Temple",
    category: "Sacred Circuit",
    distance: "38 km from Tirupati",
    tagline: "The historic Vayu Lingam & Rahu-Ketu Parikara Kshetram",
    description: "Standing on the banks of the Swarnamukhi River, Sri Kalahasti is one of the Pancha Bhoota Sthalams representing the Air element. Famous worldwide for Rahu-Ketu Sarpa Dosha Nivarana pujas.",
    significance: "One of the greatest Shaivite pilgrimage shrines celebrated for ancient architectural grandeur.",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
    timings: "06:00 AM - 09:00 PM"
  }
];
