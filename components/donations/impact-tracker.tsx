import { TrendingUp } from "lucide-react"

const impactStats = [
  {
    title: "Temple Maintained",
    value: "100%",
    description: "Regular maintenance & repairs completed",
    category: "Dev Dravya",
  },
  {
    title: "Youth Educated",
    value: "250+",
    description: "Students enrolled in Pathshala programs",
    category: "Pathshala",
  },
  {
    title: "Animals Cared For",
    value: "500+",
    description: "Animals supported through sanctuary",
    category: "Jivdaya",
  },
  {
    title: "Community Events",
    value: "24/year",
    description: "Spiritual events and celebrations",
    category: "Sadharan Khata",
  },
]

export default function ImpactTracker() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">Our Community Impact</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Together, we&apos;re building a vibrant Jain community that practices compassion and serves all beings
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactStats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-muted/30 rounded-lg border border-border p-6 text-center hover:shadow-md transition-shadow"
            >
              <div className="text-3xl font-serif font-bold text-primary mb-2">{stat.value}</div>
              <h3 className="font-semibold text-foreground mb-1">{stat.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{stat.description}</p>
              <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded-full">
                {stat.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
