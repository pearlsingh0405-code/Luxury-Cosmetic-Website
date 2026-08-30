import type { Metadata } from "next";
import { SearchResultsContent } from "@/components/search/SearchResultsContent";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return <SearchResultsContent initialQuery={q ?? ""} />;
}
