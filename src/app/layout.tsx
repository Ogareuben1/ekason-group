import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ekasongroup.com"),
  title: {
    default: "Ekason Group | Luxury Real Estate, Resort & Philanthropy",
    template: "%s | Ekason Group",
  },
  description:
    "Ekason Group is a premier corporate conglomerate offering luxury real estate development, boutique resort stays, and sustainable philanthropic programs.",
  keywords: [
    "Ekason Group",
    "Ekason Real Estate",
    "Ekason Resort and Lounge",
    "Ekason Foundation",
    "Luxury Real Estate Lagos",
    "Commercial Property Nigeria",
    "Boutique Resorts VIP Lounge",
  ],
  authors: [{ name: "Ekason Group Media" }],
  creator: "Ekason Group",
  publisher: "Ekason Group",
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
  openGraph: {
    title: "Ekason Group | Luxury Real Estate, Resort & Philanthropy",
    description:
      "Delivering high-value real estate investments, luxury resort lounge experiences, and community transformation.",
    url: "https://www.ekasongroup.com",
    siteName: "Ekason Group",
    images: [
      {
        url: "/Ekason-logo.PNG",
        width: 1200,
        height: 630,
        alt: "Ekason Group Corporate Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ekason Group",
    description:
      "Premier real estate developments, luxury lounge stays, and sustainable philanthropic projects.",
    images: ["/Ekason-logo.PNG"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Ekason Group",
    url: "https://www.ekasongroup.com",
    logo: "https://www.ekasongroup.com/Ekason-logo.PNG",
    sameAs: [
      "https://facebook.com/ekasongroup",
      "https://instagram.com/ekasongroup",
      "https://linkedin.com/company/ekasongroup",
    ],
    description:
      "Multi-sector business enterprise delivering premier real estate investments, hospitality, and social development.",
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-white text-[#1A1A1A] font-sans">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}