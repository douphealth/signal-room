import { createFileRoute, notFound } from "@tanstack/react-router";
import { longDate, parseArticle } from "@/lib/article";
import { GUIDES, guideFor } from "@/lib/guides";
import { ArticleBody, OnThisPage, Sources } from "@/components/ArticleBody";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SEO } from "@/seo.config";

const TEXTS = import.meta.glob<string>("../content/guides/*.md", { query: "?raw", import: "default" });

export const Route = createFileRoute("/guides/$slug")({
  staleTime: Infinity,
  loader: async ({ params }) => {
    const guide = guideFor(params.slug), load = TEXTS[`../content/guides/${params.slug}.md`];
    if (!guide || !load) throw notFound();
    return { slug: guide.slug, text: await load() };
  },
  head: ({ loaderData }) => {
    const g = loaderData ? guideFor(loaderData.slug) : undefined;
    if (!g) return { meta: [{ title: "Guide not found | Signalroom" }, { name: "robots", content: "noindex" }] };
    return { meta: [{ title: g.title }, { name: "description", content: g.desc }, { property: "og:title", content: g.title }, { property: "og:description", content: g.desc }, { property: "og:type", content: "article" }] };
  },
  notFoundComponent: () => <><SiteHeader at="/guides" /><main className="mx-auto max-w-xl px-5 py-24 text-center"><h1 className="text-4xl font-bold">Guide not found</h1><a href="/guides" className="mt-6 inline-flex min-h-11 items-center text-primary">All guides</a></main><SiteFooter /></>,
  component: GuidePage,
});

function GuidePage() {
  const { slug, text } = Route.useLoaderData();
  const g = guideFor(slug)!;
  const article = parseArticle(text);
  const first = article.blocks.findIndex((b) => b.t === "h2");
  const url = `${SEO.origin}/guides/${g.slug}`, org = { "@type": "Organization", name: SEO.name, url: `${SEO.origin}/` };
  const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "Article", "@id": `${url}#article`, headline: g.h1, description: g.desc, url, mainEntityOfPage: url, datePublished: g.date, dateModified: g.date, inLanguage: SEO.lang, author: org, publisher: org, image: `${SEO.origin}/og-image.png` }).replace(/</g, "\\u003c");
  return (
    <>
      <SiteHeader at="/guides" />
      <main className="mx-auto max-w-3xl px-4 pt-8 sm:px-5">
        <a href="/guides" className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground">All guides</a>
        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">{g.h1}</h1>
        <p className="mt-3 font-mono text-xs text-muted-foreground">Signalroom · {longDate(g.date)}</p>
        <div className="mt-2 text-lg"><ArticleBody article={{ ...article, blocks: article.blocks.slice(0, first) }} /></div>
        <OnThisPage items={article.blocks.flatMap((b) => (b.t === "h2" ? [{ id: b.id, label: b.x }] : []))} />
        <ArticleBody article={{ ...article, blocks: article.blocks.slice(first) }} />
        <Sources article={article} />
        <section className="mt-12"><h2 className="text-2xl font-bold tracking-tight">More guides</h2>
          <ul className="mt-3">{GUIDES.filter((x) => x.slug !== g.slug).map((x) => <li key={x.slug}><a href={`/guides/${x.slug}`} className="flex min-h-11 items-center text-primary underline-offset-4 hover:underline">{x.h1}</a></li>)}</ul></section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      </main>
      <SiteFooter />
    </>
  );
}
