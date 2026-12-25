@read 2026-12-25
@1 Fly.io Docs: Troubleshoot your deployment | https://fly.io/docs/getting-started/troubleshooting/
@2 Fly.io Docs: Deploy an app | https://fly.io/docs/launch/deploy/
@3 Fly.io Docs: Volume snapshots | https://docs.fly.io/volumes/snapshots
@4 Fly.io Docs: Regions | https://docs.fly.io/reference/regions
@5 Fly.io incident feed (JSON) | https://status.flyio.net/api/v2/incidents.json

Fly.io runs your app on small virtual machines in cities you choose. That makes outages very uneven: Tokyo can be in trouble while Frankfurt never notices. The first question here is therefore not "is Fly.io down" but "is **my region** down".

## Three commands before anything else {#commands}

1. `fly status` shows whether your Machines run, and in which region.
2. `fly checks list` shows why a started Machine still gets no visitors.
3. `fly logs` in one window while you repeat the failing request in another.

If the tool itself behaves oddly, `fly doctor` tests your own connection, and an old version of the tool is a known source of strange errors [1]. If all three look fine and the site still does not answer, compare your region with the list on the status page.

## What the proxy is telling you {#errors}

Every request first meets Fly's proxy, and the proxy's answer is precise [1]:

| Answer | What the proxy found | Typical cause |
|---|---|---|
| 502 | A Machine, but no proper reply from the app | A crash, the wrong port, or a deploy that is not finished |
| 503 | No healthy Machine at all | All stopped, failing checks, or a problem in the region |
| `401 Unauthorized` while pushing an image | The registry refuses you | An old login: sign out and in again. If that does not help, a registry incident |
| 520 behind Cloudflare | Cloudflare cannot read the reply | Look at Fly's logs, not at Cloudflare |

The most frequent mistake costs beginners an evening: the app listens on `127.0.0.1`. It has to listen on `0.0.0.0` and on the port that stands as `internal_port` in `fly.toml`. Running out of memory looks like a crash to the proxy, so check this too when 502s come and go.

## The build hangs {#builds}

"Waiting for depot builder…" that never ends means that the remote build service has trouble, not your project. There are two ways round it, both from the documentation [1]:

- `fly deploy --depot=false` uses the older remote builder.
- `fly deploy --local-only` builds on your computer. You need Docker for that, and the upload takes longer, but no build service of Fly's is involved.

An image over 8 GB is rejected; that is a limit, not an incident.

## Trouble that began with a deploy {#release}

Before you suspect Fly, think of your last release. How the old version is replaced is your own choice [2]. In the `rolling` way, which is the default, one Machine after the other is renewed. With `canary` a single new one has to pass its checks first. With `bluegreen` a complete second set starts beside the old one, and visitors are moved over only when every new Machine is healthy. And `immediate` takes them all down together, so for a moment nobody is served. If your outage began in the minute of a deploy and ended with it, this one word explains it.

The opposite case exists, too: the app is dead in one region and the status page shows nothing. Then the single server under your Machine may be the cause [1]. Such a thing is too small for a public page, but `fly status` tells you.

## One region is a single point of failure {#regions}

The first deploy of an app gives you two Machines for safety [2]. Both stand in the same region. If that region has a problem, both are gone. Fly's own advice fits in one line [1]:

`fly scale count 2 --region iad,ord`

This is easy for an app without data of its own. With a volume it is not, because a volume belongs to one server in one place. Fly takes a snapshot of every volume each day and keeps it for five days; you can set anything from 1 to 60 [3]. Fly warns in plain terms that a single copy on a single volume can lose everything written since the last snapshot. If the data matters, run a second copy, or keep the database somewhere else.

A detail for the day of the move: your app may leave through a different IP address in the new region. If a partner only lets known addresses in, order a fixed outgoing address beforehand.

## Two months, told honestly {#history}

Fly.io writes short, frank incident notes, and the feed [5] shows it. The 25 entries we read on 25 December 2026 go back 60 days. The middle duration was 1 hour and 11 minutes, five took longer than four hours.

What stands out is geography. Los Angeles was out for two full days from 12 November, the only entry with the impact "critical". Tokyo had two partial outages at the end of November, of 3 hours 38 minutes and 7 hours 35 minutes. São Paulo needed emergency work for a quarter of an hour. None of these entries names an app in another city.

The rest were shared parts: the API for Machines, the store for secrets, connections to addresses at AWS. When those fail, you cannot deploy or change anything, but Machines that already run normally carry on. So resist the urge to restart. A stopped Machine that cannot be started again is worse than one you leave alone.

The feed does not name the affected part in a readable field, so our count goes by the titles. Codes such as LAX, NRT or IAD are airport names; the full list is in the documentation [4].
