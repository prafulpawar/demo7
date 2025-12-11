import { FileText, Download, Volume2 } from "lucide-react"

const resources = [
  {
    title: "Navkar Mantra",
    type: "Audio & Text",
    description: "Sacred mantra with English transliteration and meaning",
    level: "All Levels",
    icon: Volume2,
  },
  {
    title: "Stories of Tirthankaras",
    type: "PDF",
    description: "Lives and teachings of the 24 enlightened beings",
    level: "Level 1-2",
    icon: FileText,
  },
  {
    title: "Twelve Vratas",
    type: "PDF + Video",
    description: "Complete guide to the twelve vows for householders",
    level: "Level 2-3",
    icon: FileText,
  },
  {
    title: "Tattva Sutras",
    type: "Text & Audio",
    description: "Six fundamental truths of Jainism with commentary",
    level: "Level 3-4",
    icon: FileText,
  },
  {
    title: "Pratikraman Prayer",
    type: "Audio",
    description: "Daily repentance prayer with proper pronunciation guide",
    level: "All Levels",
    icon: Volume2,
  },
  {
    title: "Ahimsa Activities",
    type: "Worksheet",
    description: "Practical exercises for practicing non-violence daily",
    level: "Level 1-2",
    icon: FileText,
  },
]

export default function ResourceLibrary() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">Resource Library</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, idx) => {
            const Icon = resource.icon
            return (
              <div
                key={idx}
                className="bg-muted/30 rounded-lg border border-border p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{resource.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{resource.type}</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{resource.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                    {resource.level}
                  </span>
                  <button className="text-primary hover:text-primary/80 transition-colors">
                    <Download size={18} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
