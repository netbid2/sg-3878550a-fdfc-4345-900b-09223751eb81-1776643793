import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const services = [
  { name: "Google", price: "$0.50", popular: true, icon: "🔍" },
  { name: "WhatsApp", price: "$0.80", popular: true, icon: "💬" },
  { name: "Tinder", price: "$0.60", popular: true, icon: "🔥" },
  { name: "Facebook", price: "$0.70", popular: false, icon: "📘" },
  { name: "Instagram", price: "$0.65", popular: false, icon: "📷" },
  { name: "Telegram", price: "$0.55", popular: false, icon: "✈️" },
  { name: "Twitter", price: "$0.75", popular: false, icon: "🐦" },
  { name: "Discord", price: "$0.60", popular: false, icon: "🎮" },
];

export function PricingTable() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-foreground/70">
            Pay only for what you use. No subscriptions, no hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card 
              key={service.name} 
              className="relative hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border"
            >
              {service.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white">
                  Popular
                </Badge>
              )}
              <CardHeader className="pb-4">
                <div className="text-4xl mb-3">{service.icon}</div>
                <CardTitle className="text-xl">{service.name}</CardTitle>
                <CardDescription>OTP Verification</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-primary">{service.price}</div>
                  <div className="text-sm text-foreground/60">per number</div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Get Number
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-foreground/60 mb-4">Need a different service?</p>
          <Button variant="outline" size="lg">
            View All 100+ Services
          </Button>
        </div>
      </div>
    </section>
  );
}