import { Fragment } from "react";
import { ArrowUpRight } from "lucide-react";
import { longDate, parseInline, plain, type Article } from "@/lib/article";

const LINK = "text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary";

/**
 * Cloudflare replaces whatever looks like a mail address by "[email protected]", also in a command such as
 * git clone ssh://git@host, and React then draws the whole page again. With the @ in an element of its own it does not match.
 */
const code = (x: string) => (x.includes("@") ? x.split(/(@)/).map((part, i) => (part === "@" ? <span key={i}>@</span> : part)) : x);

/** Bold, code, links and source numbers inside a line of text. */
export function Inline({ x }: { x: string }) {
  return <>{parseInline(x).map((p, i) => {
    if (p.k === "code") return <code key={i} className="break-words rounded bg-muted px-1.5 py-0.5 font-mono text-[0.86em] text-foreground">{code(p.x)}</code>;
    if (p.k === "b") return <strong key={i} className="font-semibold text-foreground">{p.x}</strong>;
    if (p.k === "i") return <em key={i}>{p.x}</em>;
    if (p.k === "ref") return <a key={i} href={`#source-${p.n}`} aria-label={`Source ${p.n}`} className="ml-0.5 align-super font-mono text-[0.7em] text-primary hover:underline">[{p.n}]</a>;
    if (p.k === "a") return /^https?:/.test(p.href) ? <a key={i} href={p.href} target="_blank" rel="noreferrer" className={LINK}>{p.x}</a> : <a key={i} href={p.href} className={LINK}>{p.x}</a>;
    return <Fragment key={i}>{p.x}</Fragment>;
  })}</>;
}

/** The site's own text: headings, paragraphs, lists and tables. Wide tables scroll inside their own box. */
export function ArticleBody({ article }: { article: Article }) {
  return <>{article.blocks.map((b, i) => {
    switch (b.t) {
      case "h2": return <h2 key={i} id={b.id} className="mt-12 scroll-mt-20 text-2xl font-bold tracking-tight md:text-3xl"><Inline x={b.x} /></h2>;
      case "h3": return <h3 key={i} id={b.id} className="mt-8 scroll-mt-20 text-lg font-semibold"><Inline x={b.x} /></h3>;
      case "note": return <p key={i} className="mt-5 rounded-xl border border-border border-l-4 border-l-primary bg-card p-4 leading-relaxed"><Inline x={b.x} /></p>;
      case "ul": return <ul key={i} className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">{b.x.map((x, k) => <li key={k}><Inline x={x} /></li>)}</ul>;
      case "ol": return <ol key={i} className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed text-muted-foreground marker:font-mono marker:text-primary">{b.x.map((x, k) => <li key={k}><Inline x={x} /></li>)}</ol>;
      case "table": return <div key={i} tabIndex={0} role="region" aria-label={b.head.map(plain).filter(Boolean).join(", ")} className="mt-5 overflow-x-auto rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-primary"><table className="w-full text-left text-sm"><thead><tr className="bg-muted/40 font-mono text-[11px] uppercase text-muted-foreground">{b.head.map((h, k) => <th key={k} scope="col" className="p-3 font-medium"><Inline x={h} /></th>)}</tr></thead>
        <tbody>{b.rows.map((r, k) => <tr key={k} className="border-t border-border align-top">{r.map((c, n) => <td key={n} className={`min-w-28 p-3 leading-relaxed ${n ? "text-muted-foreground" : "font-medium"}`}><Inline x={c} /></td>)}</tr>)}</tbody></table></div>;
      default: return <p key={i} className="mt-4 leading-relaxed text-muted-foreground"><Inline x={b.x} /></p>;
    }
  })}</>;
}

/** Links to the main parts of a long page. */
export function OnThisPage({ items }: { items: { id: string; label: string }[] }) {
  return <nav aria-label="On this page" className="mt-8 rounded-2xl border border-border bg-card p-5">
    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">On this page</p>
    <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">{items.map((s) => <li key={s.id}><a href={`#${s.id}`} className="flex min-h-11 items-center text-sm text-muted-foreground hover:text-primary">{plain(s.label)}</a></li>)}</ul>
  </nav>;
}

export function Sources({ article }: { article: Article }) {
  if (!article.sources.length) return null;
  return <section className="mt-12" aria-labelledby="sources">
    <h2 id="sources" className="scroll-mt-20 text-2xl font-bold tracking-tight">Sources</h2>
    <p className="mt-2 text-sm text-muted-foreground">Read on {longDate(article.read)}. Providers change their limits and wording; the linked page always counts.</p>
    <ol className="mt-3 text-sm">{article.sources.map((s) => <li key={s.n} id={`source-${s.n}`} className="scroll-mt-20"><a href={s.url} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 text-muted-foreground hover:text-primary"><span className="w-6 shrink-0 font-mono text-xs text-primary">{s.n}</span><span className="min-w-0 break-words">{s.label} <ArrowUpRight aria-hidden="true" className="inline h-3 w-3" /></span></a></li>)}</ol>
  </section>;
}
