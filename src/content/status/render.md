@read 2026-12-25
@1 Render Docs: Troubleshooting deploys | https://render.com/docs/troubleshooting-deploys
@2 Render Docs: Free instances | https://render.com/docs/free
@3 Render Docs: Health checks | https://render.com/docs/health-checks
@4 Render Docs: Rollbacks | https://render.com/docs/rollbacks
@5 Render Docs: Postgres backups | https://render.com/docs/postgresql-backups
@6 Render Docs: Uptime best practices | https://render.com/docs/uptime-best-practices
@7 Render incident feed (JSON) | https://status.render.com/api/v2/incidents.json

If your service on Render needs a minute to wake up, nothing is broken: that is how the free plan works. If it does not wake up at all, this page helps you find out whether the fault lies in your start command, in a health check or at Render.

## The one-minute wait {#cold-start}

A free web service goes to sleep after 15 minutes without a visitor. The next request wakes it, which takes about one minute; until then Render shows a loading page [2]. People who watch their own project once a day see this wait every single time and take it for an outage.

There is also a monthly allowance of 750 free hours for each workspace. Two services that never sleep use it up before the month is over. After that they are suspended until the new month, and a suspended service answers 503.

A free Postgres database has an end date as well: 30 days after it was created [2]. "The database was there yesterday" is, on this plan, a normal sentence.

## 502 or 503? {#errors}

| What you see | Common reasons, according to Render [1] | Look here |
|---|---|---|
| 502 | The service never had a successful deploy, or its only instance keeps failing the health check | Events and logs of the service |
| 503 | Suspended, still waking up, or in maintenance mode | The banner in the dashboard |
| "Port scan timeout reached" | The app listens on the wrong address or port | Bind to `0.0.0.0` and the port in `PORT`, which is 10000 unless you change it |
| Exit code 137 | The process was killed from outside, often after failed health checks | Memory graph, health check path |

The third row is the classic for a first deploy. On a laptop, `localhost:3000` works; on Render nobody can reach it.

## Your health check decides {#health}

Render calls the path you named and wants a 2xx or 3xx within five seconds. An instance that fails for 60 seconds in a row is restarted. During a deploy, the new version has 15 minutes to become healthy, otherwise the deploy is cancelled and the old version stays [3].

So think about what your check tests. If `/health` asks the database, a slow database makes Render restart a perfectly good web server, again and again, and a small fault becomes a big one. Let the check answer for the process only, and watch the database somewhere else.

## When it really is Render {#meanwhile}

1. **Leave the running version alone.** While builds are disturbed, services that already run usually continue. A deploy that you start now has to go through the part that is broken.
2. **Roll back if your last deploy started it.** Render then switches automatic deploys off, so that the next push does not bring the error back. You have to switch them on again yourself [4].
3. **Two instances instead of one.** Render places them on different machines, so the loss of one machine does not take you offline [6]. This helps against a broken server, not against a broken region.
4. **Know your backup.** Paid databases can go back to any moment of the past three days on the Hobby workspace plan and seven days on Pro or higher [5]. Restoring creates a new database, so your app needs the new address.

## Which region, which part {#history}

We counted the 50 newest incidents on 25 December 2026; the oldest is from 8 April [7]. "Builds and Deploys" leads clearly: Oregon was named in 17 cases, Singapore in 13, Frankfurt in 12, Ohio and Virginia in 11 each. Web services that were already running were hit far less, in Oregon five times. Databases in Oregon were named six times.

Do not read this as "Oregon is bad". Many build faults hit all regions at once, and Oregon was in the list a few times more than the rest. If you choose a region, choose the one near your users.

Incidents at Render tend to be clear-cut: 22 of 50 were "major" or "critical", yet the middle duration was 56 minutes. The longest one was 28 hours of a slow dashboard, which visitors of your site did not notice. On 18 December, free services did not wake up for more than four hours. Anyone who saw an endless loading page that day was right to blame Render.
