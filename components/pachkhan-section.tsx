import Link from "next/link"

export default function PachkhanSection() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Daily Vows & Spiritual Practice
            </h2>
            <p className="text-lg text-foreground leading-relaxed mb-4">
              Begin your day with Pachkhan - the five daily vows that guide our path to spiritual enlightenment.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our spiritual framework is built on Ahimsa (non-violence), Satya (truthfulness), Asteya (non-stealing),
              Brahmacharya (chastity), and Aparigraha (non-attachment).
            </p>
            <Link
              href="/daily-practices"
              className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
            >
              Explore Daily Practices
              <span>→</span>
            </Link>
          </div>

          <div className="bg-muted rounded-lg p-8 space-y-4">
            <div className="border-l-4 border-primary pl-4">
              <h4 className="font-semibold text-foreground">Mahavratas (Great Vows)</h4>
              <p className="text-sm text-muted-foreground mt-1">For monks and nuns - complete renunciation</p>
            </div>
            <div className="border-l-4 border-secondary pl-4">
              <h4 className="font-semibold text-foreground">Anuvratas (Lesser Vows)</h4>
              <p className="text-sm text-muted-foreground mt-1">For householders - modified practice in family life</p>
            </div>
            <div className="border-l-4 border-accent pl-4">
              <h4 className="font-semibold text-foreground">Gunvratas (Quality Vows)</h4>
              <p className="text-sm text-muted-foreground mt-1">Additional vows for spiritual enhancement</p>
            </div>
            <div className="border-l-4 border-yellow-500 pl-4">
              <h4 className="font-semibold text-foreground">Shikshvratas (Discipline Vows)</h4>
              <p className="text-sm text-muted-foreground mt-1">Training vows for monks and nuns in transition</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
