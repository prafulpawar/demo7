import Navigation from "@/components/navigation"
import ResourcesHeader from "@/components/resources/resources-header"
import JainGuide from "@/components/resources/jain-guide"
import RecipeExchange from "@/components/resources/recipe-exchange"
import AccessibilityInfo from "@/components/resources/accessibility-info"
import Footer from "@/components/footer"

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ResourcesHeader />
      <JainGuide />
      <RecipeExchange />
      <AccessibilityInfo />
      <Footer />
    </main>
  )
}
