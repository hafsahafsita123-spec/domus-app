import Link from "next/link";
import { Phone, Clock, MapPin, Facebook, Instagram, Linkedin, ArrowRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--domus-navy)] text-white">
      {/* Main footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="w-10 h-10 bg-[var(--domus-blue)] rounded flex items-center justify-center">
                  <span className="text-white font-black text-lg">D</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[var(--domus-gold)] rounded-sm"></div>
              </div>
              <div>
                <span className="text-white font-black text-xl tracking-widest uppercase">DOMUS</span>
                <p className="text-[var(--domus-gold)] text-[9px] tracking-[0.2em] uppercase -mt-1">
                  Bau & Modernisierung
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Ihr zuverlässiger Partner für hochwertige Bau- und Modernisierungslösungen. 
              Spezialisiert auf Fenster, Türen und Dächer.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded flex items-center justify-center hover:bg-[var(--domus-blue)] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded flex items-center justify-center hover:bg-[var(--domus-blue)] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded flex items-center justify-center hover:bg-[var(--domus-blue)] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[var(--domus-gold)]"></span>
              Leistungen
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Fenster Installation", href: "/services#fenster" },
                { label: "Türen Installation", href: "/services#tueren" },
                { label: "Dach Renovierung", href: "/services#dach" },
                { label: "Beratung & Planung", href: "/contact" },
                { label: "Kostenloser Kostenvoranschlag", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 text-sm hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight size={12} className="text-[var(--domus-gold)] group-hover:translate-x-1 transition-transform" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[var(--domus-gold)]"></span>
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Startseite", href: "/" },
                { label: "Über uns", href: "/about" },
                { label: "Leistungen", href: "/services" },
                { label: "Projekte", href: "/projects" },
                { label: "Kontakt", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 text-sm hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight size={12} className="text-[var(--domus-gold)] group-hover:translate-x-1 transition-transform" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[var(--domus-gold)]"></span>
              Kontakt
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:06924146300"
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--domus-blue)] transition-colors mt-0.5">
                    <Phone size={14} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Telefon</p>
                    <p className="text-sm font-semibold text-white">069 / 2414630</p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400">
                  <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock size={14} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Öffnungszeiten</p>
                    <p className="text-sm text-white">Mo – Fr</p>
                    <p className="text-sm text-white">09:00 – 18:00 Uhr</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400">
                  <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={14} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Standort</p>
                    <p className="text-sm text-white">Frankfurt am Main</p>
                    <p className="text-sm text-white">Deutschland</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} DOMUS Bau & Modernisierung. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <Link href="/impressum" className="text-gray-500 text-sm hover:text-white transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="text-gray-500 text-sm hover:text-white transition-colors">
              Datenschutz
            </Link>
            <Link href="/agb" className="text-gray-500 text-sm hover:text-white transition-colors">
              AGB
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
