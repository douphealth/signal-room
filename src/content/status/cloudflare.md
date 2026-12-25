@read 2026-12-25
@1 Cloudflare Docs: 5xx errors | https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/
@2 Cloudflare Docs: Error 502 or 504 | https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-502-504/
@3 Cloudflare Docs: Error 520 | https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-520/
@4 Cloudflare Docs: Error 522 | https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-522/
@5 Cloudflare Docs: Error 524 | https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/
@6 Cloudflare Docs: Error 1015 | https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1015/
@7 Cloudflare Docs: Workers errors | https://developers.cloudflare.com/workers/observability/errors/
@8 Cloudflare Docs: Workers limits | https://developers.cloudflare.com/workers/platform/limits/
@9 Cloudflare Docs: Pages limits | https://developers.cloudflare.com/pages/platform/limits/
@10 Cloudflare Docs: Pause Cloudflare | https://developers.cloudflare.com/fundamentals/manage-domains/pause-cloudflare/
@11 Cloudflare Docs: Always Online | https://developers.cloudflare.com/cache/how-to/always-online/
@12 Cloudflare Docs: Cloudflare Status | https://developers.cloudflare.com/support/cloudflare-status/
@13 Cloudflare incident feed (JSON) | https://www.cloudflarestatus.com/api/v2/incidents.json

An error page with Cloudflare's name on it does not mean that Cloudflare is down. Cloudflare stands in front of the website and is often just the messenger. The number on the page tells you who failed.

## Read the number on the error page {#errors}

| Number | What happened | Who has to act |
|---|---|---|
| 520 | The website's server sent something empty or unreadable | The website |
| 521 | The server refused the connection, or its firewall blocks Cloudflare | The website |
| 522 | No contact: no answer within 19 seconds, or 90 seconds of silence after connecting | The website |
| 524 | Connected, but no reply within 125 seconds | The website: a page or query is too slow |
| 502, 504 with Cloudflare's design | Usually the website's own server answered with that error | The website |
| 502, 504 on a blank page without Cloudflare's design | Comes from Cloudflare's side; now and then set off by badly compressed pages from the server | Cloudflare, or the website |
| 500 with the word `cloudflare` in the page source | A fault inside Cloudflare | Cloudflare |
| 1015 | You sent too many requests; the owner set that rule | Wait; ask the owner |
| 1020 | A rule of the owner blocks you | Ask the owner |

Sources for the table: [1], [2], [3], [4], [5], [6]. For most 5xx codes Cloudflare tells site owners to ask their hosting company first, and visitors to tell the owner.

A quick test for visitors: open two or three big sites that use Cloudflare. If they all fail, it is Cloudflare or your connection to it. If only one fails, it is that site.

## If the website is yours {#owner}

1. Call the server directly, past Cloudflare, by its own address. If it is slow or silent there too, stop looking at Cloudflare.
2. For a 521 or 522, check the firewall. A server that suddenly blocks Cloudflare's addresses is the most common cause of a 522, in Cloudflare's own words [4].
3. For a 520, look at cookies and headers. More than 128 KB of headers is enough [3].
4. As a last test, switch the proxy off for one DNS record or pause Cloudflare for the site. It takes up to five minutes, and it also takes away firewall and certificate [10]. Do not leave it like that.

Always Online can show visitors an old copy when your server is gone. It covers popular pages only and nothing that needs a login or a form [11]. It is a courtesy, not a backup.

## Workers and Pages: your script or their platform {#workers-checks}

An exception in your code looks like an outage to your visitors. The code tells them apart [7]:

- **1101**: your script threw an error. **1102**: it used too much processor time or memory.
- **1027**: the free daily allowance is used up. The Free plan includes 100,000 requests a day and 10 milliseconds of processor time per request [8].
- **1105**: the platform got no usable answer. That can be the platform, or code of yours that fails while the script is still loading.
- Other numbers that start with 11: a problem of the platform, says Cloudflare. This is the moment to open the status page.

With Pages, look at when it fails. A build stops after 20 minutes, the Free plan runs one build at a time and 500 a month, and a single file may not exceed 25 MiB [9]. None of this affects the version that is already online: if the build fails, visitors still see the last good one.

## What to prepare {#meanwhile}

- Know how to get at your DNS without the Cloudflare dashboard. If the dashboard is down, an API token created beforehand may still work, because both are listed as separate parts.
- Turn on incident mails from the status page itself. Cloudflare sends those through systems that do not depend on Cloudflare, so they arrive even when it is down [12].
- Keep the direct address of your server in a safe place, not in public. Then you can test, and attackers cannot.

## Why the list always looks alarming {#history}

Cloudflare publishes more than anybody else on this board: 481 parts, most of them single data centres. On 25 December 2026, dozens of those were in maintenance or running on a neighbour, and hardly anyone noticed, because traffic moves on by itself. For the verdict at the top we therefore read 25 products and leave the data centres out.

The 50 incidents in the feed covered no more than 21 days [13]. Not one was rated above "minor". The middle duration was 1 hour and 5 minutes; 11 took longer than four hours and none reached a full day. General network trouble and the storage service R2 were named eight times each, Workers four times, Pages twice. In 23 of the 50 the first public note already named the cause or the end, without an "Investigating" before it: small faults are often written down when they are nearly over.

For you this means: "Cloudflare has an open incident" is true almost every day and says little. Ask instead whether it names your product and your region.
