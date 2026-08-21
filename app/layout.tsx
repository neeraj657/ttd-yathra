import type { Metadata } from "next";
import { Playfair_Display, Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TTD Yatra | Premium Tirupati Pilgrimage & Travel Planning",
  description:
    "Plan a peaceful and comfortable Tirupati pilgrimage with TTD Yatra. Explore stays, transportation, darshan guidance, sightseeing and personalized Tirupati travel packages.",
  keywords: [
    "Tirupati Yatra",
    "Tirumala Darshan Package",
    "Tirupati Car Rental",
    "Tirupati Family Pilgrimage",
    "Tirupati Balaji Darshan",
    "TTD Pilgrimage Planning",
    "Sri Venkateswara Temple Travel",
  ],
  authors: [{ name: "TTD Yatra" }],
  openGraph: {
    title: "TTD Yatra | Premium Tirupati Pilgrimage & Travel Planning",
    description:
      "Plan a peaceful and comfortable Tirupati pilgrimage with trusted local assistance, premium stays, transportation, and personalized travel support.",
    url: "https://ttdyatra.com",
    siteName: "TTD Yatra",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TTD Yatra | Premium Tirupati Pilgrimage & Travel Planning",
    description:
      "Thoughtfully planned Tirupati pilgrimages with luxury stays, verified transport, and darshan guidance.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cinzel.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1E1B18] antialiased selection:bg-[#C98A2C]/20 selection:text-[#75141D]">
        {children}
      </body>
    </html>
  );
}
