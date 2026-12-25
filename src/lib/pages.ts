// The page registry: which addresses under /status exist, what stands on them and how they are treated.
//
//   guide  A full page with its own text (src/content/status/<slug>.md): indexable, in the sitemap, may carry ads.
//   live   A page with only the live reading: useful for visitors, but noindex, not in the sitemap and without ad code.
//
// Products of one company that share one status feed stand together on one page. The old address of such a product
// answers with one 301 to its part of that page (see joinedRedirect). The home board is not affected: it still lists
// every service from SERVICES one by one.
import { guideFor } from "@/lib/guides";
import { SERVICES, type Service } from "@/lib/services";

export type PageKind = "guide" | "live";
export interface PagePart { id: string; anchor: string }
export interface StatusPageDef {
  slug: string;
  kind: PageKind;
  svc: Service;
  /** Products of the same company that are read separately on this page. */
  parts: PagePart[];
  title: string;
  desc: string;
}

const byId = new Map(SERVICES.map((s) => [s.id, s]));
const cf = (names: string[]) => names.map((n) => `Cloudflare Sites and Services > ${n}`);

/** Company pages that were not a service of their own before. */
const COMPANY: Service[] = [
  {
    id: "claude", name: "Claude", category: "AI", mark: "CL", source: "claude",
    note: "claude.ai, the Claude API and Claude Code",
    tip: "Test claude.ai, the API and Claude Code separately: Anthropic lists them as separate parts and they often fail one at a time.",
  },
  {
    id: "cloudflare", name: "Cloudflare", category: "Developer", mark: "CF", source: "cloudflare",
    // Cloudflare lists several hundred data centres; some are always under maintenance. Only the products count here.
    components: cf(["CDN/Cache", "Authoritative DNS", "Recursive DNS", "DNS Updates", "Network", "Dashboard", "API", "SSL Certificate Provisioning", "Firewall", "Challenge Platform", "Turnstile", "Workers", "Workers KV", "Workers Builds", "Durable Objects", "D1", "R2", "Queues", "Pages", "Images", "Stream", "Access", "Gateway", "Tunnel", "WARP"]),
    note: "CDN, DNS, Workers, Pages, R2 and Zero Trust",
    tip: "Read the error page first: a 52x number means Cloudflare could not get an answer from the website's own server.",
  },
  {
    id: "epic-games", name: "Epic Games", category: "Consumer", mark: "EG", source: "epicgames",
    note: "Epic Games Store, Fortnite, Rocket League and Fall Guys",
    tip: "Check login, matchmaking and purchases separately, and the network of your console: PlayStation, Xbox and Nintendo have outages of their own.",
  },
];
const company = new Map(COMPANY.map((s) => [s.id, s]));

/** page slug -> [service id, anchor on that page] */
const JOINED: Record<string, [string, string][]> = {
  claude: [["claude-ai", "claude-ai"], ["claude-api", "claude-api"], ["claude-code", "claude-code"]],
  github: [["github-actions", "actions"], ["github-api", "api"], ["github-copilot", "copilot"]],
  cloudflare: [["cloudflare-workers", "workers"], ["cloudflare-pages", "pages"]],
  netlify: [["netlify-builds", "builds"], ["netlify-functions", "functions"]],
  docker: [["docker-hub", "docker-hub"]],
  npm: [["npm-registry", "registry"]],
  twilio: [["twilio-verify", "verify"], ["sendgrid", "sendgrid"]],
  zoom: [["zoom-meetings", "meetings"], ["zoom-phone", "phone"]],
  notion: [["notion-api", "api"]],
  shopify: [["shopify-checkout", "checkout"]],
  cursor: [["cursor-agents", "cloud-agents"]],
  deepgram: [["deepgram-stt", "speech-to-text"], ["deepgram-tts", "text-to-speech"]],
  clerk: [["clerk-auth", "authentication"]],
  bitbucket: [["bitbucket-pipelines", "pipelines"]],
  linear: [["linear-api", "api"]],
  webflow: [["webflow-ecommerce", "ecommerce"]],
  pinecone: [["pinecone-inference", "inference"]],
  replit: [["replit-agent", "agent"]],
  "epic-games": [["fortnite", "fortnite"], ["epic-games-store", "store"], ["fall-guys", "fall-guys"]],
};

