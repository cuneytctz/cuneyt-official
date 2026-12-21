
import type { Metadata } from "next";
import {
  siteUrl,
  localizedPath,
  languageAlternates,
  type SiteLanguage,
} from "./i18n";

const seo = {
  tr: {
    title: "Cüneyt Tanrıverdi | Girişimci – Almatı, Kazakistan",
    description:
      "Cüneyt Tanrıverdi'nin resmi kişisel web sitesi. İstanbul'dan Almatı'ya uzanan yaşam hikâyesi, girişimcilik, kültür, futbol, yazılar, şiir ve müzik.",
    locale: "tr_TR",
  },
  ru: {
    title: "Джунейт Танрыверди | Предприниматель – Алматы, Казахстан",
    description:
      "Официальный личный сайт Джунейта Танрыверди. Жизненный путь от Стамбула до Алматы, предпринимательство, культура, футбол, статьи, поэзия и музыка.",
    locale: "ru_RU",
  },
  kz: {
    title: "Джунейт Танрыверди | Кәсіпкер – Алматы, Қазақстан",
    description:
      "Джунейт Танрывердидің ресми жеке сайты. Ыстанбұлдан Алматыға дейінгі өмір жолы, кәсіпкерлік, мәдениет, футбол, мақалалар, поэзия және музыка.",
    locale: "kk_KZ",
  },
  en: {
    title: "Cuneyt Tanriverdi | Entrepreneur – Almaty, Kazakhstan",
    description:
      "Official personal website of Cuneyt Tanriverdi. A life journey from Istanbul to Almaty, entrepreneurship, culture, football, articles, poetry and music.",
    locale: "en_US",
  },
};

export function createSeoMetadata(
  language: SiteLanguage,
  path = "/",
  customTitle?: string,
  customDescription?: string
): Metadata {
  const data = seo[language];
  const title = customTitle ?? data.title;
  const description = customDescription ?? data.description;
  const url = `${siteUrl}${localizedPath(language, path)}`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Cüneyt Tanrıverdi",
      type: "website",
      locale: data.locale,
      images: [
        {
          url: "/images/profile.jpg",
          alt: "Cüneyt Tanrıverdi",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/profile.jpg"],
    },
  };
}
