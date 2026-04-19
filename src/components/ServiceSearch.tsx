"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const popularServices = [
  { name: "Google", price: "$0.50", icon: "🔍" },
  { name: "WhatsApp", price: "$0.75", icon: "💬" },
  { name: "Tinder", price: "$1.20", icon: "🔥" },
  { name: "Facebook", price: "$0.60", icon: "📘" },
  { name: "Instagram", price: "$0.80", icon: "📷" },
  { name: "Telegram", price: "$0.40", icon: "✈️" },
  { name: "Discord", price: "$0.55", icon: "💬" },
  { name: "Twitter", price: "$0.90", icon: "🐦" },
];

export function ServiceSearch() {
  const [search, setSearch] = useState("");

  const filteredServices = popularServices.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Get Virtual Number</h2>
        <p className="text-foreground/70">Search for a service to receive OTP verification</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/40" />
        <Input
          type="text"
          placeholder="Search services (Google, WhatsApp, Tinder...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 h-12 text-base"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredServices.map((service) => (
          <Card key={service.name} className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div className="text-3xl">{service.icon}</div>
              <Badge variant="secondary" className="text-xs">{service.price}</Badge>
            </div>
            <h3 className="font-semibold text-lg mb-1">{service.name}</h3>
            <p className="text-sm text-foreground/60 mb-3">USA Number</p>
            <Button className="w-full" size="sm">
              Get Number
            </Button>
          </Card>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <p className="text-foreground/60">No services found matching "{search}"</p>
        </div>
      )}
    </div>
  );
}