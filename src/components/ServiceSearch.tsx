"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { authService } from "@/services/authService";
import { numberService } from "@/services/numberService";
import { profileService } from "@/services/profileService";
import { useToast } from "@/hooks/use-toast";

const services = [
  { name: "Google", price: 0.50, available: 25 },
  { name: "WhatsApp", price: 0.75, available: 18 },
  { name: "Tinder", price: 1.00, available: 12 },
  { name: "Facebook", price: 0.60, available: 22 },
  { name: "Instagram", price: 0.65, available: 20 },
  { name: "Telegram", price: 0.45, available: 30 },
  { name: "Discord", price: 0.55, available: 15 },
  { name: "Twitter", price: 0.70, available: 16 },
];

interface ServiceSearchProps {
  onPurchase?: () => void;
}

export function ServiceSearch({ onPurchase }: ServiceSearchProps) {
  const [search, setSearch] = useState("");
  const [purchasing, setPurchasing] = useState<string | null>(null);
  const { toast } = useToast();

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  const handlePurchase = async (serviceName: string, price: number) => {
    setPurchasing(serviceName);
    try {
      const session = await authService.getCurrentSession();
      if (!session?.user) {
        toast({
          title: "Authentication required",
          description: "Please sign in to purchase numbers.",
          variant: "destructive",
        });
        return;
      }

      // Check balance
      const balance = await profileService.getBalance(session.user.id);
      if (Number(balance) < price) {
        toast({
          title: "Insufficient balance",
          description: `You need $${price.toFixed(2)} but have $${Number(balance).toFixed(2)}. Please add funds.`,
          variant: "destructive",
        });
        return;
      }

      // Generate random phone number
      const phoneNumber = `+1${Math.floor(2000000000 + Math.random() * 8000000000)}`;

      // Purchase number
      await numberService.purchaseNumber(
        session.user.id,
        serviceName,
        phoneNumber,
        price
      );

      toast({
        title: "Number purchased!",
        description: `${serviceName} number activated. Check Active Numbers below.`,
      });

      onPurchase?.();
    } catch (error) {
      toast({
        title: "Purchase failed",
        description: error instanceof Error ? error.message : "Failed to purchase number",
        variant: "destructive",
      });
    } finally {
      setPurchasing(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
        <Input
          placeholder="Search services (Google, WhatsApp, Tinder...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredServices.map((service) => (
            <Card key={service.name} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold">{service.name}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {service.available} available
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">
                      ${service.price.toFixed(2)}
                    </span>
                    <Button
                      size="sm"
                      onClick={() => handlePurchase(service.name, service.price)}
                      disabled={purchasing === service.name}
                    >
                      {purchasing === service.name ? "Buying..." : "Get Number"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-foreground/60">No services found matching "{search}"</p>
        </div>
      )}
    </div>
  );
}