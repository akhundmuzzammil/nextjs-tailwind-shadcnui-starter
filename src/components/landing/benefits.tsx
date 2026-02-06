import { GlassCard } from "@/components/ui/glass-card"
import { GradientHeading } from "@/components/ui/gradient-heading"
import { CardContent } from "@/components/ui/card"
import { Check } from "lucide-react"

const benefits = [
  {
    title: "Save Development Time",
    description: "Pre-built components mean you can ship features 10x faster than building from scratch.",
    highlight: "10x faster",
  },
  {
    title: "Consistent Design Language",
    description: "Global theming ensures your entire application maintains a cohesive look and feel.",
    highlight: "Always consistent",
  },
  {
    title: "Production Ready",
    description: "Battle-tested components used by thousands of production applications worldwide.",
    highlight: "Battle-tested",
  },
  {
    title: "Built for Scale",
    description: "Optimized performance and architecture that grows with your application needs.",
    highlight: "Scales effortlessly",
  },
]

export function Benefits() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Why developers choose our{" "}
              <span className="gradient-text">
                design system
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Focus on building great products, not reinventing the wheel. Our design system handles the complexity so you don't have to.
            </p>
            
            <div className="space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="h-6 w-6 rounded-full bg-green-500/10 flex items-center justify-center">
                      <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Visual card */}
          <div className="relative">
            <GlassCard className="overflow-hidden">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="space-y-3 mb-4">
                    <div className="decorative-bar-1 w-3/4" />
                    <div className="decorative-bar-2 w-1/2" />
                    <div className="decorative-bar-3 w-5/6" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-24 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl" />
                    <div className="h-24 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-xl" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="h-3 bg-muted rounded-full w-full" />
                    <div className="h-3 bg-muted rounded-full w-4/5" />
                    <div className="h-3 bg-muted rounded-full w-3/5" />
                  </div>

                  <div className="flex gap-2">
                    <div className="h-10 flex-1 rounded-lg bg-primary/20 backdrop-blur-xl" />
                    <div className="h-10 flex-1 rounded-lg bg-secondary/20 backdrop-blur-xl" />
                  </div>
                </div>
              </CardContent>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  )
}
