import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 pt-20 pb-12 relative overflow-hidden">
      {/* Decorative Background Shapes */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-800/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute -bottom-20 right-10 w-60 h-60 bg-pink-700/20 rounded-full blur-2xl animate-pulse-slower"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Services</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-primary transition-colors">
                UI / UX Design
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-colors">
                Web App Development
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-colors">
                Mobile App Development
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a
                href="#services"
                className="hover:text-primary transition-colors"
              >
                Services
              </a>
            </li>
            <li>
              <a href="#blogs" className="hover:text-primary transition-colors">
                Our Blogs
              </a>
            </li>
            <li>
              <a
                href="#careers"
                className="hover:text-primary transition-colors"
              >
                Careers
              </a>
            </li>
          </ul>
        </div>

        {/* Solutions */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Solutions</h3>
          <ul className="space-y-2">
            <li>
              <a
                href="#ecommerce"
                className="hover:text-primary transition-colors"
              >
                E-Commerce Solutions
              </a>
            </li>
            <li>
              <a href="#cms" className="hover:text-primary transition-colors">
                CMS Solutions
              </a>
            </li>
            <li>
              <a href="#erp" className="hover:text-primary transition-colors">
                ERP Solutions
              </a>
            </li>
          </ul>
        </div>

        {/* About Us + Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">About Us</h3>
          <ul className="space-y-2">
            <li>
              <a
                href="#company"
                className="hover:text-primary transition-colors"
              >
                Our Company
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                className="hover:text-primary transition-colors"
              >
                Our Portfolio
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-primary transition-colors"
              >
                Contact Us
              </a>
            </li>
          </ul>

          {/* Optional: Contact Quick Info */}
          <div className="mt-6 space-y-2 text-gray-300 text-sm">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              <span>condexatech@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <span>03195661010</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-primary mt-1" />
              <span>
                Number 5b Flat, 13 AGPR Colony Block, G-9/2 G-9 Markaz,
                Islamabad, 44000
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
        © 2025 CondexaTech. All rights reserved.
      </div>
    </footer>
  );
}
