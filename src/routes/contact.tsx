import { createFileRoute } from "@tanstack/react-router";
import { TextPage } from "@/components/SiteChrome";
import { SEO } from "@/seo.config";

const TITLE = "Contact | Signalroom";
const DESC = "How to reach Signalroom, and where to turn when a service itself is down.";
const LINK = "text-primary underline underline-offset-4";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: TITLE }, { name: "description", content: DESC }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESC },
    // Nothing to find here for a searcher until an address is set (contactEmail in seo.config.ts).
    ...(SEO.contactEmail ? [] : [{ name: "robots", content: "noindex, follow" }]),
  ] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <TextPage title="Contact">
      <h2 className="mt-10 text-2xl font-bold tracking-tight">Something here is wrong</h2>
      {SEO.contactEmail
        ? <p className="mt-4 leading-relaxed text-muted-foreground">Write to <a href={`mailto:${SEO.contactEmail}`} className={LINK}>{SEO.contactEmail}</a>. For a mistake in a text, please send the address of the page and the sentence. For a wrong state, please add the time.</p>
        : <p className="mt-4 leading-relaxed text-muted-foreground">Signalroom does not publish an e-mail address yet. When it does, it will stand here. Until then you can report a mistake as an issue in the <a href={`${SEO.repo}/issues`} target="_blank" rel="noreferrer" className={LINK}>public code of this site on GitHub</a>. You need an account there, and everybody can read what you write. Please send the address of the page and the sentence, or the time if a state is wrong.</p>}
      <h2 className="mt-10 text-2xl font-bold tracking-tight">A service is down</h2>
      <p className="mt-4 leading-relaxed text-muted-foreground">Signalroom is not connected with the services it lists and cannot help with their outages, accounts or invoices. Please turn to the provider. Its official status page is linked on every <a href="/#all-services" className={LINK}>status page</a> here.</p>
      <p className="mt-4 leading-relaxed text-muted-foreground">Not sure whether it is them or you? <a href="/guides/whose-fault-error-codes" className={LINK}>What the error code says about whose fault it is</a></p>
      <h2 className="mt-10 text-2xl font-bold tracking-tight">Your data</h2>
      <p className="mt-4 leading-relaxed text-muted-foreground">There are no accounts, and your watchlist is stored only in your own browser. What else there is to know is in the <a href="/privacy" className={LINK}>privacy policy</a>.</p>
    </TextPage>
  );
}
