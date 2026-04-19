"use client";

import Link from "next/link";
import { useRouter } from "next/router";
import { Phone, History, DollarSign, HelpCircle, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Get Number", href: "/dashboard", icon: Phone },
  { name: "History", href: "/dashboard/history", icon: History },
  { name: "Add Funds", href: "/dashboard/funds", icon: DollarSign },
  { name: "Support", href: "/dashboard/support", icon: HelpCircle },
];

export function DashboardSidebar() {
  const router = useRouter();

  return (
    <aside className="w-64 border-r border-border bg-background h-screen sticky top-0">
      <div className="p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">DaisySMS</span>
        </Link>
      </div>
      
      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = router.pathname === item.href;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-white"
                  : "text-foreground/70 hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-0 w-full p-4 border-t border-border">
        <div className="bg-muted rounded-lg p-4">
          <p className="text-sm font-semibold text-foreground">Balance</p>
          <p className="text-2xl font-bold text-primary mt-1">$24.50</p>
          <Link
            href="/dashboard/funds"
            className="text-xs text-primary hover:underline mt-2 inline-block"
          >
            Add funds →
          </Link>
        </div>
      </div>
    </aside>
  );
}