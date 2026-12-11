import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { offers } from "@/content/offers";
import { site } from "@/content/site";
import "./globals.css";

const archivo = localFont({
  src: "../fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "400 650",
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
});

const anek = localFont({
  src: "../fonts/anek-hindi.woff2",
  variable: "--font-anek",
  weight: "500",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "font-stretch", value: "110%" }],
});

const description =
  "Pay once, drive a brand-new car for five years, return it and get 50% of what you paid back. ZenGcar, Patel Nagar, Hisar.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "ZenGcar · New cars on a 5-year lease in Hisar",
  description,
  applicationName: "ZenGcar",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "ZenGcar",
    title: "Brand-new cars on a five-year lease in Hisar",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand-new cars on a five-year lease in Hisar",
    description,
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#0e1a2e",
};

/**
 * Runs before first paint:
 * - marks JS as available,
 * - turns the intro on for a first visit in this tab (never under reduced motion),
 *   and ends it on the first key, tap, wheel or scroll,
 * - flags live offers so expired notes never render (no layout shift).
 */
const offerWindows = offers.map((o) => [o.id, Date.parse(o.validFrom), Date.parse(o.validUntil)]);
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');
try{var now=Date.now(),live=[],w=${JSON.stringify(offerWindows)};for(var i=0;i<w.length;i++){if(now>=w[i][1]&&now<w[i][2])live.push(w[i][0])}if(live.length)d.setAttribute('data-offers',live.join(' '))}catch(e){}
try{var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!rm&&!sessionStorage.getItem('zg-intro')){sessionStorage.setItem('zg-intro','1');d.classList.add('intro');
var end=function(){d.classList.remove('intro');d.classList.add('intro-done');['keydown','pointerdown','wheel','touchstart','scroll'].forEach(function(t){removeEventListener(t,end,true)})};
['keydown','pointerdown','wheel','touchstart','scroll'].forEach(function(t){addEventListener(t,end,{capture:true,passive:true})});setTimeout(end,1500)}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${archivo.variable} ${anek.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
