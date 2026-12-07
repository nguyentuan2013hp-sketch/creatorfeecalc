import type { Metadata } from "next";
import { COMPARISONS } from "@/data/comparisons";
import { buildCompareMetadata, renderComparePage } from "@/lib/builders/compareBuilder";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildCompareMetadata(slug, "zh");
}

export default async function ComparePage({ params }: PageProps) {
  const { slug } = await params;
  return renderComparePage(slug, "zh");
}
