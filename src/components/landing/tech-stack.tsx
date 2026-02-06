import { GlassCard } from "@/components/ui/glass-card"
import { GradientHeading } from "@/components/ui/gradient-heading"
import { CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const integrations = [
  { name: "React", logo: "⚛️" },
  { name: "Next.js", logo: "▲" },
  { name: "TypeScript", logo: "TS" },
  { name: "Tailwind", logo: "🎨" },
  { name: "Radix UI", logo: "R" },
  { name: "Vercel", logo: "▲" },
  { name: "Figma", logo: "F" },
  { name: "GitHub", logo: "G" },
]

const techStack = [
  {
    category: "Frontend",
    tools: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Components",
    tools: ["shadcn/ui", "Radix UI", "Lucide Icons", "React Hook Form"],
  },
  {
    category: "Tooling",
    tools: ["ESLint", "Prettier", "Turbopack", "PostCSS"],
  },
]

export function TechStack() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Built with the{" "}
            <span className="gradient-text">
              best tools
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Modern tech stack chosen for performance, developer experience, and long-term maintainability.
          </p>
        </div>

        {/* Integration logos */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {integrations.map((integration) => (
            <GlassCard
              key={integration.name}
              hover
              className="hover:scale-105"
            >
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-2">{integration.logo}</div>
                <p className="text-sm font-medium">{integration.name}</p>
              </CardContent>
            </GlassCard>
          ))}
        </div>

        {/* Tech stack details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {techStack.map((stack) => (
            <GlassCard
              key={stack.category}
            >
              <CardContent className="p-6">
                <Badge className="mb-4">{stack.category}</Badge>
                <ul className="space-y-2">
                  {stack.tools.map((tool) => (
                    <li key={tool} className="text-sm text-muted-foreground flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {tool}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
