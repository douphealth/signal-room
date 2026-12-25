@read 2026-12-25
@1 Atlassian Statuspage: status API of its own page | https://metastatuspage.com/api
@2 incident.io: Status page APIs | https://docs.incident.io/status-pages/api
@3 incident.io: Subscriptions | https://docs.incident.io/status-pages/subscriptions
@4 GitHub Status: API | https://www.githubstatus.com/api

Behind most status pages there is a second version for programs: the same facts, as JSON, without a key and without a sign-in. This board reads 112 of them, from 111 status pages (Twilio and SendGrid share one). Here is what we learned, including the traps.

## Try it in one minute {#try}

Take the address of a status page and add `/api/v2/summary.json`. For GitHub that is:

`https://www.githubstatus.com/api/v2/summary.json`

If you see text with curly brackets, you are done. If you get "not found", the provider uses a different system or has built its own page.

## The addresses {#addresses}

These belong to Atlassian's Statuspage, which describes them publicly [1]. Each provider's page even has its own copy of the description, like GitHub's [4].

| Address | What it returns |
|---|---|
| `/api/v2/summary.json` | Headline, all parts, open incidents, planned maintenance |
| `/api/v2/status.json` | Only the headline |
| `/api/v2/components.json` | Only the parts |
| `/api/v2/incidents.json` | The 50 newest incidents, closed ones included |
| `/api/v2/incidents/unresolved.json` | Only open incidents |
| `/api/v2/scheduled-maintenances.json` | Maintenance |
| `/history.rss` and `/history.atom` | The same news for a feed reader |

For a board, `summary.json` is enough. For a history you need `incidents.json`, and there the word "50" is important: with a provider that writes daily, fifty entries reach back three weeks. If you want a year, you have to collect it yourself.

## The second system, and how it differs {#second-system}

A good fifth of the providers we read, 24 of 111, use incident.io or something that behaves the same way. OpenAI, Notion, Supabase, Docker and Resend are among them. They answer under the *same* addresses, which is convenient and also dangerous, since not everything is the same. We tested it on 25 December 2026:

| | Statuspage | The second system |
|---|---|---|
| `summary.json`, `status.json`, `components.json` | Yes | Yes |
| Incidents in the list | 50 | **25** |
| Incident names the affected parts | Usually | **No**, not in this list |
| `incidents/unresolved.json` | Yes | **404** |
| `scheduled-maintenances.json` | Yes | **404** |

incident.io has an interface of its own at `/api/v1/summary`, which each provider has to switch on. If it is off, you get a 404 [2]. With OpenAI and Supabase it answered, with Notion it did not.

The third line costs the most. If an incident does not say which part it belongs to, a program cannot know whether "errors in one product" concerns *your* product. On this board such an incident is shown as "not assigned to a part" and does not colour a service by itself.

## What a program has to look out for {#traps}

1. **Do not trust the headline.** It changes for the smallest part. Choose the parts you need by name and work out your own state.
2. **Names are not unique.** Two products on one page can each have a part called "Login". Always keep the name of the group with it.
3. **Names change.** A provider renames a part, your program does not find it any more, and shows green for ever. Treat "not found" as a fault, not as good news.
4. **Clocks run backwards.** 275 of 4,874 incidents ended before they began, because they were entered afterwards. Drop them before you calculate anything.
5. **Yesterday's data looks like today's.** If a feed does not answer, you still hold the old copy. Show its age. An old green is worse than an honest "unknown".
6. **Size differs a lot.** Half of the summaries are smaller than 9 kB, the largest is over 300 kB.

## How the providers compare {#providers}

As read on 25 December 2026. "Days" is how far the list reaches back.

| Provider | Parts | Entries | Days | Incidents that name a part |
|---|---|---|---|---|
| OpenAI and ChatGPT | 36 | 25 | 25 | No |
| Claude | 9 | 50 | 114 | 46 of 50 |
| GitHub | 12 | 50 | 56 | 34 of 50 |
| Cloudflare | 481 | 50 | 21 | 46 of 50 |
| Vercel | 59 | 50 | 185 | 40 of 50 |
| Netlify | 42 | 50 | 232 | 44 of 50 |
| Supabase | 189 | 25 | 51 | No |
| Render | 57 | 50 | 261 | 41 of 50 |
| Fly.io | 53 | 25 | 60 | No |
| DigitalOcean | 277 | 50 | 227 | 49 of 50 |
| Docker | 21 | 25 | 123 | No |
| npm | 6 | 50 | 927 | 50 of 50 |
| MongoDB Atlas | 10 | 50 | 299 | 48 of 50 |
| Twilio | 232 | 50 | 25 | 48 of 50 |
| Resend | 13 | 25 | 113 | No |
| Discord | 32 | 50 | 300 | 23 of 50 |
| Zoom | 309 | 50 | 67 | 50 of 50 |
| Notion | 19 | 25 | 87 | No |
| Figma | 17 | 50 | 1137 | 11 of 50 |
| Jira | 12 | 50 | 325 | 50 of 50 |
| Zapier | 18 | 25 | 81 | No |
| Shopify | 9 | 50 | 2626 | 46 of 50 |
| Twitch | 7 | 50 | 2002 | 42 of 50 |
| Dropbox | 11 | 50 | 920 | 47 of 50 |
| Cursor | 11 | 50 | 74 | 50 of 50 |

## Reading politely {#polite}

Status pages are most in demand when things go wrong. So do not make it worse:

- Once a minute is plenty. The people who write the updates are not faster.
- Ask from one place and hand the answer on. incident.io recommends exactly this, with a store in between [2].
- Give up after a few seconds and keep the last good answer, with its time.

## If you do not want to write a program {#no-code}

- **A feed reader** takes `/history.rss` or `/history.atom`. We found both on all the pages we tested, on either system.
- **Mail or Slack**: the "Subscribe" button. With incident.io you can choose single parts [3]. Do it, otherwise you switch it off after a week.
- **Our own data**: this board publishes its reading as [status.json](/api/status.json), free and without a key. It carries the state of every service, up to eight of its components and up to five open incidents.
