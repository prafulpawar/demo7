import Navigation from "@/components/navigation"
import HeroSlider from "@/components/hero-slider"
import ChoviharWidget from "@/components/chovihar-widget"
import PachkhanSection from "@/components/pachkhan-section"
import FeaturesGrid from "@/components/features-grid"
import EventsPreview from "@/components/events-preview"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSlider />
      <ChoviharWidget />
      <PachkhanSection />
      <EventsPreview />
      <FeaturesGrid />
      <Footer />
    </main>
  )
}
