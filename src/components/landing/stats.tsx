import { TrendingUp, Users, Globe, Zap } from "lucide-react"

const stats = [
  { id: 1, name: "Active Users", value: "50K+", icon: Users },
  { id: 2, name: "Countries", value: "120+", icon: Globe },
  { id: 3, name: "Uptime", value: "99.9%", icon: Zap },
  { id: 4, name: "Growth Rate", value: "250%", icon: TrendingUp },
]

export function Stats() {
  return (
    <section className="py-16 sm:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Trusted by{" "}
            <span className="gradient-stats">
              thousands
            </span>{" "}
            worldwide
          </h2>
          <p className="text-lg text-muted-foreground">
            Join the growing community of developers who ship faster with our platform.
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.id}
                className="flex flex-col items-center text-center group"
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl glass-card-hover text-primary transition-all group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </div>
                <dt className="text-base text-muted-foreground mb-2">{stat.name}</dt>
                <dd className="text-4xl font-bold tracking-tight">{stat.value}</dd>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
