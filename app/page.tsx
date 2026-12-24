import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import RawHtmlPage from "../components/RawHtmlPage";

export const metadata: Metadata = {
  title: "Storage Facilities, Units & Office Spaces in Dallas, TX | DallasWarehouse.com",
  description: "Discover secure storage facilities, units, and office space in Dallas, TX.",
};

export default function HomePage() {
  const file = path.join(process.cwd(), "content", "index.html");
  const html = fs.readFileSync(file, "utf8");
  const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  const inlineHeadScripts = (headMatch?.[1] || "")
    .match(/<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?<\/script>/gi)
    ?.join("") || "";
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  const body = bodyMatch ? bodyMatch[1] : html;
  const cleanBody = body
    .replace(/<script src="assets\/js\/file-preview\.js"><\/script>/gi, "")
    .replace(/<script src="[^"]*\/assets\/js\/main\.js"><\/script>/gi, "")
    .replace(/<script src="https:\/\/d3e54v103j8qbb\.cloudfront\.net[^"]*"><\/script>/gi, "")
    .replace(/<script src="https:\/\/cdn\.prod\.website-files\.com[^"]*"><\/script>/gi, "")
    .replace(/<script[^>]+src="https:\/\/maps\.googleapis\.com[^"]*"[^>]*><\/script>/gi, "");

  return <RawHtmlPage html={cleanBody + inlineHeadScripts} />;
}
