
import { notFound } from "next/navigation";
import Home from "../page";
import { LanguageProvider } from "../context/LanguageContext";
import { createSeoMetadata } from "../lib/seo";
import type { SiteLanguage } from "../lib/i18n";

type Props = {
  params: Promise<{ lang: string }>;
};

function resolveLanguage(lang: string): SiteLanguage {
  switch (lang) {
    case "ru":
      return "ru";
    case "kk":
      return "kz";
    case "en":
      return "en";
    default:
      notFound();
  }
}

export function generateStaticParams() {
  return [
    { lang: "ru" },
    { lang: "kk" },
    { lang: "en" },
  ];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const language = resolveLanguage(lang);

  return createSeoMetadata(language);
}

export default async function LocalizedHome({ params }: Props) {
  const { lang } = await params;
  const language = resolveLanguage(lang);

  return (
    <LanguageProvider initialLanguage={language}>
      <Home />
    </LanguageProvider>
  );
}
