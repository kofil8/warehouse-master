import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RawHtmlPage from "../../components/RawHtmlPage";
import { readPage } from "../../lib/page-content";
import { routeFiles } from "../../lib/routes";

export function generateStaticParams() {
  return routeFiles.filter(Boolean).map((route) => ({ slug: route.split("/") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const route = (resolvedParams.slug || []).join("/");
  const page = readPage(route);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: page.canonical ? { canonical: page.canonical } : undefined,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const resolvedParams = await params;
  const route = (resolvedParams.slug || []).join("/");
  const page = readPage(route);
  if (!page) notFound();
  return <RawHtmlPage html={page.html} />;
}
