import { SITE } from "@/data/site";

/* The home page is still one page of anchors, so it is one entry — but the
   service agreement is a real route and has to be listed, or it is a page
   Google can reach and never be told about. */
export default function sitemap() {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE.url}/agreement`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
