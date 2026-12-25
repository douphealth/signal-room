// Reader for the site's own text files (src/content/**/*.md): a small, safe subset of Markdown.
//   @read 2026-12-25            date on which the sources were read
//   @1 Label | https://…        numbered source; [1] in the text links to it
//   ## Heading {#id}   ### Sub heading   - list   1. list   | table |   > note
//   inline: **bold**, *emphasis*, `code`, [text](address), [1]
export type Block =
  | { t: "h2" | "h3"; id: string; x: string }
  | { t: "p" | "note"; x: string }
  | { t: "ul" | "ol"; x: string[] }
  | { t: "table"; head: string[]; rows: string[][] };
export interface Source { n: number; label: string; url: string }
export interface Article { read: string; sources: Source[]; blocks: Block[] }

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
const cells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function parseArticle(raw: string): Article {
  const out: Article = { read: "", sources: [], blocks: [] };
  const lines = raw.replace(/\r/g, "").split("\n");
  let para: string[] = [];
  const flush = () => { if (para.length) out.blocks.push({ t: "p", x: para.join(" ") }); para = []; };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!.trim();
    if (!line) { flush(); continue; }
    let m: RegExpExecArray | null;
    if ((m = /^@read (\S+)$/.exec(line))) { out.read = m[1]!; continue; }
    if ((m = /^@(\d+) (.+?) \| (https:\/\/\S+)$/.exec(line))) { out.sources.push({ n: Number(m[1]), label: m[2]!, url: m[3]! }); continue; }
    if ((m = /^(##|###) (.+?)(?: \{#([a-z0-9-]+)\})?$/.exec(line))) { flush(); out.blocks.push({ t: m[1] === "##" ? "h2" : "h3", x: m[2]!, id: m[3] ?? slugify(m[2]!) }); continue; }
    if (/^> /.test(line)) { flush(); out.blocks.push({ t: "note", x: line.slice(2) }); continue; }
    if (/^(- |\d+\. )/.test(line)) {
      flush();
      const ol = /^\d/.test(line), items: string[] = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i]!.trim())) items.push(lines[i++]!.trim().replace(/^(- |\d+\. )/, ""));
      i--;
      out.blocks.push({ t: ol ? "ol" : "ul", x: items });
      continue;
    }
    if (line.startsWith("|")) {
      flush();
      const rows: string[][] = [];
      while (i < lines.length && lines[i]!.trim().startsWith("|")) { const l = lines[i++]!; if (!/^\s*\|[\s|:-]+\|\s*$/.test(l)) rows.push(cells(l)); }
      i--;
      out.blocks.push({ t: "table", head: rows[0] ?? [], rows: rows.slice(1) });
      continue;
    }
    para.push(line);
  }
  flush();
  return out;
}

export type Inline = { k: "text" | "code" | "b" | "i"; x: string } | { k: "a"; x: string; href: string } | { k: "ref"; n: number };
/** Typographic quotation marks, except inside `code`; and a source number never stands alone on a new line. */
const polish = (s: string) => s.split(/(`[^`]*`)/).map((x) => (x.startsWith("`") ? x : x.replace(/(^|[\s([*—–])"/g, "$1\u201c").replace(/"/g, "\u201d").replace(/'/g, "\u2019").replace(/ +(?=\[\d+\](?!\())/g, ""))).join("");

export function parseInline(raw: string): Inline[] {
  const s = polish(raw);
  const out: Inline[] = [];
  const rx = /`([^`]+)`|\*\*([^*]+)\*\*|\[(\d+)\](?!\()|\[([^\]]+)\]\(([^)\s]+)\)|\*([^*\s](?:[^*]*[^*\s])?)\*/g;
  let at = 0, m: RegExpExecArray | null;
  while ((m = rx.exec(s))) {
    if (m.index > at) out.push({ k: "text", x: s.slice(at, m.index) });
    if (m[1] !== undefined) out.push({ k: "code", x: m[1] });
    else if (m[2] !== undefined) out.push({ k: "b", x: m[2] });
    else if (m[3] !== undefined) out.push({ k: "ref", n: Number(m[3]) });
    else if (m[6] !== undefined) out.push({ k: "i", x: m[6] });
    else out.push({ k: "a", x: m[4]!, href: m[5]! });
    at = m.index + m[0].length;
  }
  if (at < s.length) out.push({ k: "text", x: s.slice(at) });
  return out;
}

/** The words of a line without any marks, for menus and labels. */
export const plain = (s: string) => parseInline(s).map((p) => (p.k === "ref" ? "" : p.x)).join("");

export const longDate = (iso: string) => (iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }) : "");
