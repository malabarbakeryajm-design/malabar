import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import SmoothScroll from "@/components/SmoothScroll";
import LoadingScreen from "@/components/LoadingScreen";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-cormorant", // Keeping the variable name the same so Tailwind config doesn't break
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-dm-sans", // Keeping the variable name the same so Tailwind config doesn't break
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://malabarbakery.ae"),
  title: {
    default: "Malabar Bakery LLC | Premium Bakery & Food Manufacturer in UAE",
    template: "%s | Malabar Bakery LLC",
  },
  description:
    "Established in 2005 in Ajman, Malabar Bakery LLC is a leading UAE bakery and food manufacturer producing 100+ authentic South Indian snacks, breads, cakes, puffs, biscuits, and ready-to-cook items.",
  keywords: [
    "Malabar Bakery",
    "Malabar Bakery LLC",
    "UAE bakery",
    "Ajman bakery",
    "South Indian snacks UAE",
    "wholesale bakery UAE",
    "breads",
    "puffs",
    "samosas",
    "ready to cook parotta",
    "HALAL HACCP ISO bakery UAE",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" }
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" }
    ],
    shortcut: ["/favicon.ico"]
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "https://malabarbakery.ae",
    siteName: "Malabar Bakery LLC",
    title: "Malabar Bakery LLC | Premium Bakery & Food Manufacturer in UAE",
    description: "Taste. Tradition. Trust. Serving 100+ authentic bakery & South Indian snack items across all 7 Emirates of the UAE since 2005.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Malabar Bakery LLC" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Malabar Bakery LLC | Premium Bakery in UAE",
    description: "Taste. Tradition. Trust. Serving authentic bakery & South Indian snack items across the UAE since 2005.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: "Malabar Bakery LLC",
    url: "https://malabarbakery.ae",
    logo: "https://malabarbakery.ae/icon.png",
    image: "https://malabarbakery.ae/og-image.jpg",
    description:
      "Established in 2005, Malabar Bakery LLC is a HACCP & ISO-certified UAE bakery and food manufacturing company in Ajman producing 100+ products.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ajman",
      addressCountry: "AE",
    },
    areaServed: "AE",
    foundingDate: "2005",
  };

  return (
    <html lang="en">
      <body className={`${playfair.variable} ${montserrat.variable} antialiased bg-brand-offwhite text-brand-text min-h-screen flex flex-col`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LoadingScreen />
        <SmoothScroll>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}
