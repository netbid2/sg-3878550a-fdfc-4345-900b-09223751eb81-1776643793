"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

export function Navigation() {
  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">DaisySMS.us</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
              Dashboard
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Link href="#" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
              API
            </Link>
            <Button asChild>
              <Link href="/dashboard">Get Started</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}