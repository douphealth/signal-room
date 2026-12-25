import { createFileRoute } from "@tanstack/react-router";
import text from "../content/pages/method.md?raw";
import { parseArticle } from "@/lib/article";
import { ArticleBody, OnThisPage, Sources } from "@/components/ArticleBody";
import { TextPage } from "@/components/SiteChrome";

const TITLE = "How Signalroom works: sources, timing and what each state means";
const DESC = "Where every reading on Signalroom comes from, how often it is renewed, how one state is made from many components, and what the board cannot know.";

export const Route = createFileRoute("/method")({
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESC }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESC }, { property: "og:type", content: "article" }] }),
  component: MethodPage,
});

function MethodPage() {
  const article = parseArticle(text);
  const first = article.blocks.findIndex((b) => b.t === "h2");
  return (
    <TextPage at="/method" title="How Signalroom works" lead={<ArticleBody article={{ ...article, blocks: article.blocks.slice(0, first) }} />}>
      <OnThisPage items={article.blocks.flatMap((b) => (b.t === "h2" ? [{ id: b.id, label: b.x }] : []))} />
      <ArticleBody article={{ ...article, blocks: article.blocks.slice(first) }} />
      <Sources article={article} />
    </TextPage>
  );
}
