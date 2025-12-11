import Navigation from "@/components/navigation"
import PathshalaHeader from "@/components/pathshala/pathshala-header"
import ClassRegistration from "@/components/pathshala/class-registration"
import ResourceLibrary from "@/components/pathshala/resource-library"
import PathshalaLevels from "@/components/pathshala/pathshala-levels"
import Footer from "@/components/footer"

export default function PathshalaPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <PathshalaHeader />
      <PathshalaLevels />
      <ClassRegistration />
      <ResourceLibrary />
      <Footer />
    </main>
  )
}
