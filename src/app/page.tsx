import type { Metadata } from "next";
import HomePageContent from "./home-page-content";
import { sql } from "@/lib/db";
import { getGitHubStats } from "@/lib/github-stats";
import { getAllCaseStudies } from "@/lib/case-studies";
import { getPublishedPosts } from "@/lib/blog";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Zahid Hasan Tonmoy | Full-Stack & AI Engineer (Dhaka)",
  description:
    "Zahid Hasan Tonmoy — MERN Full-Stack Developer, Data Analyst & AI Agent Builder in Dhaka, Bangladesh. Explore 9+ shipped web, mobile, IoT & ML builds.",
  alternates: {
    canonical: "https://zahidhasantonmoy.vercel.app",
    languages: {
      "en-US": "https://zahidhasantonmoy.vercel.app",
      "bn-BD": "https://zahidhasantonmoy.vercel.app/bn/blog",
      "x-default": "https://zahidhasantonmoy.vercel.app",
    },
  },
};

const homepageFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is Zahid Hasan Tonmoy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Zahid Hasan Tonmoy is a MERN Full Stack Developer, Data Analyst, and AI Agent Developer based in Dhaka, Bangladesh. He is pursuing a B.Sc in Computer Science & Engineering at Bangladesh University of Business and Technology (BUBT) and has delivered 9+ projects across web apps, mobile apps, cybersecurity, IoT, and machine learning.",
      },
    },
    {
      "@type": "Question",
      name: "What technologies does Zahid Hasan Tonmoy specialize in?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Zahid specializes in MongoDB, Express.js, React, Node.js, Next.js, TypeScript, PostgreSQL, and Supabase for full-stack web systems. For data science and AI, he uses Python, Pandas, NumPy, TensorFlow, Keras, PyTorch, and Scikit-learn, plus Flutter for mobile apps.",
      },
    },
    {
      "@type": "Question",
      name: "What projects has Zahid Hasan Tonmoy built?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Zahid has built 9+ projects including Flexpath (Flutter & Supabase gig-economy app), Gold Price Predictor (Python & Scikit-learn regression model), Curious Cart BD (Next.js e-commerce), Jerseyvault (React & Supabase e-commerce), Vortex Shield (AES-GCM & Argon2id encryption suite), LocalDrop Pro (WebRTC P2P PWA), Halarnati, OffenseOrbit, and Smart Drainage System (ESP32 IoT).",
      },
    },
    {
      "@type": "Question",
      name: "Is Zahid Hasan Tonmoy available for freelance or full-time work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Zahid Hasan Tonmoy is available for freelance projects, contract builds, and full-time software or AI engineering roles remotely worldwide and in Dhaka, Bangladesh.",
      },
    },
  ],
};

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://zahidhasantonmoy.vercel.app/#service",
  name: "Zahid Hasan Tonmoy - Full Stack & AI Solutions",
  image: "https://zahidhasantonmoy.vercel.app/images/profile.jpg",
  url: "https://zahidhasantonmoy.vercel.app",
  telephone: "+8801850077786",
  email: "zahidhasantonmoy.dev@gmail.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mirpur",
    addressLocality: "Dhaka",
    addressRegion: "Dhaka Division",
    postalCode: "1216",
    addressCountry: "BD",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 23.8103,
    longitude: 90.4125,
  },
  areaServed: [
    { "@type": "Country", name: "Bangladesh" },
    { "@type": "AdministrativeArea", name: "Worldwide" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software & AI Development Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "MERN & Next.js Full Stack Web Development",
          description:
            "Production-ready web applications using Next.js, React, Node.js, TypeScript, MongoDB, and PostgreSQL.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Agent & Machine Learning Solutions",
          description:
            "Custom LLM integrations, autonomous AI workflows, predictive ML models, and data analytics.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Flutter Mobile App Development",
          description: "Cross-platform mobile apps backed by Supabase and Firebase.",
        },
      },
    ],
  },
};

export default async function Home() {
  const [projects, skills, githubStats, publishedCaseStudies, latestPosts] = await Promise.all([
    sql`SELECT * FROM projects ORDER BY display_order ASC, created_at DESC`.catch(() => undefined),
    sql`SELECT * FROM skills ORDER BY display_order ASC, created_at DESC`.catch(() => undefined),
    getGitHubStats("zahidhasantonmoy").catch(() => null),
    getAllCaseStudies({ status: "published" }).catch(() => []),
    getPublishedPosts({ limit: 3 }).catch(() => []),
  ]);

  const publishedCaseStudySlugs = publishedCaseStudies.map((cs) => cs.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
      />
      <HomePageContent
        dbProjects={projects}
        dbSkills={skills}
        githubStats={githubStats}
        publishedCaseStudySlugs={publishedCaseStudySlugs}
        latestPosts={latestPosts}
      />
    </>
  );
}
