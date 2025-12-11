const levels = [
  {
    level: "Level 1",
    age: "Age 5-8",
    focus: "Foundational Stories & Values",
    topics: ["Tirthankara Stories", "Basic Principles of Ahimsa", "Rituals & Pujas", "Sanskrit Basics"],
    color: "bg-blue-50 dark:bg-blue-950/30 border-blue-300",
    icon: "🌱",
  },
  {
    level: "Level 2",
    age: "Age 9-11",
    focus: "Philosophy & Practice",
    topics: ["Five Mahavratas", "Karma Theory", "Sacred Texts Introduction", "Community Service"],
    color: "bg-green-50 dark:bg-green-950/30 border-green-300",
    icon: "🌿",
  },
  {
    level: "Level 3",
    age: "Age 12-14",
    focus: "Advanced Philosophy",
    topics: ["Anekantvad (Multitudes)", "Syadvada (Relativity)", "Tattvas & Soul Evolution", "Pratikraman Practice"],
    color: "bg-orange-50 dark:bg-orange-950/30 border-orange-300",
    icon: "🔥",
  },
  {
    level: "Level 4",
    age: "Age 15-18",
    focus: "Leadership & Mentorship",
    topics: ["Spiritual Leadership", "Mentoring Younger Students", "Advanced Sutras & Texts", "Community Projects"],
    color: "bg-purple-50 dark:bg-purple-950/30 border-purple-300",
    icon: "⭐",
  },
]

export default function PathshalaLevels() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">Class Levels</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {levels.map((level, idx) => (
            <div key={idx} className={`p-6 rounded-lg border-2 ${level.color} hover:shadow-md transition-shadow`}>
              <div className="flex items-start gap-3 mb-4">
                <span className="text-3xl">{level.icon}</span>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground">{level.level}</h3>
                  <p className="text-sm text-muted-foreground">{level.age}</p>
                </div>
              </div>
              <p className="font-semibold text-foreground mb-3">{level.focus}</p>
              <ul className="space-y-2">
                {level.topics.map((topic, topicIdx) => (
                  <li key={topicIdx} className="text-sm text-muted-foreground flex gap-2">
                    <span className="text-primary">•</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
