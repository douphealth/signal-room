@read 2026-12-25
@1 Grafana Docs: Usage limits of Grafana Cloud | https://grafana.com/docs/grafana-cloud/platform/pricing-and-usage/usage-limits/
@2 Loki Docs: Request validation and rate limits | https://grafana.com/docs/loki/latest/operations/request-validation-rate-limits/
@3 Alloy Docs: prometheus.remote_write | https://grafana.com/docs/alloy/latest/reference/components/prometheus/prometheus.remote_write/
@4 Grafana Cloud status page | https://status.grafana.com/
@5 Grafana Cloud incident feed (JSON) | https://status.grafana.com/api/v2/incidents.json

When the monitoring fails, you lose your eyes and not your legs: your own services probably go on running, only you no longer see them. This changes the order of what has to be done. First somebody must watch by other means, and only then does the repair of the dashboards matter.

## Yours or theirs? {#which}

Grafana exists twice. As a program you run it yourself, on any server; there is no status page for that, and nobody but you can restart it. As *Grafana Cloud* it runs with the company, and only this is what the status page describes.

You see the difference in the address. If it ends in `grafana.net`, read on. If it is a name of your own company, look at your server: whether the disk is full, whether the database answers, whether the data source can be reached.

## Find your line among 581 {#region}

Only two of the pages that we follow are longer. The reason is a grid: about a dozen products, each repeated for every region [4], and the regions carry names like `prod-us-east-0` or `prod-eu-west-2`.

So you need two words before you read anything: the product (metrics, logs, traces, alerting) and the region of your stack. The administration of your stack shows it, and it often hides in the addresses to which your collectors send. Write both on the wall next to the emergency numbers.

There is a trap in the names. `prod-us-east-0` is Ohio and `prod-us-east-3` Virginia, and an outage in one says nothing about the other. Then compare: on 17 December the first one returned errors to all kinds of queries for more than an hour, and the rest of the world was well.

## Reading and writing are two things {#read-write}

This is the most valuable distinction on the whole page. For metrics and traces the page separates *querying* from *ingestion*.

- **Querying is disturbed.** Dashboards are empty or slow, but the data keep arriving. Afterwards the curve is complete, and nothing needs to be done.
- **Ingestion is disturbed.** Data do not come in. Now it depends on your collector whether there will be a hole.

An empty panel shows both in the same way. Look at the page before you write "data lost" in the chat.

## How long the collector remembers {#buffer}

Grafana's own collector, Alloy, writes metrics to the disk first and then sends them. If the other side does not answer, or answers with an error from the 500 family, it tries again [3].

But the memory is limited. By default it is tidied up every two hours, and what is older than eight hours is thrown away in any case [3]. As a rule of thumb: a disturbance of an hour or so leaves no trace, a whole night does. If your disk allows it, lengthen the time *before* you need it. And do not restart collectors during an outage without knowing where they keep this memory; in a container without a lasting disk it is gone.

Logs have an additional border. Loki refuses lines that are too old, with the reason `greater_than_max_sample_age` [2]. Whoever sends a week-old file afterwards should reckon with that.

## 429: your own flood {#limits}

A service of yours goes wild and writes the same error ten thousand times a second. Then Grafana Cloud brakes, and it looks as if logs had failed. Some of the starting values [1]:

| What | Default |
|---|---|
| Metrics, active series | 150,000 |
| Logs, amount per second | 5 MB |
| Logs, active streams | 5,000 |
| Logs, length of one line | 256 kB, cannot be changed |

`rate_limited` means that all your logs together are too many, `per_stream_rate_limit` that a single source is too loud. Both come with a 429, and sending again later works [2]. The better cure is to silence the source. Your present limits stand in the data source `grafanacloud-usage`, which you can query like any other.

## Who wakes you now? {#alerts}

Alert rules are worked out in the cloud as well. If this stops, your telephone stays quiet, and silence looks like good news. It can also be merely late: on 23 December personal notifications in one region were delayed because the messages to Microsoft Teams had backed up.

Two things help, and both have to exist beforehand:

1. A second, very simple check from another provider that only asks whether your shop answers, and that sends a text message.
2. An alarm that rings when the *regular sign of life* is missing. Then a failure of the monitoring reports itself.

During the outage appoint one person who opens the most important pages by hand every quarter of an hour. That sounds like 1995, and it works.

## Grafana Cloud outages: fifty entries in ten weeks {#history}

The feed holds the newest 50, and with Grafana they go back only to 19 October 2026 [5]. This is not a sign of bad work but of the size of the grid, and of a company that enters even a slow probe in Jakarta. Only four were critical, and all of these concerned a single region: 28, 52, 65 and 97 minutes.

The middle duration is 102 minutes. The long entries, up to three days, were about billing charts, calls to numbers in Brazil and an upstream name service.

Worth keeping from 15 December: Grafana itself could not be opened in Belgium, because an own change had brought down the login. The data behind it were not mentioned as affected. So in such a case first suspect the door, not the archive.
