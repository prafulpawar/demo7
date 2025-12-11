import Navigation from "@/components/navigation"
import PanchangHeader from "@/components/panchang/panchang-header"
import TithiTracker from "@/components/panchang/tithi-tracker"
import EventCalendar from "@/components/panchang/event-calendar"
import FestivalMarkers from "@/components/panchang/festival-markers"
import Footer from "@/components/footer"

export default function CalendarPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <PanchangHeader />
      <TithiTracker />
      <EventCalendar />
      <FestivalMarkers />
      <Footer />
    </main>
  )
}
