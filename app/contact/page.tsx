import React, { Suspense } from "react";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact & Helpline | TTD Yatra Tirupati",
  description: "Get in touch with our Tirupati yatra coordinators. 24/7 devotee helpline, Alipiri local office, custom group requests and darshan assistance.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-white">
        <Suspense fallback={<div className="py-24 text-center">Loading contact form...</div>}>
          <ContactForm />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
