import localFont from "next/font/local";
import { SITE } from "@/data/site";
import "./globals.css";
import "./components.css";
/* Optional camera layer. Self-contained: nothing in here applies until
   <html data-director="on"> exists. See components/DirectorMode.jsx. */
import "./director.css";
/* The Build A Shot section. Self-contained, same as above. */
import "./build-a-shot.css";
/* The Mughal Floral skin. Everything in it hangs off <html data-mughal>, so
   it costs the cinematic site nothing until the attribute is set. */
import "./mughal.css";
/* The service agreement page at /agreement. */
import "./agreement.css";

/* ==========================================================================
   THE BRAND FACES, HELD LOCALLY
   These were `next/font/google`, which reads well but fetches the font files
   from Google's servers DURING THE BUILD. That makes every build depend on
   the builder having network access to fonts.gstatic.com. Vercel does and
   never complained; GoDaddy's builder does not, and the build died there
   with a TypeError from next/font — a null arriving where the downloaded
   font URL should have been. The same fetch had already failed twice on this
   machine during ordinary local builds.

   The files are in app/fonts now, so a build needs nothing but the repo.
   Nothing changes for the visitor: next/font self-hosted these anyway, so
   the bytes served were always ours. All three are SIL Open Font License.

   Space Grotesk and Inter ship from Google as VARIABLE fonts — one file
   covering the whole weight range, which is why each is declared once with
   a range rather than once per weight. Downloading them per weight gets you
   the same file four times. IBM Plex Mono is static, so it needs one file
   per weight.
   ========================================================================== */
const display = localFont({
  src: "./fonts/SpaceGrotesk-variable.woff2",
  weight: "300 700",
  display: "swap",
  variable: "--font-display",
});

const inter = localFont({
  src: "./fonts/Inter-variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/IBMPlexMono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IBMPlexMono-500.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-mono",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: "%s — PARANTI MEDIA",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "creative production studio",
    "video production",
    "commercial ads",
    "corporate films",
    "documentaries",
    "product videos",
    "photography",
    "social media content",
    "event coverage",
    "real estate videography",
    "branding",
    "digital marketing",
    "Paranti Media",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: "/parantii.png",
        width: 1254,
        height: 1254,
        alt: "PARANTI MEDIA — Create. Capture. Inspire.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/parantii.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "/" },
  /* Google Search Console ownership. Next renders this as
     <meta name="google-site-verification"> into every page's head. */
  verification: {
    google: "1J1vH_WbeC6OLdajmYK-gWO2XWBPux0lXkanXGs40KM",
  },
};

export const viewport = {
  themeColor: "#F3EAD3",
  colorScheme: "light",
};

/* Structured data — only facts we actually hold. No invented awards,
   ratings, addresses or client counts. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  alternateName: "Paranti Media",
  description: SITE.description,
  slogan: SITE.tagline,
  url: SITE.url,
  logo: `${SITE.url}/parantii.png`,
  image: `${SITE.url}/parantii.png`,
  email: SITE.email,
  telephone: SITE.phoneHref,
  sameAs: [SITE.instagram],
  makesOffer: [
    "Video Production",
    "Commercial Ads",
    "Commercial Films",
    "Documentaries",
    "Product Videos",
    "Photography",
    "Event Coverage",
    "Website Development",
    "Digital Marketing",
  ].map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s } })),
};

export default function RootLayout({ children }) {
  return (
    /* data-mughal is set here, on the server, rather than by a script from a
       query string — Mughal Floral is the site's design now, not a preview
       of one. app/mughal.css is still a self-contained skin hanging off this
       one attribute, so the cinematic version it replaced is a single word
       away if it is ever wanted back. */
    <html
      lang="en"
      data-mughal=""
      className={`no-js ${display.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
