import { Mail } from "lucide-react"

export default function ContactHeader() {
  return (
    <section className="py-12 bg-gradient-to-b from-muted/50 to-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-4">
          <Mail className="w-6 h-6 text-primary" />
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Contact Us</h1>
        </div>
        <p className="text-lg text-muted-foreground">
          Get in touch with us for inquiries, registrations, and community requests
        </p>
      </div>
    </section>
  )
}
