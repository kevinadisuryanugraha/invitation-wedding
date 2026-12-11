import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Playfair_Display } from "next/font/google";
import { WEDDING_CONFIG } from "@/config/wedding";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A1206",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://invitation-wedding-bay.vercel.app"
  ),
  title: WEDDING_CONFIG.metadata.title,
  description: WEDDING_CONFIG.metadata.description,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: WEDDING_CONFIG.metadata.title,
    description: WEDDING_CONFIG.metadata.description,
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: WEDDING_CONFIG.metadata.ogImage,
        width: 1200,
        height: 630,
        alt: "Ilustrasi Karakter Pengantin Adat Jawa Shaila & Kevin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: WEDDING_CONFIG.metadata.title,
    description: WEDDING_CONFIG.metadata.description,
    images: [WEDDING_CONFIG.metadata.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${playfair.variable} ${dmSans.variable}`}
    >
      <body className="bg-[var(--primary-dark)] text-[var(--accent-cream)] selection:bg-[var(--primary-gold)] selection:text-[var(--primary-dark)]">
        {children}
      </body>
    </html>
  );
}
