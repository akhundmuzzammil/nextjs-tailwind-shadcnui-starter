import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GradientHeading } from "@/components/ui/gradient-heading"
import { Check } from "lucide-react"

const pricing = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for side projects and learning",
    badge: null,
    features: [
      "All UI components",
      "Light & dark mode",
      "Basic documentation",
      "Community support",
      "MIT License",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$49",
    description: "Best for professional developers and teams",
    badge: "Most Popular",
    features: [
      "Everything in Starter",
      "Advanced components",
      "Priority support",
      "Private Discord access",
      "Commercial license",
      "Lifetime updates",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations with advanced needs",
    badge: null,
    features: [
      "Everything in Professional",
      "Custom components",
      "Dedicated support",
      "SLA guarantee",
      "Training & onboarding",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Simple,{" "}
            <span className="gradient-text">
              transparent
            </span>{" "}
            pricing
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose the plan that's right for you. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6 max-w-7xl mx-auto">
          {pricing.map((plan) => (
            <Card
              key={plan.name}
              className={`relative flex flex-col backdrop-blur-xl transition-all ${
                plan.highlighted
                  ? "border-primary shadow-xl scale-105 lg:scale-110 bg-background/60 dark:bg-background/50"
                  : "border-border bg-background/40 dark:bg-background/30 hover:bg-background/60 dark:hover:bg-background/50"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-3 py-1">
                    {plan.badge}
                  </Badge>
                </div>
              )}
              <CardHeader className="text-center p-6 pb-4">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  {plan.price !== "Custom" && (
                    <span className="text-muted-foreground">/month</span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col p-6 pt-4">
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                  size="lg"
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-12">
          All plans include a 14-day money-back guarantee. No questions asked.
        </p>
      </div>
    </section>
  )
}
