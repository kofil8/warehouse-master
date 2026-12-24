import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";
import "./styles/dallaswarehouse.css";

export const metadata: Metadata = {
  title: "DallasWarehouse",
  description: "Secure storage facilities, units, and office space in Dallas, TX.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=675ffd53bd8f3aac9a43224c"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.prod.website-files.com/675ffd53bd8f3aac9a43224c/js/webflow.schunk.36b8fb49256177c8.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.prod.website-files.com/675ffd53bd8f3aac9a43224c/js/webflow.schunk.33fa91d14765bca2.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.prod.website-files.com/675ffd53bd8f3aac9a43224c/js/webflow.308cc850.f8a34adc2ce2df76.js"
          strategy="afterInteractive"
        />
        <Script src="/assets/js/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
