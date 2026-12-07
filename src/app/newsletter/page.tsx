import type { Metadata } from "next";
import NewsletterClient from "./NewsletterClient";

export const metadata: Metadata = {
  title: "Newsletter — Engineering Dispatches",
  description:
    "Subscribe to Zahid Hasan Tonmoy's newsletter for MERN, Next.js, PostgreSQL, and AI Agent engineering articles in English & বাংলা.",
  alternates: {
    canonical: "https://zahidhasantonmoy.vercel.app/newsletter",
  },
  openGraph: {
    title: "Engineering Dispatches Newsletter | Zahid Hasan Tonmoy",
    description:
      "Get notified about new full-stack case studies, Next.js/PostgreSQL architecture notes, and AI agent tutorials.",
    url: "https://zahidhasantonmoy.vercel.app/newsletter",
    type: "website",
    images: [
      {
        url: "https://zahidhasantonmoy.vercel.app/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zahid Hasan Tonmoy — Engineering Dispatches Newsletter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Dispatches Newsletter | Zahid Hasan Tonmoy",
    description:
      "Full-stack case studies, Next.js & PostgreSQL guides, and applied AI insights.",
    images: ["https://zahidhasantonmoy.vercel.app/images/og-image.jpg"],
  },
};

export default function NewsletterPage() {
  return <NewsletterClient />;
}
