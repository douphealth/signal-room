@read 2026-12-25
@1 Vercel Docs: Error codes | https://vercel.com/docs/errors
@2 Vercel Docs: FUNCTION_THROTTLED | https://vercel.com/docs/errors/function_throttled
@3 Vercel Docs: Function limits | https://vercel.com/docs/functions/limitations
@4 Vercel Docs: Limits | https://vercel.com/docs/limits
@5 Vercel Docs: Instant Rollback | https://vercel.com/docs/instant-rollback
@6 Vercel Docs: Regions | https://vercel.com/docs/regions
@7 Vercel incident feed (JSON) | https://www.vercel-status.com/api/v2/incidents.json

Vercel prints a capital-letter code on its error pages, and that code answers the main question straight away: codes that begin with `INTERNAL_` belong to Vercel, nearly all others to your project.

## Your code or Vercel's? {#errors}

Vercel keeps two lists, one for errors of the application and one for errors of the platform [1]. These are the ones people meet:

| Code | Status | Side | Meaning in one line |
|---|---|---|---|
| `FUNCTION_INVOCATION_FAILED` | 500 | Yours | The function crashed; the log has the stack trace |
| `FUNCTION_INVOCATION_TIMEOUT` | 504 | Yours | It ran longer than allowed, often waiting for a database |
| `FUNCTION_PAYLOAD_TOO_LARGE` | 413 | Yours | The request body is too big |
| `NO_RESPONSE_FROM_FUNCTION` | 502 | Yours | The function ended without an answer |
| `DEPLOYMENT_NOT_FOUND` | 404 | Yours | The address points to a deployment that does not exist |
| `DEPLOYMENT_DISABLED` | 402 | Yours | The account needs attention, usually the payment |
| `DNS_HOSTNAME_NOT_FOUND` | 502 | Yours | A rewrite leads to a name that does not resolve |
| `ROUTER_EXTERNAL_TARGET_ERROR` | 502 | The other server | A site you forward to did not reply within 120 seconds |
| `FUNCTION_THROTTLED` | 503 | Either | See below |
| `INTERNAL_…` | 500 | Vercel | Note code, time and request ID, then check the status |

`FUNCTION_THROTTLED` stands on both lists. It appears when more functions want to run at once than there is room for: a traffic peak, or slow calls that keep functions busy. Vercel adds that in rare cases it also slows requests when the whole platform is under unusual load [2]. If your traffic is normal and the calls behind it are quick, suspect Vercel.

## Limits that feel like an outage {#limits}

- **Time.** On Hobby a function may run 300 seconds. Pro and Enterprise start with the same 300 and can go to 800 [3].
- **Size.** 4.5 MB for a request body unless you switch on the larger limit [3]. Uploads of photos are where people hit this first.
- **Builds.** 45 minutes per build, and 100 deployments a day on Hobby [4]. A bot that commits every few minutes uses that up by the afternoon.
- **Logs.** Runtime logs live for one hour on Hobby, a day on Pro and three days on Enterprise [4]. If you want to know tomorrow why it broke today, copy them now.

## Roll back first, think later {#rollback}

If the trouble started with a deployment, you do not need to know why in order to stop it. Instant Rollback points your domain back at an older deployment without a new build. Three details matter [5]:

1. On Hobby you can only go back to the deployment right before the current one. Paid plans can choose any that once served production.
2. The old deployment keeps its old environment variables. If you changed a key since then, the old version may call a service with a dead one.
3. After a rollback, new pushes no longer go live on their own until you undo it. Many people hunt for this "bug" the next morning.

A rollback also works as a test: if the old version fails in the same way, the change was not the cause.

## Is it the region? {#region}

Static files come from a network of locations, and Vercel moves that traffic to the next region when one fails. Functions are different. They run in one region unless you change it, and by default that is `iad1` in Washington. Automatic failover for functions is reserved for Enterprise [6]. So a green dot for "CDN" and a site without data can be true at the same time: the pages arrive, the functions in the broken region do not answer.

If you can, let the page show something useful without its functions: a cached list, a clear message, a phone number.

## Half a year of incidents {#history}

The 50 newest entries reach back to 23 June 2026, that is 185 days [7]. Builds are the weak spot: named in 13 incidents, ahead of the dashboard with 10 and observability with 5. The delivery of finished sites is hit less often and mostly in single locations.

That gives a simple rule. If you cannot deploy, your visitors are most likely fine, and the best thing to do is nothing: do not delete the project, do not move the domain, wait and press deploy again. The middle duration was 55 minutes, 25 of 46 finished within the hour, and the longest one that touched customers' builds took 6 hours and 36 minutes on 12 October.

The exception came on 20 December: CDN requests and functions failed for 3 hours and 10 minutes. Such days are rare here, and they are the reason to keep a static copy of your most important page somewhere else.
