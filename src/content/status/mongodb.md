@read 2026-12-25
@1 MongoDB Docs: Troubleshoot connection issues | https://www.mongodb.com/docs/atlas/troubleshoot-connection/
@2 MongoDB Docs: Free cluster limits | https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/
@3 MongoDB Docs: Retryable writes | https://www.mongodb.com/docs/manual/core/retryable-writes/
@4 MongoDB Docs: Test primary failover | https://www.mongodb.com/docs/atlas/tutorial/test-resilience/test-primary-failover/
@5 MongoDB Docs: Atlas service limits | https://www.mongodb.com/docs/atlas/reference/atlas-limits/
@6 MongoDB incident feed (JSON) | https://status.mongodb.com/api/v2/incidents.json

An Atlas cluster that cannot be reached is usually healthy behind a closed door. The door is the list of allowed addresses, the network you sit in, or a password with a special character. Go through these before you look for an outage.

## Four doors to try, in this order {#doors}

1. **The access list.** Atlas only accepts connections from addresses you have entered for the project [1]. A new home connection, a new server or a VPN is enough to be locked out. This is the first thing to check if it worked yesterday and you changed the place, not the code.
2. **The port.** Clusters listen on 27017, sharded clusters also on 27016 [1]. Guest networks and some offices block both. Try a phone hotspot.
3. **The name.** `querySrv ECONNREFUSED` means that your computer could not look up the special DNS entry behind `mongodb+srv://`. The database was never asked. Another DNS server, or the longer address without `srv`, gets round it.
4. **The password.** Characters such as `@`, `:` or `/` must be percent-encoded inside the connection string [1]. Otherwise even the correct password is refused.

## "Too many open connections" {#connections}

This text appears when the tier's limit is reached, and it hits careless code sooner than big traffic. A free cluster allows 500 connections in total [2], an M10 cluster 1,500 for each of its nodes, of which Atlas keeps 10 for itself [5].

The usual cause is a program that opens a new client for every request. Create one client when the program starts and share it. The setting `maxPoolSize` limits how many connections one process may hold. If you need room immediately, restart the application: that closes what it left open.

## Free clusters: slow is a rule, not a fault {#free}

| Limit of a free cluster [2] | What you notice |
|---|---|
| 100 operations a second | Requests queue up and take longer than a second |
| 10 GB in and 10 GB out within seven days | The network speed is cut |
| 30 days without a connection | The cluster is paused; you resume it by hand |

If a small project is quick in the morning and slow while you import data, you have met the first line. Nothing on the status page will ever mention it.

## What happens when a node fails {#failover}

A cluster consists of several copies. When the leading one disappears, the others choose a new leader, which takes about five seconds on average [4]. Your program should survive this without help:

- Drivers repeat a failed write **once** [3]. That covers a short change of leader, not a lasting network fault.
- A write with write concern 0 is not repeated at all. If you use that setting for speed, you have chosen to lose data on such a day.
- From tier M10 up, Atlas has a button that triggers the change of leader on purpose. Press it on a quiet afternoon and watch your application. If users see errors for a minute, the fault is in your settings, and you have found it cheaply.

## While Atlas has trouble {#meanwhile}

Look at *what* is disturbed. In the incident list, management is hit more often than data: creating, scaling and changing clusters, sending alerts, building charts. If your cluster still answers, do not scale it now. A change that starts and cannot finish is worse than a slow afternoon.

If the cluster itself is out, a second region or a second cloud is the only thing that helps, and it has to exist beforehand. For small projects a nightly `mongodump` to a different provider is the honest minimum.

## 299 days, and one very long entry {#history}

Fifty incidents since 1 March 2026 stood in the feed on 25 December [6]. Twenty-nine of them name only "MongoDB Cloud", the part for nearly everything, so the page is less exact than it looks. Government clouds have 11 entries, search, stream processing and data federation three each.

Half of the finished incidents took more than 2 hours and 35 minutes and eight took longer than a day. One stands apart: operations on clusters in two AWS regions in the Gulf were impaired from 1 March for more than half a year. A follow-up entry for the same two regions, opened on 3 September, was still open when we read the feed.

That is a good reason not to trust the headline alone. "One open incident" at MongoDB may have been standing there for months and concern a region you have never used. On 13 December, on the other hand, clusters on Azure were at risk for 17 hours, and the note was only rated "minor".
