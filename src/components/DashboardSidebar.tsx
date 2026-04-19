"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Phone,
  History,
  Wallet,
  HelpCircle,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { authService } from "@/services/authService";
import { profileService } from "@/services/profileService";
import { useToast } from "@/hooks/use-toast";

export function DashboardSidebar() {
  const router = useRouter();
  const { toast } = useToast();
  const [balance, setBalance] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBalance();
  }, []);

  const loadBalance = async () => {
    try {
      const session = await authService.getCurrentSession();
      if (!session?.user) {
        router.push("/");
        return;
      }

      const userBalance = await profileService.getBalance(session.user.id);
      setBalance(Number(userBalance));
    } catch (error) {
      console.error("Error loading balance:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFunds = async () => {
    try {
      const session = await authService.getCurrentSession();
      if (!session?.user) return;

      // Add $10 for demo purposes
      await profileService.addFunds(session.user.id, 10);
      await loadBalance();
      
      toast({
        title: "Funds added!",
        description: "$10.00 has been added to your wallet.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add funds. Please try again.",
        variant: "destructive",
      });
    }
  };

  const navItems = [
    { href: "/dashboard", icon: Phone, label: "Get Number" },
    { href: "/dashboard/history", icon: History, label: "History" },
    { href: "/dashboard/support", icon: HelpCircle, label: "Support" },
  ];

  return (
    <aside className="w-64 border-r border-border bg-muted/30 p-6 space-y-6">
      <div>
        <h2 className="text-lg font-bold mb-4">Dashboard</h2>

        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-foreground/70">Balance</span>
              <Wallet className="h-4 w-4 text-primary" />
            </div>
            <p className="text-2xl font-bold mb-3">
              {loading ? "..." : `$${balance.toFixed(2)}`}
            </p>
            <Button
              size="sm"
              className="w-full"
              onClick={handleAddFunds}
            >
              <DollarSign className="h-3 w-3 mr-1" />
              Add $10
            </Button>
          </CardContent>
        </Card>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = router.pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent text-foreground/70 hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}