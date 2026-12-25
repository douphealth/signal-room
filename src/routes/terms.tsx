import { createFileRoute } from "@tanstack/react-router";
import text from "../content/pages/terms.md?raw";
import { longDate, parseArticle } from "@/lib/article";
import { ArticleBody } from "@/components/ArticleBody";
import { TextPage } from "@/components/SiteChrome";

const UPDATED = "2026-12-25";
const TITLE = "Terms of use | Signalroom";
const DESC = "The terms for using Signalroom: what you may expect, how you may use the data and texts, and what the site cannot be used for.";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESC }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESC }] }),
  component: () => <TextPage title="Terms of use" lead={`Last updated ${longDate(UPDATED)}`}><ArticleBody article={parseArticle(text)} /></TextPage>,
});
