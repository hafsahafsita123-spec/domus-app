import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Leistungen",
  description:
    "Professionelle Installation von Fenstern, Türen und Dächern. Entdecken Sie unsere umfassenden Bau- und Modernisierungsleistungen.",
};

const services = [
  {
    id: "fenster",
    icon: "🪟",
    title: "Fenster Installation",
    subtitle: "Wärmedämmung & Schallschutz",
    description:
      "Hochwertige Fensterinstallationen für optimale Wärmedämmung, Schallschutz und Sicherheit. Wir bieten eine breite Auswahl an Fenstermaterialien und -designs, die perfekt zu Ihrem Gebäude passen.",
    longDescription:
      "Unsere Fensterinstallationen entsprechen den neuesten Energieeffizienzstandards und helfen Ihnen, Heizkosten zu sparen. Wir arbeiten mit führenden Herstellern zusammen und bieten Ihnen Fenster in verschiedenen Materialien: Kunststoff, Holz, Aluminium oder Holz-Aluminium-Kombination.",
    features: [
      "Wärmedämmung nach EnEV-Standard",
      "Schallschutzfenster bis Klasse 6",
      "Einbruchschutz RC2/RC3",
      "Energiesparende Verglasung",
      "Verschiedene Öffnungsarten",
      "Maßanfertigung möglich",
      "Rollläden & Jalousien",
      "Fensterbänke & Zubehör",
    ],
    process: [
      "Kostenlose Beratung & Aufmaß",
      "Individuelle Planung & Angebot",
      "Professionelle Montage",
      "Qualitätskontrolle & Abnahme",
    ],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80",
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80",
    ],
    color: "from-blue-600 to-blue-800",
  },
  {
    id: "tueren",
    icon: "🚪",
    title: "Türen Installation",
    subtitle: "Sicherheit & Design",
    description:
      "Elegante und sichere Türlösungen für Innen- und Außenbereiche. Von der klassischen Haustür bis zur modernen Sicherheitstür – wir finden die perfekte Lösung für Ihr Zuhause.",
    longDescription:
      "Unsere Türinstallationen verbinden Ästhetik mit Funktionalität. Ob Haustür, Innentür oder Sicherheitstür – wir bieten Ihnen eine umfangreiche Auswahl an Materialien, Designs und Sicherheitsklassen. Alle unsere Türen werden von zertifizierten Fachleuten montiert.",
    features: [
      "Haustüren in allen Materialien",
      "Sicherheitstüren RC2-RC6",
      "Brandschutztüren T30/T90",
      "Innentüren & Zimmertüren",
      "Automatische Türsysteme",
      "Barrierefreie Lösungen",
      "Türzargen & Beschläge",
      "Smart-Lock Integration",
    ],
    process: [
      "Beratung & Designauswahl",
      "Aufmaß & Planung",
      "Lieferung & Montage",
      "Einweisung & Übergabe",
    ],
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80",
    ],
    color: "from-navy-600 to-navy-800",
  },
  {
    id: "dach",
    icon: "🏠",
    title: "Dach Renovierung",
    subtitle: "Schutz & Langlebigkeit",
    description:
      "Professionelle Dachsanierungen und -renovierungen für langfristigen Schutz Ihres Gebäudes. Wir kümmern uns um Ihr Dach – von der Inspektion bis zur vollständigen Sanierung.",
    longDescription:
      "Ein intaktes Dach ist der beste Schutz für Ihr Gebäude. Unsere Dachexperten führen umfassende Inspektionen durch und bieten maßgeschneiderte Sanierungslösungen. Wir arbeiten mit allen gängigen Dachmaterialien und garantieren wasserdichte, langlebige Ergebnisse.",
    features: [
      "Dachinspektion & Gutachten",
      "Dachsanierung & -erneuerung",
      "Dachdämmung & Wärmedämmung",
      "Dachfenster & Gauben",
      "Regenrinnen & Entwässerung",
      "Flachdach & Steildach",
      "Solaranlage-Vorbereitung",
      "Sturmschadenreparatur",
    ],
    process: [
      "Dachinspektion & Analyse",
      "Sanierungskonzept & Angebot",
      "Professionelle Ausführung",
      "Abnahme & Garantie",
    ],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80",
    ],
    color: "from-slate-600 to-slate-800",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-[var(--domus-navy)] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--domus-navy)] via-[var(--domus-navy)]/90 to-transparent" />

        <div className="container-custom relative z-10 text-center">
          <p className="section-label justify-center" style={{ color: "var(--domus-gold)" }}>
            Unsere Leistungen
          </p>
          <h1 className="text-white text-5xl md:text-6xl font-black mb-6">
            Was wir für Sie tun
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed">
            Von der Planung bis zur Fertigstellung – wir bieten Ihnen umfassende
            Lösungen für Fenster, Türen und Dächer aus einer Hand.
          </p>
        </div>
      </section>

      {/* Services */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`section-padding ${index % 2 === 0 ? "bg-white" : "bg-[var(--domus-off-white)]"}`}
        >
          <div className="container-custom">
            <div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div className={index % 2 !== 0 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{service.icon}</span>
                  <div>
                    <p className="section-label" style={{ marginBottom: 0 }}>
                      {service.subtitle}
                    </p>
                  </div>
                </div>
                <h2 className="section-title">{service.title}</h2>
                <div className="divider"></div>
                <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                <p className="text-gray-600 leading-relaxed mb-8">{service.longDescription}</p>

                {/* Features grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckCircle className="text-[var(--domus-blue)] w-4 h-4 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Process */}
                <div className="bg-[var(--domus-navy)] rounded-lg p-6 mb-8">
                  <h4 className="text-white font-bold mb-4 text-sm tracking-wider uppercase">
                    Unser Prozess
                  </h4>
                  <div className="space-y-3">
                    {service.process.map((step, i) => (
                      <div key={step} className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-[var(--domus-gold)] rounded-full flex items-center justify-center text-[var(--domus-navy)] text-xs font-black flex-shrink-0">
                          {i + 1}
                        </div>
                        <span className="text-gray-300 text-sm">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className="btn-primary">
                    Angebot anfordern
                    <ArrowRight size={16} />
                  </Link>
                  <a href="tel:06924146300" className="btn-outline flex items-center gap-2">
                    <Phone size={16} />
                    Jetzt anrufen
                  </a>
                </div>
              </div>

              {/* Images */}
              <div className={`${index % 2 !== 0 ? "lg:order-1" : ""}`}>
                <div className="relative">
                  <div className="rounded-lg overflow-hidden shadow-2xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-96 object-cover"
                    />
                  </div>

                  {/* Gallery thumbnails */}
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {service.gallery.map((img, i) => (
                      <div key={i} className="rounded-lg overflow-hidden h-24 shadow-md">
                        <img
                          src={img}
                          alt={`${service.title} ${i + 1}`}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Process Overview */}
      <section className="section-padding bg-[var(--domus-navy)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--domus-blue)]/10 rounded-full blur-3xl" />

        <div className="container-custom relative z-10">
          <div className="text-center mb-16">
            <p className="section-label justify-center" style={{ color: "var(--domus-gold)" }}>
              Unser Ablauf
            </p>
            <h2 className="text-white text-4xl md:text-5xl font-black">
              So arbeiten wir
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Beratung",
                description: "Kostenlose Erstberatung und Bedarfsanalyse vor Ort",
              },
              {
                step: "02",
                title: "Planung",
                description: "Detaillierte Planung und transparentes Festpreisangebot",
              },
              {
                step: "03",
                title: "Ausführung",
                description: "Professionelle Montage durch zertifizierte Fachleute",
              },
              {
                step: "04",
                title: "Übergabe",
                description: "Qualitätskontrolle, Abnahme und 5 Jahre Garantie",
              },
            ].map((item, index) => (
              <div key={item.step} className="relative text-center">
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-[var(--domus-blue)]/30 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-[var(--domus-gold)] rounded-full flex items-center justify-center mx-auto mb-4 text-[var(--domus-navy)] font-black text-xl">
                    {item.step}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[var(--domus-blue)]">
        <div className="container-custom text-center">
          <h2 className="text-white text-4xl font-black mb-4">
            Bereit für Ihr Projekt?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Kontaktieren Sie uns für eine kostenlose Beratung und ein unverbindliches Angebot.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-primary bg-white text-[var(--domus-navy)] hover:bg-gray-100">
              Kostenlose Beratung
              <ArrowRight size={16} />
            </Link>
            <a href="tel:06924146300" className="btn-secondary flex items-center gap-2">
              <Phone size={16} />
              069 / 2414630
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
