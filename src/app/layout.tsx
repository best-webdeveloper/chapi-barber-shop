import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display, Bebas_Neue, Cinzel, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { LanguageProvider } from "@/hooks/use-language";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

// Premium unique fonts for hero typography
const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "CHAPI Barber Shop | Premium Barbershop in Hawassa",
  description:
    "Chapi Barber Shop — Hawassa's most loved barbershop. Premium cuts, iconic style, and an experience that's always fun, always happy. VIP, normal & child sections. From 200 birr.",
  keywords: [
    "Chapi Barber Shop",
    "barber shop Hawassa",
    "Hawassa barber",
    "premium barber Ethiopia",
    "haircut Hawassa",
    "fade cut",
    "barber shop",
    "VIP barber",
    "kids haircut",
  ],
  authors: [{ name: "Chapi Barber Shop" }],
  metadataBase: new URL("https://chapibarber.shop"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CHAPI Barber Shop | Premium Barbershop in Hawassa",
    description:
      "Premium cuts. Iconic style. Always fun, always happy. Visit Chapi Barber Shop in Hawassa — VIP, normal & child sections.",
    siteName: "Chapi Barber Shop",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "CHAPI Barber Shop — Premium Barbershop in Hawassa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CHAPI Barber Shop | Premium Barbershop in Hawassa",
    description: "Premium cuts. Iconic style. Always fun, always happy.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  category: "business",
  manifest: "/manifest.webmanifest",
  applicationName: "CHAPI Barber Shop",
  appleWebApp: {
    capable: true,
    title: "CHAPI Barber Shop",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: true,
    address: false,
    email: false,
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/icon-192.png"],
  },
};

// Viewport + theme-color (Next.js 16 viewport export). viewport-fit=cover is
// required for iOS safe-area / notch support when installed as a PWA.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d4a056" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0806" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// JSON-LD structured data for LocalBusiness (BarberShop)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "CHAPI Barber Shop",
  description:
    "Hawassa's most loved barbershop. Premium cuts, iconic style, and an experience that's always fun, always happy. VIP, normal & child sections.",
  image: "/og-image.svg",
  telephone: "+251954763871",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Gabriel to Marsil Road, 1st floor, Robe Gym building",
    addressLocality: "Hawassa",
    addressCountry: "ET",
  },
  priceRange: "200-600 ETB",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "09:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "18:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "12000",
  },
  sameAs: [
    "https://www.instagram.com/chapi_lv",
    "https://www.tiktok.com/@chapi_lv",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Unregister stale service workers in dev mode — prevents the
            "module factory is not available" error caused by cached stale
            JS bundles. In production, the SW is registered by <PWAInstall>. */}
        {process.env.NODE_ENV !== 'production' && (
          <script
            dangerouslySetInnerHTML={{
              __html: `if('serviceWorker' in navigator){navigator.serviceWorker.getRegistrations().then(function(r){r.forEach(function(s){s.unregister()})}).catch(function(){})}`
            }}
          />
        )}
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${bebas.variable} ${cinzel.variable} ${cormorant.variable} font-sans antialiased bg-background text-foreground`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
        <Toaster />
        <SonnerToaster position="top-center" richColors />
      </body>
    </html>
  );
}
