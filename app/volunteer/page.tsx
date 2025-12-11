import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import VolunteerContent from "@/components/volunteer/volunteer-content"

export const metadata = {
  title: "Volunteer - Shri Jain Sangh Canada",
  description: "Join our volunteer program and contribute to the community through seva (service).",
}

export default function VolunteerPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <VolunteerContent />
      <Footer />
    </main>
  )
}
