import type { Metadata } from "next";
import RawHtmlPage from "../components/RawHtmlPage";
import { readPage } from "../lib/page-content";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Storage Facilities, Units & Office Spaces in Dallas, TX | DallasWarehouse.com",
  description: "Discover secure storage facilities, units, and office space in Dallas, TX.",
};

export default function HomePage() {
  const page = readPage("");
  if (!page) notFound();
  return <RawHtmlPage html={page.html} />;
}
