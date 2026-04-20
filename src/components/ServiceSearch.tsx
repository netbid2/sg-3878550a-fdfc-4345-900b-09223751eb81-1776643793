"use client";

import { useState } from "react";
import { Search, Mail, MessageCircle, Send, Flame, Camera, Facebook as FacebookIcon, ShoppingBag, Apple as AppleIcon, Film, Users, Github, Linkedin, Twitter, Phone, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { authService } from "@/services/authService";
import { numberService } from "@/services/numberService";
import { profileService } from "@/services/profileService";
import { useToast } from "@/hooks/use-toast";

const services = [
  { id: "google", name: "Google", price: 0.50, available: 25, icon: Mail, color: "text-red-500" },
  { id: "whatsapp", name: "WhatsApp", price: 0.75, available: 18, icon: MessageCircle, color: "text-green-500" },
  { id: "telegram", name: "Telegram", price: 0.45, available: 30, icon: Send, color: "text-blue-500" },
  { id: "tinder", name: "Tinder", price: 1.00, available: 12, icon: Flame, color: "text-pink-500" },
  { id: "instagram", name: "Instagram", price: 0.65, available: 20, icon: Camera, color: "text-purple-500" },
  { id: "facebook", name: "Facebook", price: 0.60, available: 22, icon: FacebookIcon, color: "text-blue-600" },
  { id: "amazon", name: "Amazon", price: 0.80, available: 15, icon: ShoppingBag, color: "text-orange-500" },
  { id: "apple", name: "Apple", price: 0.90, available: 10, icon: AppleIcon, color: "text-gray-700" },
  { id: "netflix", name: "Netflix", price: 0.85, available: 8, icon: Film, color: "text-red-600" },
  { id: "discord", name: "Discord", price: 0.55, available: 16, icon: Users, color: "text-indigo-500" },
  { id: "twitter", name: "Twitter/X", price: 0.70, available: 14, icon: Twitter, color: "text-sky-500" },
  { id: "github", name: "GitHub", price: 0.60, available: 12, icon: Github, color: "text-gray-800" },
  { id: "linkedin", name: "LinkedIn", price: 0.75, available: 10, icon: Linkedin, color: "text-blue-700" },
  { id: "uber", name: "Uber", price: 0.70, available: 9, icon: Phone, color: "text-black" },
  { id: "microsoft", name: "Microsoft", price: 0.65, available: 18, icon: Globe, color: "text-blue-500" },
];

interface ServiceSearchProps {
  onPurchase?: () => void;
}

export function ServiceSearch({ onPurchase }: ServiceSearchProps) {
  const [search, setSearch] = useState("");
  const [purchasing, setPurchasing] = useState<string | null>(null);
  const { toast } = useToast();

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase()) ||
    service.id.toLowerCase().includes(search.toLowerCase())
  );

  const handlePurchase = async (serviceId: string, serviceName: string, price: number) => {
    setPurchasing(serviceId);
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

      // Purchase number with service ID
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
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
        <Input
          placeholder="Search services (Google, WhatsApp, Amazon, Netflix...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 h-12 text-base"
        />
      </div>

      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredServices.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.id} 
                className="hover:shadow-lg transition-all hover:scale-[1.02] border-2 hover:border-primary/20"
              >
                <CardContent className="p-5">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-muted">
                          <IconComponent className={`h-5 w-5 ${service.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-base">{service.name}</h3>
                          <p className="text-xs text-foreground/60 mt-0.5">Service ID: {service.id}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-xs shrink-0">
                        {service.available} available
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t">
                      <span className="text-xl font-bold text-primary">
                        ${service.price.toFixed(2)}
                      </span>
                      <Button
                        size="sm"
                        onClick={() => handlePurchase(service.id, service.name, service.price)}
                        disabled={purchasing === service.id}
                        className="h-9 px-4"
                      >
                        {purchasing === service.id ? "Buying..." : "Get Number"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-muted/30 rounded-lg">
          <Search className="h-12 w-12 text-foreground/20 mx-auto mb-3" />
          <p className="text-foreground/60 font-medium">No services found matching "{search}"</p>
          <p className="text-sm text-foreground/40 mt-1">Try searching for Google, WhatsApp, Amazon, or Netflix</p>
        </div>
      )}

      {search === "" && (
        <div className="text-center pt-4">
          <p className="text-sm text-foreground/50">
            Showing {filteredServices.length} popular services • More services coming soon
          </p>
        </div>
      )}
    </div>
  );
}