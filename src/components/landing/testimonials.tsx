import { TestimonialCard } from "@/components/ui/testimonial-card"
import { GradientHeading } from "@/components/ui/gradient-heading"

const testimonials = [
  {
    id: 1,
    content: "This design system has transformed how we build products. The global theming makes it so easy to maintain consistency across our entire app.",
    author: "Sarah Chen",
    role: "Lead Designer at TechCorp",
    avatar: "SC",
    rating: 5,
  },
  {
    id: 2,
    content: "The shadcn/ui components are incredibly well-crafted. We've cut our development time in half since adopting this approach.",
    author: "Michael Rodriguez",
    role: "Senior Developer at StartupXYZ",
    avatar: "MR",
    rating: 5,
  },
  {
    id: 3,
    content: "Finally, a design system that actually makes sense! The documentation is clear, and the global token system is brilliant.",
    author: "Emily Watson",
    role: "Product Manager at InnovateLabs",
    avatar: "EW",
    rating: 5,
  },
  {
    id: 4,
    content: "The light/dark mode implementation is flawless. Our users love the seamless theme switching experience.",
    author: "James Kim",
    role: "Frontend Architect at DevStudio",
    avatar: "JK",
    rating: 5,
  },
  {
    id: 5,
    content: "Best decision we made was switching to this system. Clean code, great performance, and amazing developer experience.",
    author: "Olivia Martinez",
    role: "CTO at BuildFast",
    avatar: "OM",
    rating: 5,
  },
  {
    id: 6,
    content: "The accessibility features built-in from the start saved us countless hours. Highly recommend to any serious team.",
    author: "David Thompson",
    role: "Engineering Lead at AccessTech",
    avatar: "DT",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Loved by{" "}
            <span className="gradient-text">
              developers
            </span>{" "}
            and designers
          </h2>
          <p className="text-lg text-muted-foreground">
            See what our community has to say about building with our design system.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              content={testimonial.content}
              author={testimonial.author}
              role={testimonial.role}
              avatar={testimonial.avatar}
              rating={testimonial.rating}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