/** Pages with their own text: slug -> [title, description]. The text is src/content/status/<slug>.md. */
export const GUIDE_PAGES: Record<string, [string, string]> = {
  "openai-api": ["Is the OpenAI API down? Status, 429 and 503 errors explained", "Live state of the OpenAI API, what each 4xx, 429 and 5xx error really means, which ones to retry, and what OpenAI's incident feed leaves out."],
  chatgpt: ["Is ChatGPT down? Live status and how to tell it from your side", "Live ChatGPT status from OpenAI's own feed, the error messages sorted by cause, and the checks that separate an outage from a blocked network."],
  claude: ["Is Claude down? Status of claude.ai, the API and Claude Code", "Live status of claude.ai, the Claude API and Claude Code, the difference between a 429, a 500 and a 529, and what 114 days of incidents show."],
  github: ["Is GitHub down? Status of Git, Actions, API and Copilot", "Live GitHub status by part, how to tell an outage from a rate limit, and what still works while Actions, webhooks or pull requests are down."],
  cloudflare: ["Is Cloudflare down? Status and what errors 520 to 526 mean", "Live status of Cloudflare's CDN, DNS, Workers and Pages, and how to read the error page: which numbers blame Cloudflare and which the website."],
  vercel: ["Is Vercel down? Live status, error codes and safe rollback", "Live Vercel status, which error codes belong to your deployment and which to Vercel, the limits that look like outages, and how to roll back."],
  netlify: ["Is Netlify down? Status of builds, functions and the CDN", "Live Netlify status by part, why a build waits or fails, the limits of functions and the API, and how to put an older deploy back online."],
  supabase: ["Is Supabase down? Status by region, error codes and pausing", "Live Supabase status, how to tell a paused or full project from an outage, what the 5xx and Postgres codes mean, and how to stay safe."],
  render: ["Is Render down? Live status, 502 and 503 errors, cold starts", "Live Render status, why a free service sleeps, which deploy errors are your own, and what the past months of incidents say about each region."],
  flyio: ["Is Fly.io down? Live status, 502 and 503 errors by cause", "Live Fly.io status, how to separate a proxy error from a crashed app, why one Machine is not enough, and what its incident history shows."],
  digitalocean: ["Is DigitalOcean down? Status by product and data centre", "Live DigitalOcean status, how to find the state of your own region, how to reach a Droplet that no longer answers, and how long fixes took."],
  docker: ["Is Docker Hub down? Status, pull limits and the 429 error", "Live Docker Hub status, how to tell a pull limit from an outage, how to read your remaining pulls, and how to keep builds running meanwhile."],
  npm: ["Is npm down? Registry status and what to check first", "Live npm registry status, how to tell a registry fault from a proxy or a full disk, and how to install packages while the registry struggles."],
  mongodb: ["Is MongoDB Atlas down? Live status and connection errors", "Live MongoDB Atlas status, how to tell a paused cluster, a blocked address or a full connection pool from an outage, and what a failover does."],
  twilio: ["Is Twilio down? Status of SMS, voice, Verify and SendGrid", "Live Twilio and SendGrid status, why most Twilio incidents concern one carrier, what errors 20429 and 30008 mean, and how to retry safely."],
  resend: ["Is Resend down? Live status, email errors and safe retries", "Live Resend status, which errors are quota or domain problems, how to retry without sending an email twice, and how webhooks catch up."],
  discord: ["Is Discord down? Live status, voice problems and API codes", "Live Discord status, how to separate voice, chat and API trouble, which gateway close codes are Discord's side, and what its history shows."],
  zoom: ["Is Zoom down? Status of Meetings and Phone, and what to test", "Live Zoom status for Meetings and Phone, which error codes point to Zoom and which to your network, and what to do when a meeting will not start."],
  notion: ["Is Notion down? Live status, offline pages and API errors", "Live Notion status, what still works offline, which API errors are safe to retry, and why a write can be saved even when you see an error."],
  figma: ["Is Figma down? Live status and what survives offline", "Live Figma status, how long unsynced changes are kept, what you can still edit during an outage, and what three years of incidents show."],
  jira: ["Is Jira down? Live status, slow sites and API limits", "Live Jira Cloud status, how to tell a blocked network or a rate limit from an Atlassian incident, and how long past incidents lasted."],
  zapier: ["Is Zapier down? Live status, held Zaps and safe replay", "Live Zapier status, how to tell a Zapier fault from a connected app, which runs are held and not lost, and when a replay does harm."],
  shopify: ["Is Shopify down? Live status, checkout tests and API codes", "Live Shopify status, why its public page stays quiet for long, how to test your own checkout, and what the 402, 423, 429 and 5xx codes mean."],
  twitch: ["Is Twitch down? Status of watching, streaming and chat", "Live Twitch status by part, how viewers and streamers can test their own side, what the API errors mean, and what five years of notices show."],
  dropbox: ["Is Dropbox down? Live status, stuck sync and API errors", "Live Dropbox status, how to tell stuck sync from an outage, which files stay usable offline, and which API errors are Dropbox's own."],
  cursor: ["Is Cursor down? Status of the editor and Cloud Agents", "Live status of Cursor (now part of Grok Build), how to tell a blocked network from a model outage, and what 74 days of incidents show."],
  chime: ["Is Chime down? Live status of the app, cards and deposits", "Live Chime status, how to tell an outage from a declined card or a late direct deposit, and what to do meanwhile. Support only inside the app."],
  cashapp: ["Is Cash App down? Status of payments, card and transfers", "Live Cash App status, which waits are normal and which point to an outage, what to do while payments hang, and how to avoid false support."],
  robinhood: ["Is Robinhood down? No official status page: how to check", "Robinhood has retired its status page. How to tell an outage from closed markets, a trading halt or a waiting order, and what the old list shows."],
  coinbase: ["Is Coinbase down? Status by coin, network and payment", "Live Coinbase status, what delayed, paused and disabled mean for a coin or network, the checks on your own side, and what to leave alone meanwhile."],
  linear: ["Is Linear down? Live status, stuck syncing and API errors", "Live Linear status, what the word Syncing tells you, how long offline work is safe, the two regions, and which API errors are rate limits."],
  klaviyo: ["Is Klaviyo down? Status of sending, flows and profiles", "Live Klaviyo status, how to follow one message through the machine, why low opens may be a late report, and what to do with a planned campaign."],
  snowflake: ["Is Snowflake down? Status by region, and stuck queries", "Live Snowflake status, how to find your region, why a query hangs without an outage, what Snowsight has to do with it, and how to keep work going."],
  lastpass: ["Is LastPass down? Live status and how to reach your vault", "Live LastPass status, how to open the vault copy on your own device, how to tell the extension from the server, and what not to change in a hurry."],
  constantcontact: ["Is Constant Contact down? Login and sending status", "Live Constant Contact status: what to try when the login fails, how to see if a campaign went out, and which jobs do not need the website at all."],
  plaid: ["Is Plaid down, or is it your bank? Live status", "Live Plaid status, how to tell a fault at Plaid from one at your bank or in your app, what the error names mean, and why data can arrive late."],
  "rocket-league": ["Is Rocket League down? Live server status and matchmaking", "Live Rocket League server status, what each error message points to, how to tell Epic from your console network, and what still works offline."],
  "epic-games": ["Is Epic Games down? Status of Fortnite, Fall Guys and the Store", "Live Epic Games status for Fortnite, Fall Guys and the Store, one quick test for all of them, and how to tell Epic's servers from your console."],
  wix: ["Is Wix down? Live status of sites, editor and domains", "Live Wix status, how to see your site as a visitor does, when only the domain or the editor fails, and how long past outages of Wix lasted."],
  square: ["Is Square down? Live status and taking payments offline", "Live Square status, a quick test at the counter, what offline payments really do and what they risk, and how to check the books after an outage."],
  monday: ["Is monday.com down? Status of boards, automations and login", "Live monday.com status, what to do when a board does not load, how to spot stopped automations, and how to work on without the board."],
  asana: ["Is Asana down? Live status by region, app and API", "Live Asana status, the signs that speak for an outage and those that do not, what happens to rules that did not run, and a working day without it."],
  clickup: ["Is ClickUp down? Live status by part, and what to check", "Live ClickUp status, which line of the status page belongs to your problem, what the API answers mean, and why its incident list misleads."],
  smartsheet: ["Is Smartsheet down? Live status and its error messages", "Live Smartsheet status, what the messages on the screen mean, why your region matters, who notices a fault in forms first, and a plan for four hours."],
  proton: ["Is Proton down? Status of Mail, VPN, Drive and Pass", "Live Proton status, why the kill switch can look like an outage, how to change the VPN server, whether mail gets lost, and what still opens offline."],
  lovable: ["Is Lovable down? Status of the builder and published apps", "Live Lovable status, how to see if your published app is alive, what to do when the chat gives no answer, and whose fault an error is."],
  duolingo: ["Is Duolingo down? Live status and what happens to your streak", "Live Duolingo status, how the company protects streaks during an outage, how to tell the app from your phone, and what 50 incidents show."],
  onepassword: ["Is 1Password down? Live status and access to your vault", "Live 1Password status, how to get to your passwords during an outage, who has a harder time, which region is yours, and how to prepare."],
  squarespace: ["Is Squarespace down? Status of sites, shops and Acuity", "Live Squarespace status: what a 503 page means, why a domain can drop after 15 days, and what to do when the shop or Acuity stands still."],
  activecampaign: ["Is ActiveCampaign down? Status of campaigns and automations", "Live ActiveCampaign status, why you should not send a stuck campaign twice, which region is yours, and what the API errors 402 to 429 mean."],
  grafana: ["Is Grafana Cloud down? Live status by product and region", "Live Grafana Cloud status, how to find your line among 581, reading against writing data, how long collectors buffer, and what a 429 means."],
  hashicorp: ["Is Terraform down? HashiCorp and HCP Terraform status", "Live HashiCorp status, the HCP Terraform suspension of December 2026, why terraform init fails, and what to do with a locked state."],
  launchdarkly: ["Is LaunchDarkly down? Live status and what flags do then", "Live LaunchDarkly status, what your program does when it cannot be reached, how to turn a function off anyway, and why flags can be stale."],
  snyk: ["Is Snyk down? Status by region and CLI exit codes", "Live Snyk status by region, how exit code 1 differs from 2 in a pipeline, which checks fail most often, and what to catch up on afterwards."],
  buildkite: ["Is Buildkite down? Live status, stuck jobs and lost agents", "Live Buildkite status, how to tell a waiting agent from an outage, what exit status -1 means, the API limits, and how to deploy without it."],
  tailscale: ["Is Tailscale down? Live status and what keeps working", "Live Tailscale status, why existing connections survive an outage, how to check a single device or relay, and what is special about Funnel."],
  descript: ["Is Descript down? Status of transcription, AI and export", "Live Descript status, which tools need its servers, why a transcript or an export hangs, and how to save a recording that is about to start."],
  kajabi: ["Is Kajabi down? Status for course owners and members", "Live Kajabi status, the right login for members and for owners, how to tell a domain problem from an outage, and how to prepare a launch."],
  replit: ["Is Replit down? Status of Agent, publishing and your apps", "Live Replit status, why a published app can run while Agent is silent, which publishing errors are your own, and how to go back safely."],
  webflow: ["Is Webflow down? Status of hosted sites, Canvas and forms", "Live Webflow status, what 500 to 504 errors on a site mean, where form entries are when no mail arrives, and what Ecommerce depends on."],
};

