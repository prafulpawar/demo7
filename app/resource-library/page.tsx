import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ResourceLibraryContent from "@/components/resource-library/resource-library-content"

export const metadata = {
  title: "Resource Library - Shri Jain Sangh Canada",
  description: "Explore articles, videos, forums, and religious resources for spiritual learning.",
}

export default function ResourceLibraryPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ResourceLibraryContent />
      <Footer />
    </main>
  )
}
