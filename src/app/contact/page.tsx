"use client";

import { useState } from "react";
import { Phone, Clock, MapPin, Mail, Send, CheckCircle, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setStatus("success");
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
  };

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

        <div className="container-custom relative z-10 text-center">
          <p className="section-label justify-center" style={{ color: "var(--domus-gold)" }}>
            Kontakt
          </p>
          <h1 className="text-white text-5xl md:text-6xl font-black mb-6">
            Sprechen Sie mit uns
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed">
            Wir freuen uns auf Ihre Anfrage. Kontaktieren Sie uns für eine kostenlose
            Beratung und ein unverbindliches Angebot.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-black text-[var(--domus-navy)] mb-8">
                Kontaktinformationen
              </h2>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-[var(--domus-blue)]/10 rounded-lg flex items-center justify-center text-[var(--domus-blue)] flex-shrink-0 group-hover:bg-[var(--domus-blue)] group-hover:text-white transition-all duration-300">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">
                      Telefon
                    </p>
                    <a
                      href="tel:06924146300"
                      className="text-[var(--domus-navy)] font-bold text-lg hover:text-[var(--domus-blue)] transition-colors"
                    >
                      069 / 2414630
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-[var(--domus-blue)]/10 rounded-lg flex items-center justify-center text-[var(--domus-blue)] flex-shrink-0 group-hover:bg-[var(--domus-blue)] group-hover:text-white transition-all duration-300">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">
                      E-Mail
                    </p>
                    <a
                      href="mailto:info@domus-bau.de"
                      className="text-[var(--domus-navy)] font-bold hover:text-[var(--domus-blue)] transition-colors"
                    >
                      info@domus-bau.de
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-[var(--domus-blue)]/10 rounded-lg flex items-center justify-center text-[var(--domus-blue)] flex-shrink-0 group-hover:bg-[var(--domus-blue)] group-hover:text-white transition-all duration-300">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">
                      Geschäftszeiten
                    </p>
                    <p className="text-[var(--domus-navy)] font-bold">Montag – Freitag</p>
                    <p className="text-[var(--domus-navy)] font-bold">09:00 – 18:00 Uhr</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-[var(--domus-blue)]/10 rounded-lg flex items-center justify-center text-[var(--domus-blue)] flex-shrink-0 group-hover:bg-[var(--domus-blue)] group-hover:text-white transition-all duration-300">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">
                      Standort
                    </p>
                    <p className="text-[var(--domus-navy)] font-bold">Frankfurt am Main</p>
                    <p className="text-gray-500 text-sm">Deutschland</p>
                  </div>
                </div>
              </div>

              {/* Quick contact */}
              <div className="bg-[var(--domus-navy)] rounded-xl p-6">
                <h3 className="text-white font-bold mb-3">Sofort erreichbar</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Rufen Sie uns direkt an für eine schnelle Beratung.
                </p>
                <a
                  href="tel:06924146300"
                  className="btn-primary w-full justify-center text-sm"
                >
                  <Phone size={16} />
                  069 / 2414630
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-[var(--domus-off-white)] rounded-xl p-8 md:p-10">
                <h2 className="text-2xl font-black text-[var(--domus-navy)] mb-2">
                  Kostenlose Beratung anfordern
                </h2>
                <p className="text-gray-500 text-sm mb-8">
                  Füllen Sie das Formular aus und wir melden uns innerhalb von 24 Stunden bei Ihnen.
                </p>

                {status === "success" ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-[var(--domus-navy)] mb-2">
                      Vielen Dank!
                    </h3>
                    <p className="text-gray-600">
                      Ihre Anfrage wurde erfolgreich gesendet. Wir melden uns innerhalb von 24 Stunden bei Ihnen.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="btn-outline mt-6"
                    >
                      Neue Anfrage senden
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="form-label">
                          Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Ihr vollständiger Name"
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label className="form-label">
                          E-Mail <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="ihre@email.de"
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="form-label">Telefon</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Ihre Telefonnummer"
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label className="form-label">Leistung</label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="form-input"
                        >
                          <option value="">Bitte wählen...</option>
                          <option value="fenster">Fenster Installation</option>
                          <option value="tueren">Türen Installation</option>
                          <option value="dach">Dach Renovierung</option>
                          <option value="komplett">Komplettsanierung</option>
                          <option value="beratung">Allgemeine Beratung</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="form-label">
                        Nachricht <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Beschreiben Sie Ihr Projekt oder Ihre Anfrage..."
                        className="form-input resize-none"
                      />
                    </div>

                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="privacy"
                        required
                        className="mt-1 w-4 h-4 accent-[var(--domus-blue)]"
                      />
                      <label htmlFor="privacy" className="text-sm text-gray-600">
                        Ich stimme der Verarbeitung meiner Daten gemäß der{" "}
                        <a href="/datenschutz" className="text-[var(--domus-blue)] hover:underline">
                          Datenschutzerklärung
                        </a>{" "}
                        zu. <span className="text-red-500">*</span>
                      </label>
                    </div>

                    {status === "error" && (
                      <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
                        <AlertCircle size={16} />
                        <span className="text-sm">
                          Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.
                        </span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="btn-primary w-full justify-center py-4 text-base"
                    >
                      {status === "loading" ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Wird gesendet...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Anfrage senden
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding-sm bg-[var(--domus-off-white)]">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-[var(--domus-navy)]">Unser Standort</h2>
            <p className="text-gray-500 mt-2">Frankfurt am Main, Deutschland</p>
          </div>

          {/* Google Maps Placeholder */}
          <div className="rounded-xl overflow-hidden shadow-lg h-96 bg-[var(--domus-navy-light)] relative">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <MapPin className="w-12 h-12 text-[var(--domus-gold)] mb-4" />
              <h3 className="text-xl font-bold mb-2">DOMUS Bau & Modernisierung</h3>
              <p className="text-gray-400">Frankfurt am Main, Deutschland</p>
              <a
                href="https://maps.google.com/?q=Frankfurt+am+Main"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6 text-sm"
              >
                In Google Maps öffnen
              </a>
            </div>
            {/* Decorative grid */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="section-label justify-center">FAQ</p>
            <h2 className="section-title">Häufig gestellte Fragen</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "Wie lange dauert eine Fensterinstallation?",
                a: "Die Dauer hängt von der Anzahl der Fenster ab. Ein einzelnes Fenster wird in der Regel innerhalb von 2-4 Stunden eingebaut. Bei größeren Projekten planen wir gemeinsam einen Zeitrahmen.",
              },
              {
                q: "Bieten Sie eine Garantie auf Ihre Arbeiten?",
                a: "Ja, wir bieten 5 Jahre Garantie auf alle unsere Montagearbeiten. Zusätzlich gelten die Herstellergarantien für die verwendeten Materialien.",
              },
              {
                q: "Ist die Erstberatung wirklich kostenlos?",
                a: "Ja, die Erstberatung und das Aufmaß vor Ort sind vollständig kostenlos und unverbindlich. Wir erstellen Ihnen ein detailliertes Angebot ohne versteckte Kosten.",
              },
              {
                q: "In welchem Gebiet sind Sie tätig?",
                a: "Wir sind hauptsächlich in Frankfurt am Main und dem Rhein-Main-Gebiet tätig. Bei größeren Projekten sind wir auch in weiteren Regionen Hessens aktiv.",
              },
              {
                q: "Wie schnell können Sie mit einem Projekt beginnen?",
                a: "Nach der Auftragserteilung können wir in der Regel innerhalb von 2-4 Wochen mit der Ausführung beginnen. Bei dringenden Fällen versuchen wir, schneller zu reagieren.",
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="group bg-[var(--domus-off-white)] rounded-lg overflow-hidden"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-[var(--domus-navy)] hover:bg-gray-100 transition-colors list-none">
                  {faq.q}
                  <span className="text-[var(--domus-blue)] text-xl font-light ml-4 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-200 pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