const joinedIds = new Set(Object.values(JOINED).flatMap((list) => list.map(([id]) => id)));

function build(slug: string, svc: Service): StatusPageDef {
  const guide = GUIDE_PAGES[slug];
  return {
    slug, svc,
    kind: guide ? "guide" : "live",
    parts: (JOINED[slug] ?? []).map(([id, anchor]) => ({ id, anchor })),
    title: guide ? guide[0] : `Is ${svc.name} down? Live status`,
    desc: guide ? guide[1] : `Is ${svc.name} down right now? Live reading from the provider's official status feed, with open incidents and affected parts.`,
  };
}

/** Every page under /status, guides first. */
export const PAGES: StatusPageDef[] = [
  ...Object.keys(GUIDE_PAGES).map((slug) => build(slug, (company.get(slug) ?? byId.get(slug))!)),
  ...[...COMPANY, ...SERVICES].filter((s) => !GUIDE_PAGES[s.id] && !joinedIds.has(s.id)).map((s) => build(s.id, s)),
];
const bySlug = new Map(PAGES.map((p) => [p.slug, p]));

/** service id -> address of the page (and part) that covers it. */
const ADDRESS = new Map<string, string>();
for (const p of PAGES) ADDRESS.set(p.slug, `/status/${p.slug}`);
for (const [slug, list] of Object.entries(JOINED)) for (const [id, anchor] of list) ADDRESS.set(id, `/status/${slug}#${anchor}`);

