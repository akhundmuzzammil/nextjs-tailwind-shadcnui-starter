import { GlassCard } from "@/components/ui/glass-card"
import { GradientHeading } from "@/components/ui/gradient-heading"
import { GlassButton } from "@/components/ui/glass-button"
import { CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code, Palette, Zap } from "lucide-react"

const useCases = [
  {
    title: "SaaS Applications",
    description: "Build beautiful dashboards and admin panels with pre-built components and layouts.",
    icon: Zap,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Marketing Sites",
    description: "Create stunning landing pages and marketing websites that convert visitors to customers.",
    icon: Palette,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Developer Tools",
    description: "Ship developer-focused products with clean UI and excellent documentation.",
    icon: Code,
    color: "from-orange-500 to-red-500",
  },
]

export function UseCases() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge className="mb-4">Use Cases</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Perfect for any{" "}
            <span className="gradient-text">
              web project
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Whether you're building a SaaS product, marketing site, or developer tool, our design system adapts to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {useCases.map((useCase) => {
            const Icon = useCase.icon
            return (
              <GlassCard
                key={useCase.title}
                hover
                className="group relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${useCase.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <CardContent className="p-8 relative z-10">
                  <div className={`inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${useCase.color} mb-6 text-white`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{useCase.title}</h3>
                  <p className="text-muted-foreground mb-6">{useCase.description}</p>
                  <Button variant="ghost" className="group/btn p-0 h-auto font-semibold">
                    See examples
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>
              </GlassCard>
            )
          })}
        </div>

        {/* CTA banner */}
        <div className="mt-16 relative">
          <GlassCard className="overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10" />
            <CardContent className="relative z-10 p-8 sm:p-12 text-center">
              <h3 className="text-2xl font-bold mb-3">Ready to start building?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Get started with our comprehensive documentation, examples, and component library.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">
                  Browse Components
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <GlassButton size="lg" variant="outline">
                  View Documentation
                </GlassButton>
              </div>
            </CardContent>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
