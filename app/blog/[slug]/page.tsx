
import { notFound } from "next/navigation";
import BlogArticle from "../../components/BlogArticle";
import { blogPosts, getBlogPost } from "../../data/blog";
import { createSeoMetadata } from "../../lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) notFound();

  return createSeoMetadata(
    "tr",
    `/blog/${slug}`,
    `${post.title.tr} | Cüneyt Tanrıverdi`,
    post.excerpt.tr
  );
}

export default async function BlogPostPage({
  params,
}: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) notFound();

  return <BlogArticle post={post} />;
}
