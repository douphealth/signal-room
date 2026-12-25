@read 2026-12-25
@1 Atlassian Statuspage API: incidents, the 50 newest | https://metastatuspage.com/api
@2 Atlassian Statuspage: Backfill an incident | https://support.atlassian.com/statuspage/docs/backfill-an-incident/

The usual published incident lasts about an hour and a half. If a service you use has just gone down, the chance that it is back within the hour is a little better than one in three, and within four hours about three in four. These are not guesses. We counted them.

## What we counted {#counted}

On 25 December 2026 we saved the public incident lists of the 111 status pages this board reads. Together they contained 4,874 incidents, planned maintenance not included. For 4,578 of them the list gives a beginning and an end that make sense. All numbers here come from these.

| How long it took | Share |
|---|---|
| Up to 15 minutes | 10 percent |
| Less than 1 hour | 37 percent |
| Up to 2 hours | 56 percent |
| Up to 4 hours | 74 percent |
| More than 8 hours | 16 percent |
| More than 24 hours | 8 percent |
| More than 7 days | 2 percent |

The middle value is 1 hour and 35 minutes: half are shorter, half are longer. The *average* would be more than 21 hours, and it is useless, because a few entries that stand open for weeks pull it up. If somebody quotes you an average length of outages, ask for the middle value.

## The worst ones are repaired fastest {#worst}

You might think that a "critical" incident takes longest. It is the other way round.

| Impact | Incidents | Middle duration | Longer than a day |
|---|---|---|---|
| Critical | 398 | 1 h 1 min | 3.6 percent |
| Major | 1,202 | 1 h 32 min | 5.1 percent |
| Minor | 2,249 | 1 h 43 min | 9.5 percent |
| No rating | 1,025 | 1 h 35 min | 12.1 percent |

The likely reason is simple: when everything is down, everybody works on it. A delayed statistic waits until Monday. So the unpleasant case for you is not the big bang. It is the small fault in just the function you need, which is nobody's priority.

## Weekdays, office hours {#when}

Only 8 percent of the incidents began on a Saturday or Sunday. If they were spread evenly, it would be 29 percent. And more than half began between 13:00 and 21:00 UTC, which is the working day in America.

This fits the idea that changes cause faults: people change software on working days. It also fits a second reading, that less is *written* at weekends. The lists cannot tell the two apart. Either way, Tuesday evening in Europe is not a good moment for your own big release if you depend on American services.

## Providers side by side {#providers}

The table shows the services we describe in detail, sorted by the middle duration. "Days covered" matters: a list holds 25 or 50 entries [1], and some providers fill that in three weeks, others in three years.

| Service | Incidents timed | Days covered | Middle duration | Under 1 hour | Over 24 hours |
|---|---|---|---|---|---|
| [Resend](/status/resend) | 20 | 113 | 50 min | 12 | 1 |
| [GitHub](/status/github) | 48 | 56 | 54 min | 27 | 0 |
| [Netlify](/status/netlify) | 46 | 232 | 54 min | 25 | 1 |
| [Vercel](/status/vercel) | 46 | 185 | 55 min | 25 | 0 |
| [Render](/status/render) | 45 | 261 | 56 min | 23 | 1 |
| [Discord](/status/discord) | 50 | 300 | 58 min | 25 | 1 |
| [Twitch](/status/twitch) | 46 | 2002 | 58 min | 23 | 1 |
| [Shopify](/status/shopify) | 49 | 2626 | 59 min | 25 | 2 |
| [Claude](/status/claude) | 50 | 114 | 1 h 4 min | 25 | 7 |
| [Cloudflare](/status/cloudflare) | 49 | 21 | 1 h 5 min | 22 | 0 |
| [Cursor](/status/cursor) | 48 | 74 | 1 h 10 min | 22 | 2 |
| [Fly.io](/status/flyio) | 21 | 60 | 1 h 11 min | 9 | 1 |
| [Zoom](/status/zoom) | 50 | 67 | 1 h 24 min | 19 | 3 |
| [OpenAI and ChatGPT](/status/openai-api) | 24 | 25 | 1 h 40 min | 8 | 2 |
| [Dropbox](/status/dropbox) | 49 | 920 | 1 h 55 min | 21 | 5 |
| [npm](/status/npm) | 50 | 927 | 2 h 3 min | 12 | 0 |
| [Zapier](/status/zapier) | 25 | 81 | 2 h 33 min | 6 | 5 |
| [MongoDB Atlas](/status/mongodb) | 47 | 299 | 2 h 35 min | 8 | 8 |
| [DigitalOcean](/status/digitalocean) | 50 | 227 | 2 h 53 min | 10 | 4 |
| [Supabase](/status/supabase) | 21 | 51 | 3 h 4 min | 2 | 1 |
| [Jira](/status/jira) | 50 | 325 | 3 h 8 min | 11 | 5 |
| [Figma](/status/figma) | 47 | 1137 | 3 h 16 min | 11 | 3 |
| [Notion](/status/notion) | 24 | 87 | 3 h 23 min | 6 | 5 |
| [Twilio](/status/twilio) | 46 | 25 | 6 h 5 min | 5 | 8 |

## Why this is not a ranking {#not-a-ranking}

Please do not choose a provider by this table. It measures how companies *write* about faults at least as much as the faults themselves.

- **Honest looks bad.** Twilio reports each delay at a single phone company. Shopify has published nothing since June 2025. The first list is long, the second is quiet, and the first is more useful.
- **Start and end are set by hand.** Some providers close an incident when the repair is in, others after a day of watching.
- **Entries come late.** 469 incidents appeared for the first time when they were already over. Old ones can be added at any time [2]. That is why 275 have an end before their beginning; we left them out.
- **Duration is not damage.** Nine hours of late statistics hurt less than nine minutes without a checkout.

What the table is good for: comparing a provider with *itself*. If its incidents usually end within the hour and today's has been open for five, something is different this time.

## What to do with it {#use}

1. **Up to one hour: wait.** Moving to a different service takes longer and is riskier. Tell your users and leave everything as it is.
2. **From one to four hours: use the detour** you prepared. If there is none, reduce: switch off the function that fails instead of showing errors.
3. **After four hours: plan for the day.** Three in four are over by now, and yours is not. Get people home, set a time for the next look, and write down what it costs you.

For the detour, see [how to set up a fallback](/guides/set-up-a-fallback).

## Repeat it yourself {#repeat}

Each list is public. The addresses are described in [which status pages a program can read](/guides/machine-readable-status-feeds). Take the beginning and the end of every incident, drop what is negative or still open, sort, and take the middle one. The numbers will differ from ours, since the lists move on every day.
