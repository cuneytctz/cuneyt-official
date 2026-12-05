import { readdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-static";

const excludedPhotos = [
  "20141127_114753_Original.jpeg",
  "Screenshot_2019-11-07-23-47-30-288_com.instagram.android.png",
  "FB_IMG_1574346894623.jpeg",
  "A6691D8B-0A46-47D9-8F91-2379F4DCAAAB.jpeg",
];

export async function GET() {
  const directory = path.join(
    process.cwd(),
    "public",
    "images",
    "gallery"
  );

  const files = await readdir(directory);

  const images = files
    .filter((file) =>
      /\.(jpg|jpeg|png|webp|avif)$/i.test(file)
    )
    .filter((file) => !excludedPhotos.includes(file))
    .sort()
    .map((file) => `/images/gallery/${encodeURIComponent(file)}`);

  return NextResponse.json(images);
}
