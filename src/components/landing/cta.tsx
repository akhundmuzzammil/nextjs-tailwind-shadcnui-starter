import { Button } from "@/components/ui/button"
import { GradientHeading } from "@/components/ui/gradient-heading"
import { GlassButton } from "@/components/ui/glass-button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl px-8 py-16 sm:px-16 sm:py-24">
          {/* Mesh gradient background */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-purple-500/40 dark:bg-purple-500/30 blur-[120px]" />
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-pink-500/40 dark:bg-pink-500/30 blur-[120px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-500/35 dark:bg-blue-500/25 blur-[120px]" />
          </div>

          {/* Glass layer */}
          <div className="absolute inset-0 glass rounded-3xl" />
          
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Ready to{" "}
              <span className="gradient-text">
                get started?
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of developers building beautiful products with our design system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="text-base min-w-[160px] group"
              >
                Start Building
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <GlassButton size="lg" className="text-base min-w-[160px]">
                View Docs
              </GlassButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
