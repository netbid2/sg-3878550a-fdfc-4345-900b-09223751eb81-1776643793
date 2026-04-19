"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import { MessageSquare, LogOut } from "lucide-react";
import { authService } from "@/services/authService";
import { AuthModal } from "./AuthModal";
import { useToast } from "@/hooks/use-toast";

export function Navigation() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const session = await authService.getCurrentSession();
    setUser(session?.user || null);
  };

  const handleSignOut = async () => {
    await authService.signOut();
    setUser(null);
    toast({
      title: "Signed out",
      description: "You have been signed out successfully.",
    });
    router.push("/");
  };

  return (
    <>
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <MessageSquare className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">DaisySMS.us</span>
            </Link>

            <div className="flex items-center gap-6">
              {user && (
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
                >
                  Dashboard
                </Link>
              )}
              <Link
                href="#pricing"
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="#"
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
              >
                API
              </Link>

              {user ? (
                <Button variant="outline" onClick={handleSignOut}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              ) : (
                <Button onClick={() => setShowAuthModal(true)}>
                  Get Started
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={checkUser}
      />
    </>
  );
}