const fastingDays = [
  {
    title: "Ashtami (8th Day)",
    description: "Sacred fasting day observed twice monthly",
    frequency: "Twice monthly",
    color: "bg-yellow-50 dark:bg-yellow-950/30 border-yellow-300",
    icon: "🌙",
  },
  {
    title: "Chaudas (14th Day)",
    description: "Day before full/new moon - good for fasting",
    frequency: "Twice monthly",
    color: "bg-purple-50 dark:bg-purple-950/30 border-purple-300",
    icon: "◆",
  },
  {
    title: "Pancham (5th Day)",
    description: "Important spiritual observance day",
    frequency: "Twice monthly",
    color: "bg-orange-50 dark:bg-orange-950/30 border-orange-300",
    icon: "✦",
  },
  {
    title: "Bij (New Moon)",
    description: "Auspicious day for new spiritual practices",
    frequency: "Monthly",
    color: "bg-slate-50 dark:bg-slate-950/30 border-slate-300",
    icon: "●",
  },
]

export default function FestivalMarkers() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">Important Fasting Days</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {fastingDays.map((day, idx) => (
            <div key={idx} className={`p-6 rounded-lg border-2 ${day.color} hover:shadow-md transition-shadow`}>
              <div className="text-3xl mb-3">{day.icon}</div>
              <h3 className="font-semibold text-foreground mb-2">{day.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">{day.description}</p>
              <p className="text-xs font-medium text-primary">{day.frequency}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-muted/50 rounded-lg p-8 border border-border">
          <h3 className="font-semibold text-foreground mb-4">Fasting Guidelines</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Fasting helps purify the soul and strengthen spiritual discipline</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Upvasa (fasting) should be done with right intention and understanding, not mere abstention</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Consult with spiritual guides for personalized guidance on fasting practices</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Break fast only after sunset with appropriate food and gratitude</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
