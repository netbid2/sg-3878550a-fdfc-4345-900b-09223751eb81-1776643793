import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { PricingTable } from "@/components/PricingTable";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";

export default function Home() {
  return (
    <>
      <SEO 
        title="DaisySMS.us - USA Virtual Numbers for Instant OTP Verification"
        description="Get USA virtual phone numbers instantly for SMS verification. Perfect for Google, WhatsApp, Tinder, and 100+ services. Fast, reliable, and affordable."
      />
      <div className="min-h-screen bg-white">
        <Navigation />
        <main>
          <Hero />
          <PricingTable />
        </main>
        <Footer />
      </div>
    </>
  );
}