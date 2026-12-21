
import { notFound } from "next/navigation";
import BlogArticle from "../../../components/BlogArticle";
import { blogPosts, getBlogPost } from "../../../data/blog";
import { LanguageProvider } from "../../../context/LanguageContext";
import { createSeoMetadata } from "../../../lib/seo";
import type { SiteLanguage } from "../../../lib/i18n";

type Props = {
  params: Promise<{
    lang: string;
    slug: string;
  }>;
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
  return ["ru", "kk", "en"].flatMap((lang) =>
    blogPosts.map((post) => ({
      lang,
      slug: post.slug,
    }))
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  const language = resolveLanguage(lang);
  const post = getBlogPost(slug);

  if (!post) notFound();

  return createSeoMetadata(
    language,
    `/blog/${slug}`,
    `${post.title[language]} | Cüneyt Tanrıverdi`,
    post.excerpt[language]
  );
}

export default async function LocalizedBlogPost({
  params,
}: Props) {
  const { lang, slug } = await params;
  const language = resolveLanguage(lang);
  const post = getBlogPost(slug);

  if (!post) notFound();

  return (
    <LanguageProvider initialLanguage={language}>
      <BlogArticle post={post} />
    </LanguageProvider>
  );
}
