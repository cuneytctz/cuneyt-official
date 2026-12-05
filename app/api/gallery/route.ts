import { readdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-static";

export async function GET() {
  const directory = path.join(
    process.cwd(),
    "public",
    "images",
    "gallery"
  );

  const files = await readdir(directory);

  const excludedFiles = [
    "A6691D8B-0A46-47D9-8F91-2379F4DCAAAB.jpeg",
    "FB_IMG_1574346894623.jpeg",
    "20141127_114753_Original.jpeg",
    "Screenshot_2019-11-07-23-47-30-288_com.instagram.android.png",
    "Screenshot_2019-11-07-23-46-24-878_com.instagram.android.png",
    "Screenshot_2019-11-07-23-46-01-007_com.instagram.android.png",
  ];

  const images = files
    .filter((file) =>
      /\.(jpg|jpeg|png|webp|avif)$/i.test(file)
    )
    .filter((file) => !excludedFiles.includes(file))
    .sort()
    .map((file) => `/images/gallery/${encodeURIComponent(file)}`);

  return NextResponse.json(images);
}
