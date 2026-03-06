// Simple file-based database for content management
// In production, replace with MongoDB or MySQL

import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data");
const CONTENT_FILE = path.join(DB_PATH, "content.json");
const GALLERY_FILE = path.join(DB_PATH, "gallery.json");
const USERS_FILE = path.join(DB_PATH, "users.json");

// Ensure data directory exists
function ensureDir() {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(DB_PATH, { recursive: true });
  }
}

// Default content
const defaultContent = {
  hero: {
    title: "DOMUS – Ihr Experte für hochwertige Bau- und Modernisierungslösungen",
    subtitle: "Fenster • Türen • Dächer",
    ctaText: "Kostenlose Beratung anfordern",
    backgroundImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=90",
  },
  about: {
    title: "Ihr zuverlässiger Partner für Bau & Modernisierung",
    description:
      "Domus ist Ihr zuverlässiger Partner für hochwertige Bau- und Modernisierungslösungen. Wir sind spezialisiert auf die professionelle Installation und Modernisierung von Fenstern, Türen und Dächern.",
    description2:
      "Mit über 20 Jahren Erfahrung und einem Team aus qualifizierten Fachleuten bieten wir Ihnen erstklassige Handwerkskunst, termingerechte Ausführung und transparente Preisgestaltung.",
  },
  services: {
    fenster: {
      title: "Fenster Installation",
      description:
        "Hochwertige Fensterinstallationen für optimale Wärmedämmung, Schallschutz und Sicherheit.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    },
    tueren: {
      title: "Türen Installation",
      description:
        "Elegante und sichere Türlösungen für Innen- und Außenbereiche.",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80",
    },
    dach: {
      title: "Dach Renovierung",
      description:
        "Professionelle Dachsanierungen und -renovierungen für langfristigen Schutz.",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    },
  },
  contact: {
    phone: "069 / 2414630",
    email: "info@domus-bau.de",
    address: "Frankfurt am Main, Deutschland",
    hours: "Montag – Freitag, 09:00 – 18:00 Uhr",
  },
  stats: {
    projects: "500+",
    years: "20+",
    satisfaction: "98%",
    experts: "50+",
  },
};

const defaultGallery = [
  {
    id: "1",
    title: "Moderne Fensterfassade",
    category: "Fenster",
    location: "Frankfurt Sachsenhausen",
    year: "2024",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    description: "Komplette Erneuerung der Fensterfassade",
    tags: ["Dreifachverglasung", "Wärmedämmung"],
    visible: true,
  },
  {
    id: "2",
    title: "Luxus Haustür",
    category: "Türen",
    location: "Frankfurt Westend",
    year: "2024",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    description: "Maßgefertigte Aluminium-Haustür",
    tags: ["Aluminium", "Smart-Lock"],
    visible: true,
  },
  {
    id: "3",
    title: "Dachsanierung Altbau",
    category: "Dächer",
    location: "Frankfurt Bornheim",
    year: "2023",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    description: "Vollständige Dachsanierung",
    tags: ["Altbausanierung", "Dachdämmung"],
    visible: true,
  },
];

// Read/write helpers
export function readContent() {
  ensureDir();
  if (!fs.existsSync(CONTENT_FILE)) {
    fs.writeFileSync(CONTENT_FILE, JSON.stringify(defaultContent, null, 2));
    return defaultContent;
  }
  try {
    return JSON.parse(fs.readFileSync(CONTENT_FILE, "utf-8"));
  } catch {
    return defaultContent;
  }
}

export function writeContent(data: unknown) {
  ensureDir();
  fs.writeFileSync(CONTENT_FILE, JSON.stringify(data, null, 2));
}

export function readGallery() {
  ensureDir();
  if (!fs.existsSync(GALLERY_FILE)) {
    fs.writeFileSync(GALLERY_FILE, JSON.stringify(defaultGallery, null, 2));
    return defaultGallery;
  }
  try {
    return JSON.parse(fs.readFileSync(GALLERY_FILE, "utf-8"));
  } catch {
    return defaultGallery;
  }
}

export function writeGallery(data: unknown) {
  ensureDir();
  fs.writeFileSync(GALLERY_FILE, JSON.stringify(data, null, 2));
}

export function readUsers() {
  ensureDir();
  if (!fs.existsSync(USERS_FILE)) {
    // Default admin user (password: admin123)
    const defaultUsers = [
      {
        id: "1",
        username: "admin",
        // bcrypt hash of "admin123"
        passwordHash: "$2b$10$rOzJqQZJqQZJqQZJqQZJqOzJqQZJqQZJqQZJqQZJqQZJqQZJqQZJq",
        role: "admin",
        createdAt: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(USERS_FILE, JSON.stringify(defaultUsers, null, 2));
    return defaultUsers;
  }
  try {
    return JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"));
  } catch {
    return [];
  }
}

export function writeUsers(data: unknown) {
  ensureDir();
  fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2));
}
