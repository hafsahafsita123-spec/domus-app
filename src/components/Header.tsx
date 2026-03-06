"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Über uns" },
  { href: "/services", label: "Leistungen" },
  { href: "/projects", label: "Projekte" },
  { href: "/contact", label: "Kontakt" },
  { href: "/admin", label: "Admin", admin: true },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[var(--domus-navy)] text-white py-2 hidden md:block">
        <div className="container-custom flex justify-between items-center">
          <p className="text-xs text-gray-400 tracking-wider">
            Professionelle Bau- und Modernisierungslösungen seit 2005
          </p>
          <div className="flex items-center gap-6">
            <a
              href="tel:06924146300"
              className="flex items-center gap-2 text-xs text-gray-300 hover:text-white transition-colors"
            >
              <Phone size={12} />
              069 / 2414630
            </a>
            <span className="text-xs text-gray-400">
              Mo–Fr: 09:00–18:00 Uhr
            </span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[var(--domus-navy)] shadow-2xl py-3"
            : "bg-[var(--domus-navy-light)] py-4"
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-[var(--domus-blue)] rounded flex items-center justify-center group-hover:bg-[var(--domus-blue-light)] transition-colors">
                <span className="text-white font-black text-lg tracking-tight">D</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[var(--domus-gold)] rounded-sm"></div>
            </div>
            <div>
              <span className="text-white font-black text-2xl tracking-widest uppercase">
                DOMUS
              </span>
              <p className="text-[var(--domus-gold)] text-[9px] tracking-[0.25em] uppercase font-medium -mt-1">
                Bau & Modernisierung
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${pathname === link.href ? "active" : ""} ${link.admin ? "text-[var(--domus-gold)]" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/contact" className="btn-primary text-sm py-3 px-6">
              Angebot anfordern
            </Link>
          </div>

          {/* Mobile menu button */}
          <Link
            href="/admin"
            className="lg:hidden text-[var(--domus-gold)] text-xs font-semibold tracking-wider uppercase hover:text-white transition-colors"
          >
            Login
          </Link>
          <button
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu öffnen"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`mobile-menu lg:hidden ${isMobileMenuOpen ? "open" : ""}`}
        style={{ zIndex: 50 }}
      >
        <button
          className="absolute top-5 right-5 text-white p-2 hover:bg-white/10 rounded"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={24} />
        </button>

        <div className="flex flex-col gap-1">
          <div className="mb-6">
            <span className="text-white font-black text-xl tracking-widest">DOMUS</span>
            <p className="text-[var(--domus-gold)] text-[9px] tracking-[0.2em] uppercase">
              Bau & Modernisierung
            </p>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-white py-3 px-4 rounded font-semibold text-sm tracking-wider uppercase transition-all hover:bg-white/10 ${
                pathname === link.href ? "bg-[var(--domus-blue)] text-white" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-6 pt-6 border-t border-white/20">
            <Link href="/contact" className="btn-primary w-full justify-center text-sm">
              Angebot anfordern
            </Link>
          </div>

          <div className="mt-6 pt-4 border-t border-white/20">
            <a
              href="tel:06924146300"
              className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
            >
              <Phone size={16} />
              <div>
                <p className="text-xs text-gray-400">Telefon</p>
                <p className="font-semibold">069 / 2414630</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
