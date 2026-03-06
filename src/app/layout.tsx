import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "DOMUS – Ihr Experte für hochwertige Bau- und Modernisierungslösungen",
    template: "%s | DOMUS Bau & Modernisierung",
  },
  description:
    "Domus ist Ihr zuverlässiger Partner für hochwertige Bau- und Modernisierungslösungen. Spezialisiert auf professionelle Installation von Fenstern, Türen und Dächern in Frankfurt am Main.",
  keywords: [
    "Fenster Installation Frankfurt",
    "Türen Installation Frankfurt",
    "Dach Renovierung Frankfurt",
    "Bau Modernisierung Frankfurt",
    "Domus Bau",
    "Fenster Türen Dächer",
    "Bauunternehmen Frankfurt",
  ],
  authors: [{ name: "DOMUS Bau & Modernisierung" }],
  creator: "DOMUS Bau & Modernisierung",
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://domus-bau.de",
    siteName: "DOMUS Bau & Modernisierung",
    title: "DOMUS – Ihr Experte für hochwertige Bau- und Modernisierungslösungen",
    description:
      "Professionelle Installation von Fenstern, Türen und Dächern. Ihr zuverlässiger Baupartner in Frankfurt am Main.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
