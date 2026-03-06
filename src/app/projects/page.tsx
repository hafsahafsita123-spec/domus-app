"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const categories = ["Alle", "Fenster", "Türen", "Dächer", "Komplettsanierung"];

const projects = [
  {
    id: 1,
    title: "Moderne Fensterfassade Mehrfamilienhaus",
    category: "Fenster",
    location: "Frankfurt Sachsenhausen",
    year: "2024",
    description: "Komplette Erneuerung der Fensterfassade eines 6-stöckigen Mehrfamilienhauses mit energieeffizienten Dreifachverglasungsfenstern.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    tags: ["Dreifachverglasung", "Wärmedämmung", "Mehrfamilienhaus"],
  },
  {
    id: 2,
    title: "Luxus Haustür Villa",
    category: "Türen",
    location: "Frankfurt Westend",
    year: "2024",
    description: "Installation einer maßgefertigten Aluminium-Haustür mit integriertem Smart-Lock-System für eine exklusive Villa.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    tags: ["Aluminium", "Smart-Lock", "Maßanfertigung"],
  },
  {
    id: 3,
    title: "Dachsanierung Altbau",
    category: "Dächer",
    location: "Frankfurt Bornheim",
    year: "2023",
    description: "Vollständige Dachsanierung eines Gründerzeithauses mit neuer Dämmung und modernen Dachziegeln.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    tags: ["Altbausanierung", "Dachdämmung", "Dachziegel"],
  },
  {
    id: 4,
    title: "Komplettsanierung Einfamilienhaus",
    category: "Komplettsanierung",
    location: "Frankfurt Nordend",
    year: "2023",
    description: "Umfassende Modernisierung eines Einfamilienhauses: neue Fenster, Haustür und Dachsanierung in einem Projekt.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    tags: ["Komplettsanierung", "Fenster", "Türen", "Dach"],
  },
  {
    id: 5,
    title: "Schallschutzfenster Stadthaus",
    category: "Fenster",
    location: "Frankfurt Innenstadt",
    year: "2023",
    description: "Installation von Schallschutzfenstern der Klasse 5 in einem Stadthaus nahe der Hauptverkehrsstraße.",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80",
    tags: ["Schallschutz", "Klasse 5", "Stadthaus"],
  },
  {
    id: 6,
    title: "Sicherheitstüren Bürogebäude",
    category: "Türen",
    location: "Frankfurt Sachsenhausen",
    year: "2023",
    description: "Einbau von 12 Sicherheitstüren RC3 in einem modernen Bürogebäude mit elektronischem Zugangssystem.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    tags: ["RC3", "Bürogebäude", "Zugangssystem"],
  },
  {
    id: 7,
    title: "Flachdach Sanierung",
    category: "Dächer",
    location: "Frankfurt Gallus",
    year: "2022",
    description: "Komplette Erneuerung eines Flachdachs mit moderner Abdichtung und Begrünungssystem.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    tags: ["Flachdach", "Abdichtung", "Begrünung"],
  },
  {
    id: 8,
    title: "Holz-Aluminium Fenster",
    category: "Fenster",
    location: "Frankfurt Sachsenhausen",
    year: "2022",
    description: "Einbau von hochwertigen Holz-Aluminium-Fenstern in einem denkmalgeschützten Gebäude.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    tags: ["Holz-Aluminium", "Denkmalschutz", "Maßanfertigung"],
  },
  {
    id: 9,
    title: "Terrassentür & Wintergarten",
    category: "Türen",
    location: "Frankfurt Sachsenhausen",
    year: "2022",
    description: "Installation einer großformatigen Hebe-Schiebe-Tür für den Übergang zum Wintergarten.",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80",
    tags: ["Hebe-Schiebe", "Wintergarten", "Großformat"],
  },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("Alle");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredProjects =
    activeCategory === "Alle"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const openLightbox = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setLightboxIndex(filteredProjects.findIndex((p) => p.id === project.id));
  };

  const closeLightbox = () => setSelectedProject(null);

  const prevProject = () => {
    const newIndex = (lightboxIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setLightboxIndex(newIndex);
    setSelectedProject(filteredProjects[newIndex]);
  };

  const nextProject = () => {
    const newIndex = (lightboxIndex + 1) % filteredProjects.length;
    setLightboxIndex(newIndex);
    setSelectedProject(filteredProjects[newIndex]);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-[var(--domus-navy)] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--domus-navy)] via-[var(--domus-navy)]/90 to-transparent" />

        <div className="container-custom relative z-10 text-center">
          <p className="section-label justify-center" style={{ color: "var(--domus-gold)" }}>
            Referenzen
          </p>
          <h1 className="text-white text-5xl md:text-6xl font-black mb-6">
            Unsere Projekte
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed">
            Entdecken Sie eine Auswahl unserer erfolgreich abgeschlossenen Projekte –
            von der Fensterinstallation bis zur Komplettsanierung.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Filter */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-[var(--domus-navy)] text-white shadow-lg"
                    : "bg-[var(--domus-off-white)] text-gray-600 hover:bg-[var(--domus-blue)]/10 hover:text-[var(--domus-blue)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Count */}
          <p className="text-gray-500 text-sm text-center mb-8">
            {filteredProjects.length} Projekte gefunden
          </p>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="gallery-item rounded-lg overflow-hidden shadow-md cursor-pointer group"
                style={{ height: index % 5 === 0 ? "400px" : "300px" }}
                onClick={() => openLightbox(project)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="gallery-overlay">
                  <div className="w-full">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[var(--domus-gold)] text-xs font-bold tracking-wider uppercase">
                          {project.category} • {project.year}
                        </span>
                        <h3 className="text-white font-bold text-lg mt-1 leading-tight">
                          {project.title}
                        </h3>
                        <p className="text-white/70 text-sm mt-1">{project.location}</p>
                      </div>
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 ml-3 group-hover:bg-[var(--domus-blue)] transition-colors">
                        <ZoomIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="bg-white/10 text-white/80 text-xs px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding-sm bg-[var(--domus-navy)]">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Abgeschlossene Projekte" },
              { number: "20+", label: "Jahre Erfahrung" },
              { number: "98%", label: "Kundenzufriedenheit" },
              { number: "50+", label: "Fachexperten" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-[var(--domus-gold)] text-4xl font-black">{stat.number}</div>
                <div className="text-gray-400 text-sm mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[var(--domus-blue)]">
        <div className="container-custom text-center">
          <h2 className="text-white text-4xl font-black mb-4">
            Ihr Projekt könnte das nächste sein
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Kontaktieren Sie uns für eine kostenlose Beratung und lassen Sie uns
            gemeinsam Ihr Projekt planen.
          </p>
          <Link href="/contact" className="btn-primary bg-white text-[var(--domus-navy)] hover:bg-gray-100">
            Projekt anfragen
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Lightbox */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full bg-[var(--domus-navy)] rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Navigation */}
            <button
              onClick={prevProject}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextProject}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronRight size={20} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-64 md:h-auto">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <span className="text-[var(--domus-gold)] text-xs font-bold tracking-wider uppercase">
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <h3 className="text-white text-2xl font-black mt-2 mb-2">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{selectedProject.location}</p>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[var(--domus-blue)]/20 text-[var(--domus-blue-light)] text-xs px-3 py-1 rounded-full border border-[var(--domus-blue)]/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="btn-primary text-sm"
                  onClick={closeLightbox}
                >
                  Ähnliches Projekt anfragen
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-xs">
              {lightboxIndex + 1} / {filteredProjects.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
