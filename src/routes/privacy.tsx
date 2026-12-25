import { createFileRoute } from "@tanstack/react-router";
import { SEO } from "@/seo.config";
import { MonetizePrivacy } from "@/components/MonetizePrivacy";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

const UPDATED = "2026-12-25";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: `Privacy policy | ${SEO.name}` },
    { name: "description", content: `How ${SEO.name} handles data: no accounts, no analytics cookies of our own, what stays in your browser, and how Google uses cookies for ads.` },
  ] }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
    <SiteHeader />
    <main className="mx-auto max-w-3xl px-5 pt-10">
      <h1 className="text-4xl font-bold tracking-tight">Privacy policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated {UPDATED}</p>
      <section className="mt-8">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p className="mt-2 text-muted-foreground">{SEO.name} has no accounts and never asks for your name, email or payment details. We set no analytics or tracking cookies of our own; for the cookies of advertising see below.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold">Stored in your browser</h2>
        <p className="mt-2 text-muted-foreground">Your watchlist and view preference are kept in your browser's local storage on this device only. Clearing site data removes them.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold">Hosting and fonts</h2>
        <p className="mt-2 text-muted-foreground">The site is served by Cloudflare, which processes technical request data such as IP address and browser type to deliver and protect it. Fonts load from Google Fonts, which receives your IP address when they download.</p>
      </section>
      <MonetizePrivacy />
      <section className="mt-8">
        <h2 className="text-xl font-semibold">Changes</h2>
        <p className="mt-2 text-muted-foreground">We update this page whenever the data practices above change, and the date at the top shows the latest version.</p>
      </section>
    </main>
    <SiteFooter />
    </>
  );
}
