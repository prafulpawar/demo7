import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import JoinUsContent from "@/components/join-us/join-us-content"

export const metadata = {
  title: "Join Us - Shri Jain Sangh Canada",
  description: "Welcome to our Jain community. Learn about membership and how to join us.",
}

export default function JoinUsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <JoinUsContent />
      <Footer />
    </main>
  )
}
