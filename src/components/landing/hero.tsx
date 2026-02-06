import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GradientHeading } from "@/components/ui/gradient-heading"
import { GlassButton } from "@/components/ui/glass-button"
import { ArrowRight, Sparkles, Github, Twitter } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Announcement badge with glass effect */}
          <div className="mb-8 inline-flex animate-fade-in">
            <Badge className="gap-2 px-4 py-2 text-sm glass-hover border-primary/30 bg-primary/10 dark:bg-primary/20 text-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="hidden sm:inline font-medium">Introducing our new design system</span>
              <span className="sm:hidden font-medium">New design system</span>
              <ArrowRight className="h-3 w-3 text-primary" />
            </Badge>
          </div>

          {/* Main heading with gradient animation */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl animate-fade-in-up">
            Build{" "}
            <span className="gradient-text">
              beautiful
            </span>{" "}
            products faster
          </h1>

          {/* Description */}
          <p className="mb-10 text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            A comprehensive design system built with Tailwind CSS and shadcn/ui.
            Ship faster with pre-built components and global theming.
          </p>

          {/* CTA buttons with glass effect */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-200">
            <Button size="lg" className="text-base min-w-[160px] group backdrop-blur-xl bg-primary/90 hover:bg-primary">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="text-base min-w-[160px] glass-card-hover">
              View Components
            </Button>
          </div>

          {/* Social proof with glass card */}
          <div className="mt-12 flex flex-col items-center gap-4 animate-fade-in-up animation-delay-300">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-10 w-10 rounded-full border-2 border-background"
                  style={{ backgroundColor: `hsl(${i * 70}, 70%, 70%)` }}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground glass-card px-4 py-2 rounded-full">
              Trusted by <span className="font-semibold text-foreground">5,000+</span> developers
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
