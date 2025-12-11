import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
          {/* About */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Shri Jain Sangh</h4>
            <p className="text-sm leading-relaxed text-background/80">
              Building a vibrant Jain community in Canada rooted in ancient wisdom and modern compassion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-background/80 hover:text-background transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/calendar" className="text-background/80 hover:text-background transition">
                  Panchang
                </Link>
              </li>
              <li>
                <Link href="/pathshala" className="text-background/80 hover:text-background transition">
                  Pathshala
                </Link>
              </li>
              <li>
                <Link href="/directory" className="text-background/80 hover:text-background transition">
                  Directory
                </Link>
              </li>
              <li>
                <Link href="/donations" className="text-background/80 hover:text-background transition">
                  Seva
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span className="text-background/80">123 Spirituality Lane, Toronto, ON M1A 1B2</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+14165551234" className="text-background/80 hover:text-background">
                  +1 (416) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:info@jainsangh.ca" className="text-background/80 hover:text-background">
                  info@jainsangh.ca
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-background/80 hover:text-background transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-background/80 hover:text-background transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-background/80 hover:text-background transition">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 py-8 text-sm text-background/80 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {currentYear} Shri Jain Sangh Canada. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-background transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-background transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
