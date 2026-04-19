"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Shield, MessageSquare, CheckCircle2 } from "lucide-react";
import { authService } from "@/services/authService";
import { AuthModal } from "./AuthModal";

export function Hero() {
  const [user, setUser] = useState<any>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const session = await authService.getCurrentSession();
    setUser(session?.user || null);
  };

  const handleGetStarted = () => {
    if (user) {
      window.location.href = "/dashboard";
    } else {
      setShowAuthModal(true);
    }
  };

  return (
    <>
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-8">
            <Badge variant="outline" className="border-primary/20 text-primary">
              Trusted by 50,000+ users
            </Badge>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              USA Virtual Numbers
              <span className="text-primary block mt-2">for Instant OTP</span>
            </h1>

            <p className="text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
              Receive SMS verification codes instantly. Perfect for Google, WhatsApp, Tinder, and 100+ other services. Fast, reliable, and affordable.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="text-base px-8" onClick={handleGetStarted}>
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8">
                View Pricing
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-6 pt-8 text-sm text-foreground/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>Instant delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <span>100% privacy</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                <span>USA numbers only</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={checkUser}
      />
    </>
  );
}