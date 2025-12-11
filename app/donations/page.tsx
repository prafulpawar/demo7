import Navigation from "@/components/navigation"
import DonationsHeader from "@/components/donations/donations-header"
import DonationCategories from "@/components/donations/donation-categories"
import DonationForm from "@/components/donations/donation-form"
import ImpactTracker from "@/components/donations/impact-tracker"
import Footer from "@/components/footer"

export default function DonationsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <DonationsHeader />
      <DonationCategories />
      <DonationForm />
      <ImpactTracker />
      <Footer />
    </main>
  )
}
