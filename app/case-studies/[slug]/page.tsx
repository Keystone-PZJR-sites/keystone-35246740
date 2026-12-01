import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/site/work/case-study";
import { CASE_STUDIES, caseStudy } from "@/site/work/content";

// Only the studies written have a page; any other slug is a 404 rather than a render.
export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const study = caseStudy((await params).slug);
  if (!study) return {};
  return {
    title: `${study.name} | Keystone`,
    description: study.description,
    robots: { index: false, follow: false },
    openGraph: { images: [{ url: study.photos.header.src, alt: study.photos.header.alt }] },
  };
}

export default async function CaseStudyRoute({ params }: { params: Promise<{ slug: string }> }) {
  const study = caseStudy((await params).slug);
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
