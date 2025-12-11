import Link from "next/link"
import { BookOpen, Users, Heart, Home, Gift, Calendar } from "lucide-react"

const features = [
  {
    icon: Calendar,
    title: "Jain Panchang",
    description: "Track tithi, lunar dates, and important festivals with our comprehensive spiritual calendar.",
    href: "/calendar",
    color: "text-red-600",
  },
  {
    icon: BookOpen,
    title: "Pathshala",
    description: "Sunday school education for youth with resources, sutras, and spiritual guidance.",
    href: "/pathshala",
    color: "text-yellow-600",
  },
  {
    icon: Users,
    title: "Community Directory",
    description: "Connect with fellow Sadharmiks, business services, and community support.",
    href: "/directory",
    color: "text-green-600",
  },
  {
    icon: Heart,
    title: "Jivdaya Initiative",
    description: "Animal welfare and compassionate living programs reflecting Jain values.",
    href: "/jivdaya",
    color: "text-blue-600",
  },
  {
    icon: Gift,
    title: "Donations & Seva",
    description: "Support temple maintenance, community programs, and charitable causes.",
    href: "/donations",
    color: "text-purple-600",
  },
  {
    icon: Home,
    title: "Facility Rentals",
    description: "Book our community hall for private pujas, events, and gatherings.",
    href: "/facilities",
    color: "text-orange-600",
  },
]

export default function FeaturesGrid() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Our Community Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the diverse programs and services we offer to nurture spiritual growth and community engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Link
                key={feature.href}
                href={feature.href}
                className="group bg-background rounded-lg p-6 border border-border hover:border-primary/50 hover:shadow-md transition-all duration-300"
              >
                <div
                  className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors`}
                >
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-4 group-hover:gap-2 transition-all">
                  Learn More
                  <span>→</span>
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
