import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Star,
  Award,
  Users,
  Clock,
  Shield,
  ChevronDown,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "DOMUS – Ihr Experte für hochwertige Bau- und Modernisierungslösungen",
  description:
    "Professionelle Installation von Fenstern, Türen und Dächern in Frankfurt am Main. Kostenlose Beratung anfordern.",
};

const services = [
  {
    id: "fenster",
    icon: "🪟",
    title: "Fenster",
    subtitle: "Installation & Modernisierung",
    description:
      "Hochwertige Fensterinstallationen für optimale Wärmedämmung, Schallschutz und Sicherheit. Von der Beratung bis zur Montage – alles aus einer Hand.",
    features: ["Wärmedämmung", "Schallschutz", "Einbruchschutz", "Energieeffizienz"],
    href: "/services#fenster",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    id: "tueren",
    icon: "🚪",
    title: "Türen",
    subtitle: "Installation & Modernisierung",
    description:
      "Elegante und sichere Türlösungen für Innen- und Außenbereiche. Wir bieten eine breite Auswahl an Materialien und Designs.",
    features: ["Haustüren", "Innentüren", "Sicherheitstüren", "Brandschutztüren"],
    href: "/services#tueren",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80",
  },
  {
    id: "dach",
    icon: "🏠",
    title: "Dächer",
    subtitle: "Renovierung & Sanierung",
    description:
      "Professionelle Dachsanierungen und -renovierungen für langfristigen Schutz Ihres Gebäudes. Qualität, die hält.",
    features: ["Dachsanierung", "Dachdämmung", "Dachfenster", "Regenrinnen"],
    href: "/services#dach",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
  },
];

const stats = [
  { number: "500+", label: "Abgeschlossene Projekte" },
  { number: "20+", label: "Jahre Erfahrung" },
  { number: "98%", label: "Kundenzufriedenheit" },
  { number: "50+", label: "Fachexperten" },
];

const whyUs = [
  {
    icon: <Award className="w-6 h-6" />,
    title: "Zertifizierte Qualität",
    description:
      "Alle unsere Arbeiten entsprechen den höchsten deutschen Qualitätsstandards und sind zertifiziert.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Erfahrenes Team",
    description:
      "Unser Team aus qualifizierten Fachleuten bringt jahrzehntelange Erfahrung in jeden Auftrag ein.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Pünktliche Lieferung",
    description:
      "Wir halten unsere Termine ein und liefern Projekte termingerecht und im vereinbarten Budget.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Garantie & Service",
    description:
      "Wir bieten umfassende Garantien auf alle unsere Arbeiten und einen zuverlässigen After-Sales-Service.",
  },
];

