import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Providers from "./providers";
import {
  ClientNavbar,
  ClientFooter,
  ClientChatBot,
  ClientResumeLeadDrawer,
  ClientCursor,
  ClientAmbientBlobs,
} from "@/components/GlobalLayoutElements";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zahidhasantonmoy.vercel.app"),
  title: {
    default: "Zahid Hasan Tonmoy | Full-Stack & AI Engineer (Dhaka)",
    template: "%s | Zahid Hasan Tonmoy",
  },
  description:
    "Zahid Hasan Tonmoy — MERN Full-Stack Developer, Data Analyst & AI Agent Builder in Dhaka, Bangladesh. Explore 9+ shipped web, mobile, IoT & ML builds.",
  openGraph: {
    title: "Zahid Hasan Tonmoy | Full-Stack & AI Engineer",
    description:
      "MERN Full-Stack Developer & AI Agent Builder in Dhaka, Bangladesh. Explore shipped projects, case studies, and engineering notes.",
    url: "https://zahidhasantonmoy.vercel.app",
    siteName: "Zahid Hasan Tonmoy's Portfolio",
    images: [
      {
        url: "https://zahidhasantonmoy.vercel.app/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zahid Hasan Tonmoy Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zahid Hasan Tonmoy | Full-Stack & AI Engineer",
    description:
      "MERN Full-Stack Developer & AI Agent Builder in Dhaka, Bangladesh. Explore projects, skills, and technical articles.",
    site: "@zahidhasan_bd",
    creator: "@zahidhasan_bd",
    images: ["https://zahidhasantonmoy.vercel.app/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    types: {
      "application/rss+xml": "https://zahidhasantonmoy.vercel.app/rss.xml",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0E14" },
  ],
};

const corePersonSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://zahidhasantonmoy.vercel.app/#person",
  name: "Zahid Hasan Tonmoy",
  givenName: "Zahid Hasan",
  familyName: "Tonmoy",
  alternateName: "Zahid Tonmoy",
  jobTitle: "MERN Full Stack Developer & AI Agent Developer",
  description:
    "Zahid Hasan Tonmoy is a MERN Full Stack Developer, Data Analyst, and AI Agent Developer based in Dhaka, Bangladesh.",
  url: "https://zahidhasantonmoy.vercel.app",
  image: {
    "@type": "ImageObject",
    url: "https://zahidhasantonmoy.vercel.app/images/profile.jpg",
    width: 800,
    height: 600,
    caption: "Zahid Hasan Tonmoy — MERN Full Stack Developer",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mirpur",
    addressLocality: "Dhaka",
    addressRegion: "Dhaka Division",
    postalCode: "1216",
    addressCountry: "BD",
  },
  email: "mailto:zahidhasantonmoy.dev@gmail.com",
  telephone: "+8801850077786",
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Bangladesh University of Business and Technology (BUBT)",
      sameAs: "https://www.bubt.edu.bd",
    },
    {
      "@type": "EducationalOrganization",
      name: "Dhaka Udyan Government College",
    },
    {
      "@type": "EducationalOrganization",
      name: "Moharkaya High School",
    },
  ],
  award: "Project Showcase (SE Mode) 2nd Place 2024 — BUBT CSE Dept",
  knowsAbout: [
    "MERN Stack",
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "Supabase",
    "Python",
    "Machine Learning",
    "AI Agent Development",
    "Flutter",
  ],
  knowsLanguage: [
    { "@type": "Language", name: "English", alternateName: "en" },
    { "@type": "Language", name: "Bengali", alternateName: "bn" },
  ],
  sameAs: [
    "https://github.com/zahidhasantonmoy",
    "https://www.linkedin.com/in/zahidhasantonmoy/",
    "https://www.facebook.com/zahidhasantonmoybd",
    "https://x.com/zahidhasan_bd",
    "https://medium.com/@zahidhasantonmoy",
    "https://dev.to/zahidhasantonmoy",
    "https://buymeacoffee.com/zahidhasantonmoy",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://zahidhasantonmoy.vercel.app/#website",
  name: "Zahid Hasan Tonmoy's Portfolio",
  url: "https://zahidhasantonmoy.vercel.app",
  description:
    "Portfolio of Zahid Hasan Tonmoy — MERN Full Stack Developer, Data Analyst & AI Agent Developer based in Dhaka, Bangladesh.",
  inLanguage: "en",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://zahidhasantonmoy.vercel.app/blog?search={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="geo.region" content="BD-13" />
        <meta name="geo.placename" content="Dhaka, Bangladesh" />
        <meta name="geo.position" content="23.8103;90.4125" />
        <meta name="ICBM" content="23.8103, 90.4125" />
        <meta
          name="google-site-verification"
          content="-eYrJsU0hcmA8pqXUHm7_eB0wJ4RNDp_46BntwN6-z8"
        />
        <meta name="msvalidate.01" content="E05CF9D899277A036BD52256D00652CC" />
        <meta name="author" content="Zahid Hasan Tonmoy" />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="AI-readable site summary"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="AI-readable full site context"
        />
        <link
          rel="alternate"
          type="application/json"
          href="/api/about"
          title="Structured portfolio data"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Zahid Hasan Tonmoy's Blog"
          href="https://zahidhasantonmoy.vercel.app/rss.xml"
        />
      </head>
      <body
        className={`${plusJakarta.className} ${plusJakarta.variable} ${outfit.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
        style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(corePersonSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Providers>
          <ClientAmbientBlobs />
          <ClientCursor />
          <ClientNavbar />
          <div className="relative z-10">{children}</div>
          <div className="relative z-10">
            <ClientFooter />
          </div>
          <ClientChatBot />
          <ClientResumeLeadDrawer />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
