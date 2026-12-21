
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import { createSeoMetadata } from "./lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.cuneyttanriverdi.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: createSeoMetadata("tr").alternates,

  title: {
    default: "Cüneyt Tanrıverdi | Girişimci – Almatı, Kazakistan",
    template: "%s | Cüneyt Tanrıverdi",
  },

  description:
    "Cüneyt Tanrıverdi'nin resmi kişisel web sitesi. İstanbul'dan Almatı'ya uzanan yaşam hikâyesi, girişimcilik, CTZ Group, Türk dünyası, kültür, futbol, yazılar, şiir ve müzik.",

  keywords: [
    "Cüneyt Tanrıverdi",
    "Cuneyt Tanriverdi",
    "Джунейт Танрыверди",
    "Танрыверди Джунейт",
    "Cüneyt Tanrıverdi Almatı",
    "Cuneyt Tanriverdi Kazakhstan",
    "Cüneyt Tanrıverdi CTZ Group",
    "Türk girişimci Kazakistan",
    "CTZ Group",
    "ALTAY FC",
    "Almaty",
    "Kazakhstan",
    "Entrepreneur",
    "Industrial Refrigeration",
    "Cold Storage",
  ],

  authors: [
    {
      name: "Cüneyt Tanrıverdi",
      url: siteUrl,
    },
  ],

  creator: "Cüneyt Tanrıverdi",
  publisher: "Cüneyt Tanrıverdi",

  openGraph: {
    title: "Cüneyt Tanrıverdi | Official Personal Website",
    description:
      "From Istanbul to Almaty. Entrepreneurship, life experiences, culture, football, articles, poetry and music.",
    url: siteUrl,
    siteName: "Cüneyt Tanrıverdi",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/profile.jpg",
        alt: "Cüneyt Tanrıverdi",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Cüneyt Tanrıverdi",
    description:
      "Official personal website. Entrepreneurship, culture, football, life experiences and music.",
    images: ["/images/profile.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,

  name: "Cüneyt Tanrıverdi",
  sameAs: [
    "https://www.linkedin.com/in/c%C3%BCneyt-tanr%C4%B1verdi-07a98a55/",
    "https://www.instagram.com/cuneyt.tanriverdi/",
    "https://www.facebook.com/tanriverdicuneyt",
  ],
  alternateName: [
    "Cuneyt Tanriverdi",
    "Джунейт Танрыверди",
    "Танрыверди Джунейт",
  ],

  url: siteUrl,
  image: `${siteUrl}/images/profile.jpg`,

  description:
    "Turkish entrepreneur based in Almaty, Kazakhstan. Founder of CTZ Group, with interests in culture, football, writing, poetry and music.",

  birthPlace: {
    "@type": "Place",
    name: "Istanbul, Turkey",
  },

  homeLocation: {
    "@type": "Place",
    name: "Almaty, Kazakhstan",
  },

  jobTitle: "Entrepreneur and General Director",

  worksFor: {
    "@type": "Organization",
    name: "CTZ Group",
    url: "https://www.ctzgroup.kz",
  },

  knowsLanguage: [
    "tr",
    "ru",
    "kk",
  ],

  knowsAbout: [
    "Entrepreneurship",
    "Industrial Refrigeration",
    "Cold Storage",
    "Business Management",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "Cüneyt Tanrıverdi",
  alternateName: "Cuneyt Tanriverdi",
  inLanguage: ["tr", "en", "ru", "kk"],
  publisher: {
    "@id": `${siteUrl}/#person`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

       <LanguageProvider initialLanguage="tr">{children}</LanguageProvider>

      </body>
    </html>
  );
}
