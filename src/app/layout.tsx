import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { ImageCache } from "@/components/ImageCache";
import { JsonLd } from "@/components/JsonLd";
import { copy, site } from "@/content/ar";
import { assetPath, basePath } from "@/lib/asset-path";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "900"],
  display: "swap",
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "يعقوب للمظلات | مظلات كهربائية وبرغولات في دمشق",
  description:
    "يعقوب للمظلات في دمشق: برغولات ومظلات كهربائية وأنظمة ألمنيوم متحركة للمنازل والمطاعم والمساحات الخارجية.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "يعقوب للمظلات | مظلات كهربائية وبرغولات في دمشق",
    description:
      "يعقوب للمظلات في دمشق: برغولات ومظلات كهربائية وأنظمة ألمنيوم متحركة للمنازل والمطاعم والمساحات الخارجية.",
    locale: "ar_SY",
    type: "website",
    url: site.url,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "برغولا بإضاءة خطية من أعمال يعقوب للمظلات" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "يعقوب للمظلات | مظلات كهربائية وبرغولات في دمشق",
    description:
      "يعقوب للمظلات في دمشق: برغولات ومظلات كهربائية وأنظمة ألمنيوم متحركة للمنازل والمطاعم والمساحات الخارجية.",
    images: ["/og.jpg"],
  },
  icons: {
    icon: [
      { url: assetPath("/favicon.ico") },
      { url: assetPath("/favicon-32.png"), sizes: "32x32", type: "image/png" },
    ],
    apple: assetPath("/apple-touch-icon.png"),
  },
};

const introBoot = `try{var base="${basePath}";var path=(location.pathname.replace(/\\/+$/,"")||"/");var home=path==="/"||path===base;if(!home||sessionStorage.getItem("yakup-intro-seen")==="1"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("skip-intro","intro-complete")}else{document.documentElement.classList.add("intro-playing")}}catch(e){}document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest(".mobile-nav a");if(!a)return;var d=a.closest("details");if(d)d.open=false;});`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={cairo.variable}
      suppressHydrationWarning
      style={{ ["--pattern-mark" as string]: `url("${assetPath("/brand/pattern-mark.svg")}")` }}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBoot }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          {copy.skip}
        </a>
        <JsonLd />
        <ImageCache />
        {children}
      </body>
    </html>
  );
}
