import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-b from-muted/50 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight">
                Shanti & Shuddhata
              </h1>
              <p className="text-xl text-muted-foreground font-light">Peace & Purity</p>
            </div>

            <p className="text-lg text-foreground leading-relaxed max-w-lg">
              Welcome to the Jain Sangh community in Canada. We bridge ancient Jain wisdom with modern life, practicing
              Ahimsa (non-violence), Aparigraha (simplicity), and Anekantvad (multitude of perspectives) in our diverse,
              multicultural Canadian home.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/become-member"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors text-center"
              >
                Become a Member
              </Link>
              <Link
                href="/visit"
                className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition-colors text-center border border-border"
              >
                Visit the Derasar
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full rounded-lg overflow-hidden">
            <img
              src="/white-marble-temple-architecture-jain-derasar-spir.jpg"
              alt="Jain temple marble architecture"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  )
}
