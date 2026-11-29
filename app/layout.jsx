import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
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

/* Self-hosted via next/font — same three brand faces, zero render-blocking
   requests to Google and no layout shift. */
const display = Space_Grotesk({
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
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