const projects = [
  {
    title: "Moderne Fensterfassade",
    category: "Fenster",
    location: "Frankfurt Sachsenhausen",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
  },
  {
    title: "Luxus Haustür",
    category: "Türen",
    location: "Frankfurt Westend",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    title: "Dachsanierung Altbau",
    category: "Dächer",
    location: "Frankfurt Bornheim",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
  },
  {
    title: "Komplettsanierung",
    category: "Fenster & Türen",
    location: "Frankfurt Nordend",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=90')",
          }}
        />
        {/* Overlay */}
        <div className="hero-overlay absolute inset-0" />

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[var(--domus-navy)]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--domus-navy)]/30 to-transparent" />

        <div className="container-custom relative z-10 py-32">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[var(--domus-blue)]/20 border border-[var(--domus-blue)]/40 rounded-full px-4 py-2 mb-8 animate-fade-in">
              <span className="w-2 h-2 bg-[var(--domus-gold)] rounded-full animate-pulse"></span>
              <span className="text-[var(--domus-gold)] text-xs font-semibold tracking-widest uppercase">
                Ihr Experte in Frankfurt
              </span>
            </div>

            {/* Main title */}
            <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 animate-fade-in-up">
              DOMUS –
              <br />
              <span className="text-[var(--domus-gold)]">Hochwertige</span>
              <br />
              Baulösungen
            </h1>

            <p className="text-white/80 text-xl md:text-2xl font-light mb-4 animate-fade-in-up delay-100">
              Ihr Experte für hochwertige Bau- und Modernisierungslösungen
            </p>

            {/* Services pills */}
            <div className="flex flex-wrap gap-3 mb-10 animate-fade-in-up delay-200">
              {["Fenster", "Türen", "Dächer"].map((service) => (
                <span
                  key={service}
                  className="bg-white/10 border border-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold tracking-wider backdrop-blur-sm"
                >
                  {service}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
              <Link href="/contact" className="btn-primary text-base py-4 px-8">
                Kostenlose Beratung anfordern
                <ArrowRight size={18} />
              </Link>
              <Link href="/projects" className="btn-secondary text-base py-4 px-8">
                Unsere Projekte
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-6 mt-12 animate-fade-in-up delay-400">
              {[
                "✓ Kostenlose Beratung",
                "✓ Festpreisgarantie",
                "✓ 5 Jahre Garantie",
              ].map((item) => (
                <span key={item} className="text-white/70 text-sm font-medium">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <span className="text-white/50 text-xs tracking-widest">Scrollen</span>
          <ChevronDown className="text-white/50 w-5 h-5" />
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-[var(--domus-navy)]/90 backdrop-blur-sm border-t border-white/10">
          <div className="container-custom py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-[var(--domus-gold)] text-2xl md:text-3xl font-black">
                    {stat.number}
                  </div>
                  <div className="text-white/60 text-xs mt-1 tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div>
              <p className="section-label">Über Domus</p>
              <h2 className="section-title">
                Ihr zuverlässiger Partner für
                <span className="text-[var(--domus-blue)]"> Bau & Modernisierung</span>
              </h2>
              <div className="divider"></div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Domus ist Ihr zuverlässiger Partner für hochwertige Bau- und
                Modernisierungslösungen. Wir sind spezialisiert auf die professionelle
                Installation und Modernisierung von Fenstern, Türen und Dächern.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Mit über 20 Jahren Erfahrung und einem Team aus qualifizierten Fachleuten
                bieten wir Ihnen erstklassige Handwerkskunst, termingerechte Ausführung und
                transparente Preisgestaltung. Ihr Zuhause verdient das Beste – und genau das
                liefern wir.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Kostenlose Erstberatung",
                  "Festpreisgarantie",
                  "Zertifizierte Fachbetriebe",
                  "5 Jahre Garantie",
                  "Termingerechte Ausführung",
                  "Saubere Arbeitsweise",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="text-[var(--domus-blue)] w-5 h-5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/about" className="btn-outline">
                Mehr über uns
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Right: Image grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-lg overflow-hidden h-48 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80"
                    alt="Fenster Installation"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-lg overflow-hidden h-64 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80"
                    alt="Dach Renovierung"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-lg overflow-hidden h-64 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80"
                    alt="Modernes Haus"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-lg overflow-hidden h-48 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80"
                    alt="Gebäude"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-[var(--domus-off-white)] bg-pattern">
        <div className="container-custom">
          <div className="text-center mb-16">
            <p className="section-label justify-center">Unsere Leistungen</p>
            <h2 className="section-title">
              Was wir für Sie tun können
            </h2>
            <p className="section-subtitle mx-auto text-center">
              Von der Planung bis zur Fertigstellung – wir bieten Ihnen umfassende
              Lösungen für Fenster, Türen und Dächer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="service-card group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--domus-navy)]/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-3xl">{service.icon}</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-[var(--domus-blue)] text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider uppercase">
                    {service.subtitle}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[var(--domus-navy)] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-[var(--domus-blue)] rounded-full flex-shrink-0" />
                        <span className="text-xs text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={service.href}
                    className="flex items-center gap-2 text-[var(--domus-blue)] font-semibold text-sm hover:gap-3 transition-all group"
                  >
                    Mehr erfahren
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary">
              Alle Leistungen ansehen
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-[var(--domus-navy)] relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--domus-blue)]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--domus-blue)]/10 rounded-full blur-3xl" />

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <p className="section-label" style={{ color: "var(--domus-gold)" }}>
                Warum Domus?
              </p>
              <h2 className="text-white text-4xl md:text-5xl font-black mb-6 leading-tight">
                Qualität, die Sie
                <span className="text-[var(--domus-gold)]"> überzeugt</span>
              </h2>
              <div className="w-16 h-1 bg-[var(--domus-gold)] mb-6"></div>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Wir setzen auf höchste Qualitätsstandards, modernste Materialien und
                bewährte Handwerkstechniken. Ihr Vertrauen ist unser größter Antrieb.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary">
                  Jetzt Beratung anfragen
                  <ArrowRight size={16} />
                </Link>
                <a href="tel:06924146300" className="btn-secondary flex items-center gap-2">
                  <Phone size={16} />
                  069 / 2414630
                </a>
              </div>
            </div>

            {/* Right: Features grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyUs.map((item, index) => (
                <div
                  key={item.title}
                  className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 hover:border-[var(--domus-blue)]/50 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-[var(--domus-blue)]/20 rounded-lg flex items-center justify-center text-[var(--domus-gold)] mb-4 group-hover:bg-[var(--domus-blue)]/40 transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="text-white font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Preview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <p className="section-label">Referenzen</p>
              <h2 className="section-title">Unsere Projekte</h2>
            </div>
            <Link
              href="/projects"
              className="flex items-center gap-2 text-[var(--domus-blue)] font-semibold hover:gap-3 transition-all mt-4 md:mt-0"
            >
              Alle Projekte ansehen
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <div key={project.title} className="gallery-item h-72 rounded-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="gallery-overlay">
                  <div>
                    <span className="text-[var(--domus-gold)] text-xs font-bold tracking-wider uppercase">
                      {project.category}
                    </span>
                    <h3 className="text-white font-bold mt-1">{project.title}</h3>
                    <p className="text-white/70 text-sm">{project.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-[var(--domus-off-white)]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="section-label justify-center">Kundenstimmen</p>
            <h2 className="section-title">Was unsere Kunden sagen</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Thomas Müller",
                location: "Frankfurt Sachsenhausen",
                rating: 5,
                text: "Hervorragende Arbeit! Die neuen Fenster wurden pünktlich und sauber eingebaut. Die Wärmedämmung hat sich deutlich verbessert. Sehr empfehlenswert!",
                service: "Fenster Installation",
              },
              {
                name: "Maria Schmidt",
                location: "Frankfurt Westend",
                rating: 5,
                text: "Domus hat unsere Haustür perfekt installiert. Das Team war professionell, freundlich und hat alles termingerecht erledigt. Wir sind sehr zufrieden.",
                service: "Türen Installation",
              },
              {
                name: "Klaus Weber",
                location: "Frankfurt Bornheim",
                rating: 5,
                text: "Die Dachsanierung wurde schnell und professionell durchgeführt. Transparente Preisgestaltung und ausgezeichnete Qualität. Klare Empfehlung!",
                service: "Dach Renovierung",
              },
            ].map((testimonial) => (
              <div key={testimonial.name} className="testimonial-card">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[var(--domus-gold)] text-[var(--domus-gold)]" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[var(--domus-blue)] rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-[var(--domus-navy)] text-sm">{testimonial.name}</p>
                    <p className="text-gray-500 text-xs">{testimonial.location}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs text-[var(--domus-blue)] font-semibold bg-[var(--domus-blue)]/10 px-2 py-1 rounded">
                      {testimonial.service}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--domus-blue)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=50')] bg-cover bg-center opacity-10" />
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-white text-4xl md:text-5xl font-black mb-4">
            Bereit für Ihr nächstes Projekt?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Kontaktieren Sie uns noch heute für eine kostenlose Beratung und ein
            unverbindliches Angebot.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-primary bg-white text-[var(--domus-navy)] hover:bg-gray-100">
              Kostenlose Beratung anfordern
              <ArrowRight size={16} />
            </Link>
            <a href="tel:06924146300" className="btn-secondary">
              <Phone size={16} />
              069 / 2414630
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
