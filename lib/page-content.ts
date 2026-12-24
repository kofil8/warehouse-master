import fs from "node:fs";
import path from "node:path";

export type ExtractedPage = {
  html: string;
  title: string;
  description: string;
  canonical: string | null;
};

const blockedScripts =
  /<script[^>]+src="(?:[^"]*(?:main\.js|file-preview\.js|jquery-3\.5\.1|min\.dc5e7f18c8|webflow\.|maps\.googleapis\.com)[^"]*)"[^>]*><\/script>/gi;

export function readPage(route: string): ExtractedPage | null {
  const file = route
    ? path.join(process.cwd(), "content", route, "index.html")
    : path.join(process.cwd(), "content", "index.html");

  if (!fs.existsSync(file)) return null;

  const source = fs.readFileSync(file, "utf8");
  const headMatch = source.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  const inlineHeadScripts = (headMatch?.[1] || "")
    .match(/<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?<\/script>/gi)
    ?.join("") || "";
  const bodyMatch = source.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  const body = bodyMatch?.[1] || source;

  const titleMatch = source.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descriptionMatch = source.match(
    /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i,
  );
  const canonicalMatch = source.match(
    /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i,
  );

  const html = `${body}${inlineHeadScripts}`.replace(blockedScripts, "");

  return {
    html,
    title: titleMatch?.[1].replace(/&amp;/g, "&") || "DallasWarehouse",
    description: descriptionMatch?.[1] || "DallasWarehouse",
    canonical: canonicalMatch?.[1] || null,
  };
}
