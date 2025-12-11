import { Heart, Users, BookOpen, Utensils, Hammer, Music } from "lucide-react"

const opportunities = [
  {
    icon: Heart,
    title: "Spiritual Service",
    description: "Help organize prayers, meditations, and spiritual events",
    time: "Flexible",
    impact: "High",
  },
  {
    icon: BookOpen,
    title: "Educational Support",
    description: "Teach or assist in Pathshala classes for youth",
    time: "Weekly",
    impact: "High",
  },
  {
    icon: Utensils,
    title: "Community Meals",
    description: "Prepare and serve vegetarian meals at events",
    time: "As needed",
    impact: "Medium",
  },
  {
    icon: Hammer,
    title: "Facility Maintenance",
    description: "Help maintain and improve our temple facilities",
    time: "Monthly",
    impact: "Medium",
  },
  {
    icon: Users,
    title: "Event Coordination",
    description: "Plan and organize community events and celebrations",
    time: "Flexible",
    impact: "High",
  },
  {
    icon: Music,
    title: "Music & Arts",
    description: "Share your talents through bhajans and cultural programs",
    time: "Event-based",
    impact: "Medium",
  },
]

export default function VolunteerContent() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Volunteer & Serve</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join our volunteer program and make a difference through Seva (selfless service)
          </p>
        </div>

        {/* Why Volunteer */}
        <div className="bg-secondary/10 rounded-lg p-12 mb-16">
          <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Why Volunteer?</h2>
          <p className="text-muted-foreground mb-6">
            In Jain philosophy, Seva (service) is a fundamental practice of compassion and non-violence. By
            volunteering, you contribute to building a stronger community while growing spiritually. Whether you have an
            hour a month or want to become a regular volunteer, there's a meaningful role for you.
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>Support spiritual and educational initiatives</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>Build meaningful connections with community members</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>Practice the principle of Ahimsa through compassionate action</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>Develop leadership and organizational skills</span>
            </li>
          </ul>
        </div>

        {/* Volunteer Opportunities */}
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Volunteer Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opp, index) => {
              const Icon = opp.icon
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <Icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">{opp.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{opp.description}</p>

                  <div className="border-t border-border pt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time Commitment:</span>
                      <span className="font-semibold text-foreground">{opp.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Community Impact:</span>
                      <span className="font-semibold text-primary">{opp.impact}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* How to Join */}
        <div className="bg-primary text-primary-foreground rounded-lg p-12 text-center mb-16">
          <h2 className="text-3xl font-serif font-bold mb-4">How to Get Started</h2>
          <ol className="max-w-2xl mx-auto text-left space-y-4 mb-8">
            <li className="flex items-start gap-4">
              <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold">
                1
              </span>
              <div>
                <p className="font-semibold mb-1">Fill out the volunteer form</p>
                <p className="text-primary-foreground/90 text-sm">Tell us about your interests and availability</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold">
                2
              </span>
              <div>
                <p className="font-semibold mb-1">Schedule an orientation</p>
                <p className="text-primary-foreground/90 text-sm">Meet our team and learn about the role</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold">
                3
              </span>
              <div>
                <p className="font-semibold mb-1">Start volunteering</p>
                <p className="text-primary-foreground/90 text-sm">Begin your service journey with our community</p>
              </div>
            </li>
          </ol>

          <button className="px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-colors">
            Apply to Volunteer
          </button>
        </div>

        {/* Recognition */}
        <div className="text-center">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Volunteer Recognition</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            We recognize and celebrate our volunteers' contributions through annual appreciation events, service awards,
            and featured spotlights in our community newsletter.
          </p>
        </div>
      </div>
    </section>
  )
}
