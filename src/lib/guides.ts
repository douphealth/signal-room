// The guides. Text: src/content/guides/<slug>.md. A new guide needs one entry here and one file there.
export interface Guide { slug: string; title: string; h1: string; desc: string; date: string }
export const GUIDES: Guide[] = [
  { slug: "how-to-read-a-status-page", date: "2026-12-25", h1: "How to read a status page", title: "How to read a status page: states, impact and what is missing", desc: "What Degraded, Partial outage and Monitoring really mean, how the headline is computed, and four things a green status page does not tell you." },
  { slug: "whose-fault-error-codes", date: "2026-12-25", h1: "What the error code says about whose fault it is", title: "Whose fault is it? What 4xx, 429 and 5xx codes tell you", desc: "A practical order for reading an error: which codes point to you, which to the provider, which to something in between, and when a retry is safe." },
  { slug: "how-long-outages-last", date: "2026-12-25", h1: "How long do outages last?", title: "How long do outages last? 4,874 incidents counted", desc: "We counted the published incidents of the feeds this board reads: how long the usual one takes, how many run past a day, and why you should be careful with the numbers." },
  { slug: "machine-readable-status-feeds", date: "2026-12-25", h1: "Which status pages can a program read?", title: "Machine-readable status feeds: what works and what is missing", desc: "The addresses behind most status pages, what each one returns, how two common systems differ, and the traps we met while reading over a hundred feeds." },
  { slug: "set-up-a-fallback", date: "2026-12-25", h1: "How to set up a fallback before you need it", title: "How to set up a fallback for a service you depend on", desc: "Which dependency deserves a fallback, how to switch without doing damage, and what the providers' own documents promise and do not promise." },
];
export const guideFor = (slug: string): Guide | undefined => GUIDES.find((g) => g.slug === slug);
