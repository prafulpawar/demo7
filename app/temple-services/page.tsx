import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import TempleServicesContent from "@/components/temple-services/temple-services-content"

export const metadata = {
  title: "Temple Services & Events - Shri Jain Sangh Canada",
  description: "Explore our temple services, daily rituals, events calendar, and spiritual programs.",
}

export default function TempleServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <TempleServicesContent />
      <Footer />
    </main>
  )
}
