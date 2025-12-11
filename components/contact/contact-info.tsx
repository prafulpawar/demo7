import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactInfo() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-12 text-center">
          Contact Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-background rounded-lg border border-border p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Address</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              123 Spirituality Lane
              <br />
              Toronto, ON M1A 1B2
              <br />
              Canada
            </p>
          </div>

          <div className="bg-background rounded-lg border border-border p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Phone</h3>
            <p className="text-sm text-muted-foreground">
              <a href="tel:+14165551234" className="hover:text-primary">
                +1 (416) 555-1234
              </a>
              <br />
              Mon-Fri: 9am-6pm
              <br />
              Sat-Sun: 10am-4pm
            </p>
          </div>

          <div className="bg-background rounded-lg border border-border p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Email</h3>
            <p className="text-sm text-muted-foreground">
              <a href="mailto:info@jainsangh.ca" className="hover:text-primary">
                info@jainsangh.ca
              </a>
              <br />
              Response within 24 hours
            </p>
          </div>

          <div className="bg-background rounded-lg border border-border p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Derasar Hours</h3>
            <p className="text-sm text-muted-foreground">
              Daily: 7am-8pm
              <br />
              Aarti times vary
              <br />
              by season
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
