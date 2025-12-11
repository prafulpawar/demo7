import Navigation from "@/components/navigation"
import ContactHeader from "@/components/contact/contact-header"
import FormsTabs from "@/components/contact/forms-tabs"
import ContactInfo from "@/components/contact/contact-info"
import Footer from "@/components/footer"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ContactHeader />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <FormsTabs />
      </div>
      <ContactInfo />
      <Footer />
    </main>
  )
}
