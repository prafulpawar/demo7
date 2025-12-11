import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import LeadersContent from "@/components/leaders/leaders-content"

export const metadata = {
  title: "Leadership - Shri Jain Sangh Canada",
  description: "Meet our community leaders and board members.",
}

export default function LeadersPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <LeadersContent />
      <Footer />
    </main>
  )
}
