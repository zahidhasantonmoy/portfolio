import type { Metadata } from "next";
import NewsletterClient from "./NewsletterClient";

export const metadata: Metadata = {
  title: "Newsletter | Zahid Hasan Tonmoy — Engineering & AI Dispatches",
  description:
    "Subscribe to occasional engineering notes from Zahid Hasan Tonmoy covering MERN Stack, Next.js, AI Agents, PostgreSQL, and lessons from real production systems (English & বাংলা).",
  openGraph: {
    title: "Newsletter | Zahid Hasan Tonmoy",
    description:
      "Occasional engineering notes on full-stack web architecture and AI agent systems.",
    url: "https://zahidhasantonmoy.vercel.app/newsletter",
    type: "website",
    images: [
      {
        url: "https://zahidhasantonmoy.vercel.app/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zahid Hasan Tonmoy Newsletter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Newsletter | Zahid Hasan Tonmoy",
    description:
      "Occasional engineering notes on full-stack web architecture and AI agent systems.",
    images: ["https://zahidhasantonmoy.vercel.app/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://zahidhasantonmoy.vercel.app/newsletter",
  },
};

export default function NewsletterPage() {
  return <NewsletterClient />;
}
