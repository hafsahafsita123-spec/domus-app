import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Award, Users, Clock, Shield, Target, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Erfahren Sie mehr über Domus – Ihr zuverlässiger Partner für hochwertige Bau- und Modernisierungslösungen in Frankfurt am Main seit über 20 Jahren.",
};

const team = [
  {
    name: "Andreas Domus",
    role: "Geschäftsführer & Gründer",
    experience: "25 Jahre Erfahrung",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    name: "Stefan Richter",
    role: "Leiter Fenster & Türen",
    experience: "18 Jahre Erfahrung",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    name: "Michael Bauer",
    role: "Leiter Dacharbeiten",
    experience: "20 Jahre Erfahrung",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    name: "Julia Wagner",
    role: "Kundenberatung & Planung",
    experience: "12 Jahre Erfahrung",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
];

const values = [
  {
    icon: <Award className="w-7 h-7" />,
    title: "Qualität",
    description:
      "Wir verwenden ausschließlich hochwertige Materialien von renommierten Herstellern und arbeiten nach den höchsten Qualitätsstandards.",
  },
  {
    icon: <Heart className="w-7 h-7" />,
    title: "Leidenschaft",
    description:
      "Handwerk ist unsere Leidenschaft. Jedes Projekt behandeln wir mit der gleichen Sorgfalt und Hingabe wie unser eigenes Zuhause.",
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: "Vertrauen",
    description:
      "Transparente Kommunikation, ehrliche Preisgestaltung und zuverlässige Ausführung – das ist die Basis unserer Kundenbeziehungen.",
  },
  {
    icon: <Target className="w-7 h-7" />,
    title: "Präzision",
    description:
      "Jede Messung, jede Montage, jede Arbeit wird mit höchster Präzision ausgeführt. Wir lassen keine Details außer Acht.",
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "Teamwork",
    description:
      "Unser eingespieltes Team arbeitet Hand in Hand, um Ihnen das beste Ergebnis zu liefern – pünktlich und im Budget.",
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: "Zuverlässigkeit",
    description:
      "Wir halten unsere Versprechen. Vereinbarte Termine werden eingehalten, Projekte termingerecht abgeschlossen.",
  },
];

const milestones = [
  { year: "2005", title: "Gründung", description: "Domus wird in Frankfurt am Main gegründet" },
  { year: "2008", title: "Expansion", description: "Erweiterung des Teams auf 15 Fachleute" },
  { year: "2012", title: "Zertifizierung", description: "ISO-Zertifizierung und Qualitätsauszeichnung" },
  { year: "2016", title: "100. Projekt", description: "Erfolgreich 100 Großprojekte abgeschlossen" },
  { year: "2020", title: "Digitalisierung", description: "Einführung moderner Planungstools" },
  { year: "2025", title: "Heute", description: "Über 500 Projekte und 50+ Fachexperten" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-[var(--domus-navy)] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--domus-navy)] via-[var(--domus-navy)]/90 to-transparent" />

        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <p className="section-label" style={{ color: "var(--domus-gold)" }}>
              Über Domus
            </p>
            <h1 className="text-white text-5xl md:text-6xl font-black mb-6 leading-tight">
              Wir bauen mit
              <span className="text-[var(--domus-gold)]"> Leidenschaft</span>
            </h1>
            <p className="text-gray-300 text-xl leading-relaxed">
              Seit über 20 Jahren sind wir Ihr vertrauensvoller Partner für hochwertige
              Bau- und Modernisierungslösungen in Frankfurt am Main und Umgebung.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label">Unsere Geschichte</p>
              <h2 className="section-title">
                Zwei Jahrzehnte
                <span className="text-[var(--domus-blue)]"> Exzellenz</span>
              </h2>
              <div className="divider"></div>
              <p className="text-gray-600 leading-relaxed mb-6">
                Domus wurde 2005 mit einer klaren Vision gegründet: Hausbesitzern in Frankfurt
                und Umgebung erstklassige Bau- und Modernisierungsdienstleistungen anzubieten,
                die höchsten Qualitätsstandards entsprechen.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Was als kleines Familienunternehmen begann, ist heute ein etabliertes
                Bauunternehmen mit über 50 qualifizierten Fachleuten und mehr als 500
                erfolgreich abgeschlossenen Projekten.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Unser Erfolg basiert auf einem einfachen Prinzip: Wir behandeln jedes
                Projekt so, als wäre es unser eigenes Zuhause. Diese Einstellung spiegelt
                sich in der Qualität unserer Arbeit und der Zufriedenheit unserer Kunden wider.
              </p>

              <div className="grid grid-cols-3 gap-6 p-6 bg-[var(--domus-off-white)] rounded-lg">
                {[
                  { number: "500+", label: "Projekte" },
                  { number: "20+", label: "Jahre" },
                  { number: "98%", label: "Zufriedenheit" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-black text-[var(--domus-blue)]">{stat.number}</div>
                    <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-lg overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80"
                  alt="Domus Team bei der Arbeit"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[var(--domus-navy)] text-white p-6 rounded-lg shadow-xl">
                <div className="text-4xl font-black text-[var(--domus-gold)]">2005</div>
                <div className="text-sm text-gray-300 mt-1">Gegründet in Frankfurt</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-[var(--domus-off-white)] bg-pattern">
        <div className="container-custom">
          <div className="text-center mb-16">
            <p className="section-label justify-center">Unsere Werte</p>
            <h2 className="section-title">Was uns antreibt</h2>
            <p className="section-subtitle mx-auto text-center">
              Unsere Unternehmenswerte sind die Grundlage für alles, was wir tun.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-[var(--domus-blue)]/20 group"
              >
                <div className="w-14 h-14 bg-[var(--domus-blue)]/10 rounded-lg flex items-center justify-center text-[var(--domus-blue)] mb-5 group-hover:bg-[var(--domus-blue)] group-hover:text-white transition-all duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-[var(--domus-navy)] mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-[var(--domus-navy)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--domus-blue)]/10 rounded-full blur-3xl" />

        <div className="container-custom relative z-10">
          <div className="text-center mb-16">
            <p className="section-label justify-center" style={{ color: "var(--domus-gold)" }}>
              Meilensteine
            </p>
            <h2 className="text-white text-4xl md:text-5xl font-black">
              Unsere Entwicklung
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[var(--domus-blue)]/30 hidden md:block" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-colors">
                      <div className="text-[var(--domus-gold)] font-black text-2xl mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-white font-bold text-lg mb-2">{milestone.title}</h3>
                      <p className="text-gray-400 text-sm">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex w-4 h-4 bg-[var(--domus-gold)] rounded-full border-4 border-[var(--domus-navy)] flex-shrink-0 z-10" />

                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <p className="section-label justify-center">Unser Team</p>
            <h2 className="section-title">Die Experten hinter Domus</h2>
            <p className="section-subtitle mx-auto text-center">
              Unser erfahrenes Team aus qualifizierten Fachleuten steht Ihnen mit Rat und Tat zur Seite.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative mb-5 overflow-hidden rounded-lg">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--domus-navy)]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="font-bold text-[var(--domus-navy)] text-lg">{member.name}</h3>
                <p className="text-[var(--domus-blue)] text-sm font-semibold mt-1">{member.role}</p>
                <p className="text-gray-500 text-xs mt-1">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding-sm bg-[var(--domus-off-white)]">
        <div className="container-custom">
          <div className="text-center mb-10">
            <p className="section-label justify-center">Zertifizierungen</p>
            <h2 className="text-2xl font-bold text-[var(--domus-navy)]">
              Anerkannte Qualität
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {[
              "ISO 9001:2015",
              "TÜV Zertifiziert",
              "Meisterbetrieb",
              "Energieeffizienz-Experte",
              "BVSK Mitglied",
            ].map((cert) => (
              <div
                key={cert}
                className="bg-white border border-gray-200 rounded-lg px-8 py-4 text-center shadow-sm hover:shadow-md transition-shadow hover:border-[var(--domus-blue)]/30"
              >
                <div className="w-8 h-8 bg-[var(--domus-blue)]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-4 h-4 text-[var(--domus-blue)]" />
                </div>
                <p className="font-bold text-[var(--domus-navy)] text-sm">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[var(--domus-blue)]">
        <div className="container-custom text-center">
          <h2 className="text-white text-4xl font-black mb-4">
            Lernen Sie uns persönlich kennen
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Vereinbaren Sie einen kostenlosen Beratungstermin und lassen Sie uns gemeinsam
            Ihr Projekt planen.
          </p>
          <Link href="/contact" className="btn-primary bg-white text-[var(--domus-navy)] hover:bg-gray-100">
            Beratungstermin vereinbaren
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
