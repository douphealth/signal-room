import { createFileRoute } from "@tanstack/react-router";
import text from "../content/pages/about.md?raw";
import { parseArticle } from "@/lib/article";
import { ArticleBody } from "@/components/ArticleBody";
import { TextPage } from "@/components/SiteChrome";

const TITLE = "About Signalroom: what it shows and what it does not";
const DESC = "Signalroom puts the official status readings of 140 online services on one screen. What you find here, what it is not, and how it is paid for.";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESC }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESC }] }),
  component: () => <TextPage at="/about" title="About Signalroom"><ArticleBody article={parseArticle(text)} /></TextPage>,
});
