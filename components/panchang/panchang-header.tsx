import { Calendar } from "lucide-react"

export default function PanchangHeader() {
  const today = new Date()
  const date = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <section className="py-12 bg-gradient-to-b from-muted/50 to-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-4">
          <Calendar className="w-6 h-6 text-primary" />
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Jain Panchang</h1>
        </div>
        <p className="text-lg text-muted-foreground mb-2">Spiritual Calendar & Festival Tracker</p>
        <p className="text-sm text-muted-foreground">{date}</p>
      </div>
    </section>
  )
}
