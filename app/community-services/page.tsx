import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CommunityServicesContent from "@/components/community-services/community-services-content"

export const metadata = {
  title: "Community Services Directory - Shri Jain Sangh Canada",
  description: "Browse services offered by community members and businesses.",
}

export default function CommunityServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <CommunityServicesContent />
      <Footer />
    </main>
  )
}
