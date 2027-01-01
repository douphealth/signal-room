@read 2026-12-25
@1 Atlassian Statuspage: What is a component? | https://support.atlassian.com/statuspage/docs/what-is-a-component/
@2 Atlassian Statuspage: status API of its own page | https://metastatuspage.com/api
@3 incident.io: Status page APIs | https://docs.incident.io/status-pages/api

Signalroom does not measure anything itself. It reads what the providers publish about themselves, puts it side by side and says clearly where that ends. This page describes every step, so that you can judge how far to trust a green dot.

## Where the readings come from {#feeds}

Every service on the board has a public status page run by its provider. Behind these pages there is a machine-readable version of the same facts, a feed. We read 112 of them, always at the same path: `/api/v2/summary.json` for the current state and `/api/v2/incidents.json` for past incidents. Most of these pages run on Atlassian Statuspage [2], about a fifth on incident.io [3] or a system that answers in the same way.

We never use user reports, posts on social networks or our own test calls. If a provider has no such feed, it is not on the board. That is the reason why some very large names are missing.

You can check any reading: each status page here links to the official page, and each incident links to the provider's original.

## How often we read {#timing}

| Step | Time |
|---|---|
| The server reads the feeds | when a page needs them; it then reuses the answer for 45 seconds |
| One feed has this long to answer | 8 seconds |
| An open board or status page asks again | every 60 seconds |
| The list of past incidents | read in the same way, reused for 10 minutes |
| A finished page may be reused for other visitors | 60 seconds; after that it is renewed in the background, and the first visitor can still get a copy up to about 16 minutes old |

So a page can open with a reading that is some minutes old, and corrects itself a moment later when your browser asks for the newest one. The time of the reading always stands next to it. Without JavaScript you see the page as it was finished, with its time.

## What the states mean {#states}

The states of single components are the provider's own. We only give them a colour. The meanings follow the definitions of Statuspage [1]; the provider decides when to use which.

| On the board | In the feed | Meaning |
|---|---|---|
| Operational | `operational` | The provider reports no problem |
| Degraded | `degraded_performance` | Works, but is slow or impaired in a minor way |
| Partial outage | `partial_outage` | Broken for some customers, works for the rest |
| Major outage | `major_outage` | Not available at all |
| Maintenance | `under_maintenance` | Planned work is under way |
| No reading | none | We could not read the feed, or it no longer lists this part |

"No reading" is never shown as green. If a feed fails, we keep the last good reading for a while and mark it as cached.

## How one state is made from many parts {#rules}

A provider reports on dozens of parts. The board needs one word for each service. The rules, in this order:

1. We take the parts that belong to the service. For a company with one product these are all of them, for a single product only its own. *GitHub Actions* looks at the part "Actions" and not at "Copilot".
2. The worst state among these parts counts. One failed part out of ten turns the service red. That is strict on purpose, because it may be the part you need.
3. If we look at the whole company, the provider's own headline counts as well: "minor" gives at least degraded, "major" or "critical" a major outage, even if no part is marked.
4. An open incident beside green parts turns the service yellow, and we then write "Open incident". It never makes an outage: its impact rates the incident and not the service, and providers often leave their headline at "All Systems Operational" beside it. We show that headline next to our word. An incident with the impact "none" changes nothing, but it is listed.
5. An incident without a word from the provider for 14 days no longer changes the state. It stays in the list, and we write how long it has been silent.

We chose the parts by hand from the names in the feed. When a provider renames a part, the service shows "No reading" until we correct it. We find that better than a guess.

## Incidents that name no product {#unscoped}

About a fifth of the feeds do not say which product an incident belongs to. We cannot assign such an incident to a single product, and we do not try. It stands in the list of all open incidents on the [board](/#incidents), but the state of the single product stays as its parts say. In the history of such a service we show all incidents of the company and write next to it that they are not separated.

## How we count past incidents {#history}

The feeds return only the newest incidents: up to 50 from one system, up to 25 from the other. A provider that reports a lot fills this list in a few weeks, another one in years. Therefore:

- Each history says how far back its feed reaches. A plus sign, as in "12+", means that the feed ends before the period does, so the real number is higher or equal.
- The duration is the time from the start of the entry to its end, as the provider entered it. If the entry was written after the fact, both can be wrong.
- We show the median, not the average, because one entry that was left open for months would spoil an average.
- A provider with many incidents is not necessarily worse. It may just report small things that others leave out.

For this reason you will find no ranking and no percentage of availability here. The numbers cannot carry it. What they can show is in [How long do outages last?](/guides/how-long-outages-last)

## How the guide texts are made {#texts}

Some services have a long page with error codes, limits and advice, others only the live reading. We write a long text only where the provider's own documents give enough to say something useful.

- Every limit, code and number in these texts comes from the provider's own documentation or status page. The source is linked below the text with the day on which it was read.
- History numbers in a text are a snapshot of the named day. The numbers under "Newest entries in the feed" are counted live.
- Words of a provider are quoted briefly, marked as such, and linked to the original.
- Where a document is unclear or contradicts another one, the text says so.

Pages with only a live reading are open to every visitor, but we ask search engines not to list them, and they carry no advertising.

## What this board cannot know {#limits}

- **Problems nobody has reported yet.** Between the first failure and the first entry there is a gap. How long it is depends on the provider.
- **Problems that only you have.** A blocked account, an expired key or a faulty network does not appear on any status page. [Whose fault is it?](/guides/whose-fault-error-codes) helps with that.
- **Whether a promise was kept.** Compensation depends on the contract and on the provider's own measurement, not on our reading.
- **Feeds that do not answer us.** Now and then a feed gives our server no answer although the same page opens in your browser. Then you see "No reading" here, and the link to the official page helps.

## Use the data yourself {#data}

The current reading of all services is available as [status.json](/api/status.json), without a key. Which feeds you can read directly, and what to watch out for, is in [Which status pages can a program read?](/guides/machine-readable-status-feeds)
