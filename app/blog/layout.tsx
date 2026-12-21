
import type { Metadata } from "next";
import { createSeoMetadata } from "../lib/seo";

export const metadata: Metadata = createSeoMetadata(
  "tr",
  "/blog",
  "Blog | Cüneyt Tanrıverdi",
  "Cüneyt Tanrıverdi'nin hayat, girişimcilik, tecrübeler, kültür ve yaşam üzerine kişisel yazıları."
);

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
