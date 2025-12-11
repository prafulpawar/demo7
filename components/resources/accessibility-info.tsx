import { Armchair as Wheelchair, Eye, Ear, Accessibility } from "lucide-react"

const accessibilityFeatures = [
  {
    icon: Wheelchair,
    title: "Wheelchair Accessible",
    description: "Main entrance and all facilities wheelchair accessible",
    details: [
      "Accessible parking available",
      "Ramps at all entrances",
      "Accessible washrooms",
      "Elevator access to all levels",
    ],
  },
  {
    icon: Eye,
    title: "Visual Accessibility",
    description: "Support for members with visual impairments",
    details: [
      "Large print materials available",
      "High-contrast signage",
      "Assistance available upon request",
      "Guide dog friendly",
    ],
  },
  {
    icon: Ear,
    title: "Hearing Accessibility",
    description: "Accommodations for deaf and hard of hearing members",
    details: [
      "ASL interpreter available upon request",
      "Assistive listening devices",
      "Captioned videos for services",
      "Email communication available",
    ],
  },
  {
    icon: Accessibility,
    title: "Mobility Support",
    description: "Various support services for mobility-challenged members",
    details: [
      "Comfortable seating with back support",
      "Rest areas throughout facility",
      "Accessible parking nearby",
      "Assistance with registration",
    ],
  },
]

export default function AccessibilityInfo() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">Accessibility & Support</h2>
        <p className="text-muted-foreground mb-12">
          We are committed to ensuring everyone in our community can fully participate in all activities
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {accessibilityFeatures.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div key={idx} className="bg-muted rounded-lg border border-border p-6">
                <Icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIdx) => (
                    <li key={detailIdx} className="text-xs text-muted-foreground flex gap-2">
                      <span className="text-primary">✓</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Support Contact */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20 p-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Need Special Accommodations?</h3>
          <p className="text-muted-foreground mb-6">
            Please let us know how we can better serve you. We&apos;re here to ensure everyone feels welcomed and
            supported.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+14165551234"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors text-center"
            >
              Call Us
            </a>
            <a
              href="mailto:accessibility@jainsangh.ca"
              className="px-6 py-3 border-2 border-primary text-primary rounded-lg font-medium hover:bg-primary/5 transition-colors text-center"
            >
              Email Accessibility Coordinator
            </a>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-foreground mb-6">Additional Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-background rounded-lg border border-border p-6">
              <h4 className="font-semibold text-foreground mb-3">Transportation</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• GO Transit accessibility information</li>
                <li>• Taxi service discounts available</li>
                <li>• Ride-share compatible location</li>
                <li>• Accessible parking for 10 vehicles</li>
              </ul>
            </div>

            <div className="bg-background rounded-lg border border-border p-6">
              <h4 className="font-semibold text-foreground mb-3">In-Person Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Volunteer guides available</li>
                <li>• One-on-one orientation offered</li>
                <li>• Childcare facilities available</li>
                <li>• Senior support programs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
