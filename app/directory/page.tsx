import Navigation from "@/components/navigation"
import DirectoryHeader from "@/components/directory/directory-header"
import DirectoryCategoryFilter from "@/components/directory/category-filter"
import DirectoryListings from "@/components/directory/listings"
import Footer from "@/components/footer"

export default function DirectoryPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <DirectoryHeader />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <DirectoryCategoryFilter />
          </div>
          <div className="lg:col-span-3">
            <DirectoryListings />
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
