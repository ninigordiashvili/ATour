import type { Metadata } from "next";
import { getDocumentsContent } from "@/src/lib/content";
import DocumentsContent from "@/src/components/DocumentsContent";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function DocumentsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const content = getDocumentsContent(locale);

  return <DocumentsContent content={content} />;
}
