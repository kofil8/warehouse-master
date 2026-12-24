import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RawHtmlPage from "../../components/RawHtmlPage";

const routeFiles = [
  "",
  "about",
  "blog",
  "contact",
  "legal",
  "locations",
  "locations/3233-irving-blvd-5015-sharp",
  "locations/crown-rd-dallas",
  "locations/east-shady-grove",
  "locations/goodnight",
  "locations/goodnight-lane-11229",
  "locations/grissom-ln-dallas",
  "locations/joefield-rd-dallas",
  "locations/merrell-rd-dallas",
  "locations/peters-road-irving",
  "payment",
  "tenant-request",
  "units",
  "units/3233-irving-blvd-suite-100",
  "units/5015-sharp-st",
  "waiting-list",
];

function htmlFileForRoute(parts: string[]) {
  const route = parts.join("/");
  if (!routeFiles.includes(route)) return null;
  return route ? path.join(process.cwd(), "content", route, "index.html") : path.join(process.cwd(), "content", "index.html");
}

function extractHtml(html: string) {
  const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  const inlineHeadScripts = (headMatch?.[1] || "")
    .match(/<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?<\/script>/gi)
    ?.join("") || "";
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  const body = bodyMatch ? bodyMatch[1] : html;
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descriptionMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);

  return {
    body: body
      .replace(/<script src="assets\/js\/file-preview\.js"><\/script>/gi, "")
      .replace(/<script src="[^"]*\/assets\/js\/main\.js"><\/script>/gi, "")
      .replace(/<script src="https:\/\/d3e54v103j8qbb\.cloudfront\.net[^"]*"><\/script>/gi, "")
      .replace(/<script src="https:\/\/cdn\.prod\.website-files\.com[^"]*"><\/script>/gi, "")
      .replace(/<script[^>]+src="https:\/\/maps\.googleapis\.com[^"]*"[^>]*><\/script>/gi, "")
      + inlineHeadScripts,
    title: titleMatch ? titleMatch[1].replace(/&amp;/g, "&") : "DallasWarehouse",
    description: descriptionMatch ? descriptionMatch[1] : "DallasWarehouse",
    canonical: canonicalMatch ? canonicalMatch[1] : null,
  };
}

export function generateStaticParams() {
  return routeFiles.filter(Boolean).map((route) => ({ slug: route.split("/") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const file = htmlFileForRoute(resolvedParams.slug || []);
  if (!file || !fs.existsSync(file)) return {};
  const extracted = extractHtml(fs.readFileSync(file, "utf8"));
  return {
    title: extracted.title,
    description: extracted.description,
    alternates: extracted.canonical ? { canonical: extracted.canonical } : undefined,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const resolvedParams = await params;
  const file = htmlFileForRoute(resolvedParams.slug || []);
  if (!file || !fs.existsSync(file)) notFound();
  const extracted = extractHtml(fs.readFileSync(file, "utf8"));
  return <RawHtmlPage html={extracted.body} />;
}
