import type { Metadata } from "next";
import { BlockRenderer } from "@/components/home/BlockRenderer";
import { homepageBlocks } from "@/lib/data/homepage";
import { brand } from "@/lib/data/site-settings";

export const metadata: Metadata = {
  title: `${brand.name} — ${brand.tagline}`,
  description: brand.descriptor,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <BlockRenderer blocks={homepageBlocks} />;
}
