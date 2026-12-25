import { PAGES } from "@/lib/pages";
import { GUIDES } from "@/lib/guides";

// Site-wide SEO settings used by src/lib/seo-edge.ts, /sitemap.xml and /llms.txt.
export type SeoPage = { path: string; title: string; section?: string; desc?: string; lastmod?: string };

export const SEO = {
  origin: "https://signalroom.store",
  pagesDevHost: "signalroom-185.pages.dev",
  name: "Signalroom",
  description: "Live, source-first status board for AI, developer and SaaS tools (OpenAI, Claude, GitHub, Cloudflare, Vercel, Supabase and more) with a private watchlist.",
  lang: "en",
  logo: "/favicon.svg" as string | undefined,
  sameAs: [] as string[],
  sectionNames: {} as Record<string, string>,
  keepTrailingSlash: false,
  // Google AdSense publisher ID ("ca-pub-…"). Empty = no ad code and no /ads.txt.
  adsenseClient: "ca-pub-1683804561757910",
  // Address shown on /contact, e.g. "hello@signalroom.store". While it is empty, /contact says that no mailbox is
  // published and stays out of the search index.
  contactEmail: "",
  // The public code of the site (also linked from the stack monitor); mistakes can be reported there.
  repo: "https://github.com/douphealth/signal-room",
};

export const LLMS_NOTES: string[] = [
  "Status readings come from each provider's official status page; Signalroom links to the original incident.",
  "Pages that only show a live reading are marked noindex; the pages listed here carry the site's own text."
];

/** Every indexable page: the source of /sitemap.xml and /llms.txt. */
export function seoPages(): SeoPage[] {
  return [
    { path: "/", title: "Signalroom — Live status board for AI, dev & SaaS tools", section: "Start here" },
    { path: "/monitor", title: "Stack monitor — watch the services your product depends on", section: "Start here" },
    { path: "/method", title: "How Signalroom works: sources, timing and what each state means", section: "Start here" },
    { path: "/guides", title: "All guides", section: "Guides" },
    ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, title: g.h1, section: "Guides", desc: g.desc, lastmod: g.date })),
    ...PAGES.filter((p) => p.kind === "guide").map((p) => ({ path: `/status/${p.slug}`, title: p.title, section: `${p.svc.category} status`, desc: p.desc })),
    { path: "/about", title: "About Signalroom", section: "About" },
    ...(SEO.contactEmail ? [{ path: "/contact", title: "Contact", section: "About" }] : []),
    { path: "/terms", title: "Terms of use", section: "About" },
    { path: "/privacy", title: "Privacy policy", section: "About" },
  ];
}