export const pageFor = (slug: string): StatusPageDef | undefined => bySlug.get(slug);
export const serviceById = (id: string): Service | undefined => byId.get(id) ?? company.get(id);
export const statusPath = (serviceId: string): string => ADDRESS.get(serviceId) ?? "/";
/** New address (with #part) of a product that now stands on its company's page, or null. */
export const joinedRedirect = (slug: string): string | null => (joinedIds.has(slug) ? (ADDRESS.get(slug) ?? null) : null);
export const JOINED_IDS: string[] = [...joinedIds];

/** Neighbours for the "other services" links: same category, alternating after and before, wrapping round. */
export function relatedPages(page: StatusPageDef, n = 8): StatusPageDef[] {
  const group = (p: StatusPageDef) => (p.svc.category === "Design" ? "Work" : p.svc.category);
  const out: StatusPageDef[] = [];
  const ring = (list: StatusPageDef[]) => {
    const i = Math.max(0, list.findIndex((p) => p.slug === page.slug)), len = list.length;
    for (let k = 1; k < len && out.length < n; k++) {
      const p = list[(((i + (k % 2 ? (k + 1) / 2 : -k / 2)) % len) + len) % len];
      if (p && p.slug !== page.slug && !out.includes(p)) out.push(p);
    }
  };
  ring(PAGES.filter((p) => p.kind === "guide" && group(p) === group(page)));
  if (out.length < n) ring(PAGES.filter((p) => p.kind === "guide"));
  return out;
}

/** Pages that may carry the AdSense script: the home board, the guide pages, the guides and the method page. */
export function adsAllowed(path: string): boolean {
  if (path === "/" || path === "/method") return true;
  if (path.startsWith("/guides/")) return Boolean(guideFor(path.slice(8)));
  const m = /^\/status\/([^/]+)$/.exec(path);
  return Boolean(m && bySlug.get(m[1]!)?.kind === "guide");
}
