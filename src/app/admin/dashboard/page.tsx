"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Image,
  Settings,
  LogOut,
  Menu,
  X,
  Save,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Edit3,
  CheckCircle,
  AlertCircle,
  Home,
  Wrench,
  Phone,
} from "lucide-react";
import Link from "next/link";

type ContentData = {
  hero?: {
    title?: string;
    subtitle?: string;
    ctaText?: string;
    backgroundImage?: string;
  };
  about?: {
    title?: string;
    description?: string;
    description2?: string;
  };
  services?: {
    fenster?: { title?: string; description?: string; image?: string };
    tueren?: { title?: string; description?: string; image?: string };
    dach?: { title?: string; description?: string; image?: string };
  };
  contact?: {
    phone?: string;
    email?: string;
    address?: string;
    hours?: string;
  };
  stats?: {
    projects?: string;
    years?: string;
    satisfaction?: string;
    experts?: string;
  };
};

type GalleryItem = {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
  tags: string[];
  visible: boolean;
};

const navItems = [
  { id: "overview", label: "Übersicht", icon: LayoutDashboard },
  { id: "hero", label: "Hero Bereich", icon: Home },
  { id: "about", label: "Über uns", icon: FileText },
  { id: "services", label: "Leistungen", icon: Wrench },
  { id: "gallery", label: "Galerie", icon: Image },
  { id: "contact", label: "Kontakt", icon: Phone },
  { id: "settings", label: "Einstellungen", icon: Settings },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [content, setContent] = useState<ContentData>({});
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [newGalleryItem, setNewGalleryItem] = useState({
    title: "",
    category: "Fenster",
    location: "",
    year: new Date().getFullYear().toString(),
    image: "",
    description: "",
    tags: "",
  });

  const fetchData = useCallback(async () => {
    try {
      const [contentRes, galleryRes] = await Promise.all([
        fetch("/api/admin/content"),
        fetch("/api/admin/gallery"),
      ]);

      if (contentRes.status === 401 || galleryRes.status === 401) {
        router.push("/admin/login");
        return;
      }

      const contentData = await contentRes.json();
      const galleryData = await galleryRes.json();
      setContent(contentData);
      setGallery(galleryData);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const handleSaveContent = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (res.ok) {
        setSaveStatus("success");
        setTimeout(() => setSaveStatus("idle"), 3000);
      } else {
        setSaveStatus("error");
      }
    } catch {
      setSaveStatus("error");
    } finally {
      setSaving(false);
    }
  };

  const handleAddGalleryItem = async () => {
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newGalleryItem,
          tags: newGalleryItem.tags.split(",").map((t) => t.trim()).filter(Boolean),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setGallery([...gallery, data.item]);
        setNewGalleryItem({
          title: "",
          category: "Fenster",
          location: "",
          year: new Date().getFullYear().toString(),
          image: "",
          description: "",
          tags: "",
        });
      }
    } catch (error) {
      console.error("Add gallery error:", error);
    }
  };

  const handleToggleGalleryVisibility = async (item: GalleryItem) => {
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...item, visible: !item.visible }),
      });
      if (res.ok) {
        setGallery(gallery.map((g) => (g.id === item.id ? { ...g, visible: !g.visible } : g)));
      }
    } catch (error) {
      console.error("Toggle visibility error:", error);
    }
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (!confirm("Möchten Sie dieses Element wirklich löschen?")) return;
    try {
      const res = await fetch(`/api/admin/gallery?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setGallery(gallery.filter((g) => g.id !== id));
      }
    } catch (error) {
      console.error("Delete gallery error:", error);
    }
  };

  const updateContent = (path: string, value: string) => {
    const keys = path.split(".");
    setContent((prev) => {
      const updated = { ...prev };
      let current: Record<string, unknown> = updated as Record<string, unknown>;
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]] as Record<string, unknown>;
      }
      current[keys[keys.length - 1]] = value;
      return updated;
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--domus-navy)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--domus-blue)]/30 border-t-[var(--domus-blue)] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/60">Laden...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[var(--domus-navy)] transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:static lg:inset-auto`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 bg-[var(--domus-blue)] rounded flex items-center justify-center">
                <span className="text-white font-black">D</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[var(--domus-gold)] rounded-sm"></div>
            </div>
            <div>
              <span className="text-white font-black tracking-widest text-sm">DOMUS</span>
              <p className="text-[var(--domus-gold)] text-[8px] tracking-[0.2em] uppercase -mt-0.5">
                Admin Panel
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 flex-1">
          <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-3 px-2">
            Navigation
          </p>
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveSection(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      activeSection === item.id
                        ? "bg-[var(--domus-blue)] text-white"
                        : "text-gray-400 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-white/10">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3 py-2.5 text-gray-400 hover:text-white text-sm transition-colors mb-2"
          >
            <Eye size={18} />
            Website ansehen
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 text-red-400 hover:bg-red-500/10 rounded-lg text-sm transition-colors"
          >
            <LogOut size={18} />
            Abmelden
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div>
              <h1 className="font-bold text-[var(--domus-navy)] text-lg">
                {navItems.find((n) => n.id === activeSection)?.label || "Dashboard"}
              </h1>
              <p className="text-gray-500 text-xs">DOMUS Admin Panel</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {saveStatus === "success" && (
              <div className="flex items-center gap-2 text-green-600 text-sm">
                <CheckCircle size={16} />
                Gespeichert!
              </div>
            )}
            {saveStatus === "error" && (
              <div className="flex items-center gap-2 text-red-600 text-sm">
                <AlertCircle size={16} />
                Fehler!
              </div>
            )}
            {activeSection !== "overview" && activeSection !== "gallery" && activeSection !== "settings" && (
              <button
                onClick={handleSaveContent}
                disabled={saving}
                className="flex items-center gap-2 bg-[var(--domus-blue)] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[var(--domus-blue-light)] transition-colors disabled:opacity-50"
              >
                {saving ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Save size={16} />
                )}
                Speichern
              </button>
            )}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          {/* Overview */}
          {activeSection === "overview" && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  { label: "Galerie Bilder", value: gallery.length, icon: Image, color: "bg-blue-500" },
                  { label: "Sichtbare Bilder", value: gallery.filter((g) => g.visible).length, icon: Eye, color: "bg-green-500" },
                  { label: "Versteckte Bilder", value: gallery.filter((g) => !g.visible).length, icon: EyeOff, color: "bg-yellow-500" },
                  { label: "Inhaltsbereiche", value: 5, icon: FileText, color: "bg-purple-500" },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center text-white`}>
                          <Icon size={20} />
                        </div>
                        <span className="text-3xl font-black text-[var(--domus-navy)]">{stat.value}</span>
                      </div>
                      <p className="text-gray-500 text-sm">{stat.label}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="font-bold text-[var(--domus-navy)] mb-4">Schnellzugriff</h3>
                  <div className="space-y-2">
                    {navItems.slice(1, -1).map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setActiveSection(item.id)}
                          className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg text-left transition-colors group"
                        >
                          <div className="w-8 h-8 bg-[var(--domus-blue)]/10 rounded-lg flex items-center justify-center text-[var(--domus-blue)] group-hover:bg-[var(--domus-blue)] group-hover:text-white transition-all">
                            <Icon size={16} />
                          </div>
                          <span className="text-sm font-medium text-gray-700">{item.label} bearbeiten</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="font-bold text-[var(--domus-navy)] mb-4">Letzte Galerie-Bilder</h3>
                  <div className="space-y-3">
                    {gallery.slice(0, 4).map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[var(--domus-navy)] truncate">{item.title}</p>
                          <p className="text-xs text-gray-500">{item.category} • {item.year}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${item.visible ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                          {item.visible ? "Sichtbar" : "Versteckt"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Hero Section */}
          {activeSection === "hero" && (
            <div className="max-w-3xl">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-bold text-[var(--domus-navy)] text-lg mb-6">Hero Bereich bearbeiten</h2>
                <div className="space-y-5">
                  <div>
                    <label className="form-label">Haupttitel</label>
                    <input
                      type="text"
                      value={content.hero?.title || ""}
                      onChange={(e) => updateContent("hero.title", e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Untertitel</label>
                    <input
                      type="text"
                      value={content.hero?.subtitle || ""}
                      onChange={(e) => updateContent("hero.subtitle", e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">CTA Button Text</label>
                    <input
                      type="text"
                      value={content.hero?.ctaText || ""}
                      onChange={(e) => updateContent("hero.ctaText", e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Hintergrundbild URL</label>
                    <input
                      type="url"
                      value={content.hero?.backgroundImage || ""}
                      onChange={(e) => updateContent("hero.backgroundImage", e.target.value)}
                      className="form-input"
                    />
                    {content.hero?.backgroundImage && (
                      <div className="mt-3 rounded-lg overflow-hidden h-32">
                        <img
                          src={content.hero.backgroundImage}
                          alt="Hero Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* About Section */}
          {activeSection === "about" && (
            <div className="max-w-3xl">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-bold text-[var(--domus-navy)] text-lg mb-6">Über uns bearbeiten</h2>
                <div className="space-y-5">
                  <div>
                    <label className="form-label">Titel</label>
                    <input
                      type="text"
                      value={content.about?.title || ""}
                      onChange={(e) => updateContent("about.title", e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Beschreibung (Absatz 1)</label>
                    <textarea
                      rows={4}
                      value={content.about?.description || ""}
                      onChange={(e) => updateContent("about.description", e.target.value)}
                      className="form-input resize-none"
                    />
                  </div>
                  <div>
                    <label className="form-label">Beschreibung (Absatz 2)</label>
                    <textarea
                      rows={4}
                      value={content.about?.description2 || ""}
                      onChange={(e) => updateContent("about.description2", e.target.value)}
                      className="form-input resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Services Section */}
          {activeSection === "services" && (
            <div className="max-w-3xl space-y-6">
              {(["fenster", "tueren", "dach"] as const).map((service) => {
                const labels: Record<string, string> = {
                  fenster: "Fenster Installation",
                  tueren: "Türen Installation",
                  dach: "Dach Renovierung",
                };
                return (
                  <div key={service} className="bg-white rounded-xl p-6 shadow-sm">
                    <h2 className="font-bold text-[var(--domus-navy)] text-lg mb-6">
                      {labels[service]}
                    </h2>
                    <div className="space-y-5">
                      <div>
                        <label className="form-label">Titel</label>
                        <input
                          type="text"
                          value={content.services?.[service]?.title || ""}
                          onChange={(e) => updateContent(`services.${service}.title`, e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label className="form-label">Beschreibung</label>
                        <textarea
                          rows={3}
                          value={content.services?.[service]?.description || ""}
                          onChange={(e) => updateContent(`services.${service}.description`, e.target.value)}
                          className="form-input resize-none"
                        />
                      </div>
                      <div>
                        <label className="form-label">Bild URL</label>
                        <input
                          type="url"
                          value={content.services?.[service]?.image || ""}
                          onChange={(e) => updateContent(`services.${service}.image`, e.target.value)}
                          className="form-input"
                        />
                        {content.services?.[service]?.image && (
                          <div className="mt-3 rounded-lg overflow-hidden h-32">
                            <img
                              src={content.services[service]?.image}
                              alt={labels[service]}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Gallery Section */}
          {activeSection === "gallery" && (
            <div>
              {/* Add new item */}
              <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
                <h2 className="font-bold text-[var(--domus-navy)] text-lg mb-6 flex items-center gap-2">
                  <Plus size={20} />
                  Neues Bild hinzufügen
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Titel</label>
                    <input
                      type="text"
                      value={newGalleryItem.title}
                      onChange={(e) => setNewGalleryItem({ ...newGalleryItem, title: e.target.value })}
                      className="form-input"
                      placeholder="Projekttitel"
                    />
                  </div>
                  <div>
                    <label className="form-label">Kategorie</label>
                    <select
                      value={newGalleryItem.category}
                      onChange={(e) => setNewGalleryItem({ ...newGalleryItem, category: e.target.value })}
                      className="form-input"
                    >
                      <option>Fenster</option>
                      <option>Türen</option>
                      <option>Dächer</option>
                      <option>Komplettsanierung</option>
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Standort</label>
                    <input
                      type="text"
                      value={newGalleryItem.location}
                      onChange={(e) => setNewGalleryItem({ ...newGalleryItem, location: e.target.value })}
                      className="form-input"
                      placeholder="Frankfurt Sachsenhausen"
                    />
                  </div>
                  <div>
                    <label className="form-label">Jahr</label>
                    <input
                      type="text"
                      value={newGalleryItem.year}
                      onChange={(e) => setNewGalleryItem({ ...newGalleryItem, year: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="form-label">Bild URL</label>
                    <input
                      type="url"
                      value={newGalleryItem.image}
                      onChange={(e) => setNewGalleryItem({ ...newGalleryItem, image: e.target.value })}
                      className="form-input"
                      placeholder="https://..."
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="form-label">Beschreibung</label>
                    <textarea
                      rows={2}
                      value={newGalleryItem.description}
                      onChange={(e) => setNewGalleryItem({ ...newGalleryItem, description: e.target.value })}
                      className="form-input resize-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="form-label">Tags (kommagetrennt)</label>
                    <input
                      type="text"
                      value={newGalleryItem.tags}
                      onChange={(e) => setNewGalleryItem({ ...newGalleryItem, tags: e.target.value })}
                      className="form-input"
                      placeholder="Wärmedämmung, Schallschutz"
                    />
                  </div>
                </div>
                <button
                  onClick={handleAddGalleryItem}
                  disabled={!newGalleryItem.title || !newGalleryItem.image}
                  className="mt-4 flex items-center gap-2 bg-[var(--domus-blue)] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[var(--domus-blue-light)] transition-colors disabled:opacity-50"
                >
                  <Plus size={16} />
                  Hinzufügen
                </button>
              </div>

              {/* Gallery list */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-bold text-[var(--domus-navy)] text-lg mb-6">
                  Galerie verwalten ({gallery.length} Bilder)
                </h2>
                <div className="space-y-4">
                  {gallery.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-center gap-4 p-4 rounded-lg border ${
                        item.visible ? "border-gray-200 bg-white" : "border-gray-100 bg-gray-50"
                      }`}
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[var(--domus-navy)] truncate">{item.title}</p>
                        <p className="text-sm text-gray-500">{item.category} • {item.location} • {item.year}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {item.tags?.slice(0, 2).map((tag) => (
                            <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => handleToggleGalleryVisibility(item)}
                          className={`p-2 rounded-lg transition-colors ${
                            item.visible
                              ? "text-green-600 hover:bg-green-50"
                              : "text-gray-400 hover:bg-gray-100"
                          }`}
                          title={item.visible ? "Verstecken" : "Anzeigen"}
                        >
                          {item.visible ? <Eye size={18} /> : <EyeOff size={18} />}
                        </button>
                        <button
                          onClick={() => handleDeleteGalleryItem(item.id)}
                          className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                          title="Löschen"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Contact Section */}
          {activeSection === "contact" && (
            <div className="max-w-3xl">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-bold text-[var(--domus-navy)] text-lg mb-6">Kontaktdaten bearbeiten</h2>
                <div className="space-y-5">
                  <div>
                    <label className="form-label">Telefonnummer</label>
                    <input
                      type="text"
                      value={content.contact?.phone || ""}
                      onChange={(e) => updateContent("contact.phone", e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">E-Mail</label>
                    <input
                      type="email"
                      value={content.contact?.email || ""}
                      onChange={(e) => updateContent("contact.email", e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Adresse</label>
                    <input
                      type="text"
                      value={content.contact?.address || ""}
                      onChange={(e) => updateContent("contact.address", e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Öffnungszeiten</label>
                    <input
                      type="text"
                      value={content.contact?.hours || ""}
                      onChange={(e) => updateContent("contact.hours", e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="bg-white rounded-xl p-6 shadow-sm mt-6">
                <h2 className="font-bold text-[var(--domus-navy)] text-lg mb-6">Statistiken bearbeiten</h2>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { key: "projects", label: "Projekte" },
                    { key: "years", label: "Jahre Erfahrung" },
                    { key: "satisfaction", label: "Kundenzufriedenheit" },
                    { key: "experts", label: "Fachexperten" },
                  ].map((stat) => (
                    <div key={stat.key}>
                      <label className="form-label">{stat.label}</label>
                      <input
                        type="text"
                        value={content.stats?.[stat.key as keyof typeof content.stats] || ""}
                        onChange={(e) => updateContent(`stats.${stat.key}`, e.target.value)}
                        className="form-input"
                        placeholder="z.B. 500+"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Settings */}
          {activeSection === "settings" && (
            <div className="max-w-3xl">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-bold text-[var(--domus-navy)] text-lg mb-6 flex items-center gap-2">
                  <Edit3 size={20} />
                  Passwort ändern
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="form-label">Aktuelles Passwort</label>
                    <input type="password" className="form-input" placeholder="••••••••" />
                  </div>
                  <div>
                    <label className="form-label">Neues Passwort</label>
                    <input type="password" className="form-input" placeholder="••••••••" />
                  </div>
                  <div>
                    <label className="form-label">Passwort bestätigen</label>
                    <input type="password" className="form-input" placeholder="••••••••" />
                  </div>
                  <button className="btn-primary text-sm">
                    <Save size={16} />
                    Passwort ändern
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm mt-6">
                <h2 className="font-bold text-[var(--domus-navy)] text-lg mb-4">System Info</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">Version</span>
                    <span className="font-medium">1.0.0</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">Framework</span>
                    <span className="font-medium">Next.js 16</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">Galerie Bilder</span>
                    <span className="font-medium">{gallery.length}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-500">Status</span>
                    <span className="text-green-600 font-medium flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Online
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
