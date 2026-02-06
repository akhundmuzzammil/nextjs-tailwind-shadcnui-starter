import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is this design system free to use?",
    answer: "Yes! The Starter plan is completely free and includes all core components, light/dark mode, and basic documentation. It's perfect for personal projects and learning. For commercial projects and advanced features, check out our Professional and Enterprise plans.",
  },
  {
    question: "How does the global theming system work?",
    answer: "All design tokens (colors, spacing, typography, etc.) are defined as CSS variables in a single file. When you change a value in globals.css, it automatically updates across your entire application. This makes maintaining design consistency incredibly easy.",
  },
  {
    question: "Can I customize the components?",
    answer: "Absolutely! All components are built with Tailwind CSS and are fully customizable. You can override styles, add new variants, or extend components to fit your exact needs. The code is yours to modify however you like.",
  },
  {
    question: "Does it work with existing Next.js projects?",
    answer: "Yes! You can integrate this design system into any existing Next.js project. Simply install the dependencies, copy the components you need, and start using them. The setup is straightforward and well-documented.",
  },
  {
    question: "What about TypeScript support?",
    answer: "Full TypeScript support is included out of the box. All components are written in TypeScript with proper type definitions, giving you excellent autocomplete and type safety throughout your development experience.",
  },
  {
    question: "How do I implement dark mode?",
    answer: "Dark mode is built-in using next-themes. The theme toggle component is included and ready to use. Theme preferences are automatically saved to localStorage and persist across sessions. No additional configuration needed.",
  },
  {
    question: "Are the components accessible?",
    answer: "Yes! All components are built on Radix UI primitives, which provide excellent accessibility out of the box. They include proper ARIA attributes, keyboard navigation, and screen reader support, meeting WCAG 2.1 standards.",
  },
  {
    question: "What kind of support do you offer?",
    answer: "The Starter plan includes community support through our public forums. Professional plan users get priority email support and access to our private Discord community. Enterprise customers receive dedicated support with guaranteed response times.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Frequently asked questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about our design system.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mx-auto max-w-3xl mt-12 p-6 rounded-2xl bg-muted/50 border border-border">
          <p className="text-center text-sm text-muted-foreground">
            Still have questions?{" "}
            <a href="#contact" className="font-medium text-foreground hover:underline">
              Contact our team
            </a>{" "}
            and we'll be happy to help.
          </p>
        </div>
      </div>
    </section>
  )
}
