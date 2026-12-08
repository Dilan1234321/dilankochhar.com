import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { personGraph } from "@/lib/profile";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dilankochhar.com"),
  alternates: { canonical: "/" },
  verification: { google: "1RK4XfeCxPli0Q1Sf1taUvfYmzGyjAUxQ4Wnze0y-_I" },
  title: {
    default: "Dilan Kochhar | Educational entrepreneur, founder of Dilly",
    template: "%s | Dilan Kochhar",
  },
  description:
    "Dilan Kochhar is a 20-year-old, self-taught educational entrepreneur. He founded Dilly, an app that teaches kids to be smart with AI, and co-founded the Kochhar Foundation, which built computer labs reaching 6,000+ kids in rural India. He also builds websites, apps and AI systems.",
  keywords: [
    "web developer Tampa Bay",
    "web developer Miami",
    "CRM management",
    "CRM automation",
    "website design",
    "AI agents",
    "Next.js developer",
    "Dilan Kochhar",
    "educational entrepreneur",
    "Dilly app",
    "Kochhar Foundation",
  ],
  openGraph: {
    title: "Dilan Kochhar | Educational entrepreneur, founder of Dilly",
    description:
      "Dilan Kochhar is a 20-year-old, self-taught educational entrepreneur. He founded Dilly and co-founded the Kochhar Foundation, which built computer labs reaching 6,000+ kids in rural India.",
    url: "https://www.dilankochhar.com",
    siteName: "Dilan Kochhar",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dilan Kochhar | Educational entrepreneur, founder of Dilly",
    description:
      "Dilan Kochhar is a 20-year-old, self-taught educational entrepreneur. He founded Dilly and co-founded the Kochhar Foundation, which built computer labs reaching 6,000+ kids in rural India.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-white text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personGraph()).replace(/</g, "\\u003c") }}
        />
        <main>{children}</main>
        <Analytics />
      </body>
    </html>
  );
}
