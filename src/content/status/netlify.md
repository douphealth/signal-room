@read 2026-12-25
@1 Netlify Docs: Build troubleshooting tips | https://docs.netlify.com/build/configure-builds/troubleshooting-tips/
@2 Netlify Docs: Error reference | https://docs.netlify.com/resources/troubleshooting/error-reference/
@3 Netlify Docs: Manage deploys | https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/
@4 Netlify Docs: Function configuration and limits | https://docs.netlify.com/build/functions/configuration/
@5 Netlify Docs: Domain troubleshooting | https://docs.netlify.com/manage/domains/troubleshooting-tips/
@6 Netlify Docs: Get started with the API | https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/
@7 Netlify incident feed (JSON) | https://www.netlifystatus.com/api/v2/incidents.json

Netlify does two very different jobs: it builds your site and it serves it. The first job fails far more often than the second, and a failed build does no harm to the version that is already online. So find out first which of the two you are looking at.

## Site unreachable, or just no new version? {#which}

Open your site in a private window. If the old version loads, delivery works and you have a **build** problem. If nothing loads, look at the response headers: `server: Netlify` proves that the request reached Netlify [5]. If that header is missing, your DNS record points somewhere else, and Netlify cannot help you with its status page.

One DNS trap comes up again and again: Netlify's own DNS does not support DNSSEC. If you moved a domain there and DNSSEC is still switched on at the registrar, part of the world will not find your site, while it works for you [5].

## A build that waits is not a build that failed {#queue}

| What you see | What it means | Do this |
|---|---|---|
| "Enqueued: Awaiting Capacity" | Your team already runs as many builds as the plan allows | Cancel builds you do not need |
| Exit status 128 | Netlify may not read the repository, or a submodule | Reconnect the repository |
| It builds on your laptop, but not here | `CI=true` is set, and some tools then treat warnings as errors | Fix the warning |
| A file is "not found" although you can see it | Large and small letters: the build machine tells `Header.js` and `header.js` apart | Correct the name |
| Post processing fails | Netlify has already tried four more times | Contact support |
| No progress for a long time | A stuck deploy | "Retry without cache" [2] |

The rows come from Netlify's own list [1]. The first one is the usual false alarm. Before you suspect an incident, open the Builds page of the team, not of the site: somebody else's branch may be sitting in front of you.

## Functions: the fixed limits {#functions-limits}

You cannot raise these, so check them before you call it a fault [4]:

- A normal function may run 60 seconds, a scheduled one 30 seconds, a background function 15 minutes.
- Request and response may hold 6 MB each, or 20 MB if the answer is streamed.
- Memory starts at 1024 MB.
- Functions run in one region. For new sites that is Ohio unless you pick another. A slow database on a different continent eats the 60 seconds quickly.

Scripts that call Netlify's API have a budget too: 500 requests a minute, and only three deploys a minute and 100 a day through the API [6].

## Put yesterday's site back {#rollback}

Netlify keeps finished deploys. To go back, open the list of deploys, choose the last good one and publish it [3]. Nothing has to be built for that, so a broken build system should not stop you. Then **lock** it. Without the lock, the next successful push replaces your rescue again.

Failed and cancelled deploys are deleted after 30 days, or after 90 on a paid plan [3]. If you need a log as proof, save it.

If you must publish something new while builds are broken, build on your own machine and upload the finished folder. That path skips the build system completely.

## Who else can break your build {#others}

Netlify shows on its page the state of services it depends on: GitHub's and Bitbucket's interfaces, the npm registry, a DNS company and a domain registrar. That is unusually honest and quite practical. A build that cannot fetch packages is often an [npm](/status/npm) problem, and a push that starts nothing at all is often a missing webhook from [GitHub](/status/github).

## 232 days of notices {#history}

On 25 December 2026 the feed went back to 8 May with 50 incidents [7]. The build pipeline was named in 17 of them, the two delivery networks in 10 and 9, the newer Agent Runners in 7, the older functions far less.

The middle duration was 54 minutes. Six incidents took more than four hours, and the longest that concerned a website owner directly was a delay of build logs for a little over eleven hours. Finished sites could not be reached properly on 21 September for 1 hour and 25 minutes, on 24 September for 24 minutes and on 5 October for 50 minutes; on 19 May they answered slowly for 1 hour and 56 minutes. If your business depends on the site being reachable, those four dates matter more than the seventeen build incidents together.

In half of the cases there was no "Investigating" at the start: the first message already said "Identified", or came when it was over. So an empty incident list in the first quarter of an hour does not prove much.
