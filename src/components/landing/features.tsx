import { FeatureCard } from "@/components/ui/feature-card"
import { GradientHeading } from "@/components/ui/gradient-heading"
import {
  Zap,
  Palette,
  Code2,
  Shield,
  Smartphone,
  Globe,
} from "lucide-react"

const features = [
  {
    name: "Lightning Fast",
    description: "Built on Next.js for optimal performance and instant page loads.",
    icon: Zap,
  },
  {
    name: "Themeable",
    description: "Full light/dark mode with customizable design tokens and CSS variables.",
    icon: Palette,
  },
  {
    name: "Developer First",
    description: "Clean code architecture with TypeScript and modern React patterns.",
    icon: Code2,
  },
  {
    name: "Secure by Default",
    description: "Built with security best practices and regular dependency updates.",
    icon: Shield,
  },
  {
    name: "Mobile Optimized",
    description: "Fully responsive design that works beautifully on any device.",
    icon: Smartphone,
  },
  {
    name: "Accessible",
    description: "WCAG compliant components with keyboard navigation and screen reader support.",
    icon: Globe,
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Everything you need to{" "}
            <span className="gradient-text">
              ship fast
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A complete design system with all the tools and components you need.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.name}
              icon={feature.icon}
              title={feature.name}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
