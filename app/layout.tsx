import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/providers/LenisProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aangan — Come Home to Yourself",
  description:
    "Aangan curates exceptional homes for those who believe a house is more than walls — it is the beginning of a life well-lived. Luxury real estate, reimagined.",
  keywords: [
    "luxury real estate",
    "Aangan homes",
    "premium property",
    "cinematic home tours",
    "luxury bungalow",
  ],
  openGraph: {
    title: "Aangan — Come Home to Yourself",
    description:
      "Luxury real estate curated for those who understand the difference between a house and a home.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/hero-interior.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aangan — Come Home to Yourself",
    description: "Luxury real estate, reimagined.",
    images: ["/hero-interior.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: "Aangan",
              description:
                "Luxury real estate curated for those who understand the difference between a house and a home.",
              url: "https://aangan.homes",
              telephone: "+91-63067606xx",
              email: "abhinav19090@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Kanpur",
                addressRegion: "Uttar Pradesh",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </head>
      <body className="bg-cream text-walnut overflow-x-hidden">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
