import type { Metadata } from "next";
import { STANDALONE_PLATFORMS } from "@/data/platforms";
import { buildPlatformMetadata, renderPlatformPage } from "@/lib/builders/platformBuilder";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return STANDALONE_PLATFORMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildPlatformMetadata(slug, "ja");
}

export default async function PlatformCalculatorPage({ params }: PageProps) {
  const { slug } = await params;
  return renderPlatformPage(slug, "ja");
}
