import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { isDemo, siteUrl } from "@/config/env";
import { images } from "@/config/images";
import { paletteCss, paletteIds, palettes } from "@/config/palettes";
import { site } from "@/config/site";
import { TRIAL_KEY } from "@/config/trial";
import { Studio } from "@/components/demo/studio";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Motion } from "@/components/motion/motion";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "./globals.css";

/* To change a typeface, put a .woff2 file in src/fonts and point to it here. */
const head = localFont({
  src: "../fonts/HeptaSlab.woff2",
  weight: "200 600",
  variable: "--font-head",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const body = localFont({
  src: "../fonts/HankenGrotesk.woff2",
  weight: "400 700",
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name}, home builder in ${site.contact.city}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: [images.terrace.src] },
  // A fictional builder must not turn up in search results.
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: palettes[site.palette].ink };

/* Runs before the first paint: hides what will animate, and restores a visitor's colours. */
const early = `(function(d){if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion");setTimeout(function(){d.classList.remove("motion")},4000)}${
  isDemo
    ? `try{var p=new URLSearchParams(location.search).get("palette")||JSON.parse(sessionStorage.getItem("${TRIAL_KEY}")||"{}").palette;if(${JSON.stringify(paletteIds)}.indexOf(p)>-1)d.dataset.palette=p}catch(e){}`
    : ""
}})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-demo={isDemo ? "" : undefined}
      className={`${head.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: paletteCss(site.palette, isDemo) }} />
        <script dangerouslySetInnerHTML={{ __html: early }} />
      </head>
      <body>
        <a
          href="#main"
          className="absolute top-2 left-2 z-50 -translate-y-20 rounded-press bg-white px-4 py-3 font-semibold focus:translate-y-0"
        >
          Skip to the page
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {isDemo && <Studio />}
        <Motion />
        {site.smoothScroll && <SmoothScroll />}
      </body>
    </html>
  );
}
