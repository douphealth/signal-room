@read 2026-12-25
@1 Linear Docs: Download Linear, real time sync and offline | https://linear.app/docs/get-the-app
@2 Linear Docs: Workspaces | https://linear.app/docs/workspaces
@3 Linear Docs: Exporting data | https://linear.app/docs/exporting-data
@4 Linear Developers: Rate limiting | https://linear.app/developers/rate-limiting
@5 Linear Developers: Webhooks | https://linear.app/developers/webhooks
@6 Linear Developers: GraphQL API | https://linear.app/developers/graphql
@7 Linear: Post mortem of 24 January 2024 | https://linear.app/now/linear-incident-on-jan-24th-2024
@8 Linear incident feed (JSON) | https://linearstatus.com/api/v2/incidents.json

Linear hides its own outages quite well. The app keeps a copy of your workspace on the device and lets you go on working when the servers do not answer. That is pleasant, and it has a price: you can believe for an hour that the team sees your changes while nobody does.

## The word to look for is "Syncing" {#syncing}

It appears beside the name of the workspace, at the top of the side bar, with a number. The number counts the changes that are waiting on your device [1]. This gives you a better test than any status page:

- **No "Syncing", but a colleague does not see your issue:** your side has delivered. Let the colleague reload the app.
- **"Syncing" with a small number that falls:** a slow moment. Nothing to do.
- **The number grows with every edit:** the connection to Linear is interrupted. It may be your network. Open Linear on a phone with mobile data; if the same thing happens there, it is Linear.

The waiting changes survive a restart of the app [1]. So closing the window is safe. Clearing the data of the browser is a different matter, because the copy lives there.

## The trap in offline work {#overwrite}

Linear calls its offline mode a safety net and not a full function, and explains why: when the connection returns, it does not look at how old a change is before it saves it [1]. Imagine that you rewrite a description at ten o'clock without a connection. A colleague improves the same text at eleven. At twelve your laptop is online again, and your version from ten replaces the better one.

During a longer outage, therefore:

1. Create new issues as much as you like. A new issue cannot overwrite anything.
2. Write longer thoughts as a comment and not into the description.
3. Do not clear out the backlog now. Moving 80 issues offline means 80 chances to undo somebody's work.
4. When the number is back at zero, look through the issues you touched.

## Two regions, two systems {#regions}

A workspace is kept either in the United States or in the European Union. That is chosen when it is created and cannot be changed afterwards [2]. The status page lists app, API and integrations once for each region, and incidents often hit one of them only. The worst entry of the past months, on 27 September 2026, concerned only Europe.

Which one is yours? An administrator finds it in the workspace settings under "Time & region". Note it in your team handbook. In the middle of an outage nobody remembers.

## When a script or an integration fails {#scripts}

- **HTTP 200 and still wrong.** Linear's API uses GraphQL. A call can succeed in one half and fail in the other, and it still answers with 200. Read the list named `errors` in every answer [6].
- **Rate limited.** With a personal key there are 2,500 calls an hour, and the limit counts for the *person*, not the key [4]. A second key for the same user brings nothing. An app with OAuth gets 5,000 per user, calls without a login 600 per address. If a nightly report runs under your own name, it can use up the calls of your editor plugin.
- **A webhook has gone quiet.** Linear waits five seconds for an answer. After a failure it tries three more times: after one minute, one hour and six hours. If your address stays silent, the webhook may be switched off, and then somebody has to switch it on again by hand [5]. If you were offline for a night, look there first.

The incident list has several cases in which Linear was fine and the partner was not: Slack on 11 November, ChatGPT on 26 November. If only the messages in a channel are missing, check [Discord](/status/discord), [GitHub](/status/github) or whichever service stands at the other end.

## Prepare on a quiet day {#prepare}

Administrators can export all issues as a CSV file; the link arrives by e-mail and works for 12 hours [3]. Attachments are not included. Do this before a big release or an audit, not during the disturbance, since the export needs the same servers. For a single sprint it is enough to export the view you work with.

A plan for the stand-up meeting costs nothing: one person keeps the current view open on a device and does not reload it. Everybody else can follow on the shared screen.

## Linear outages: two hundred days in the feed {#history}

The 25 newest entries go back to 9 June 2026 [8]. The middle duration was 57 minutes. One was rated critical and four major. Eleven fall into the last 90 days, about one a week.

Read the critical one in full, because its length misleads. By its time stamps it lasted 66 minutes. In the text Linear writes that users in the EU were affected from 00:55 to 11:15 UTC, more than ten hours, and that a faulty release was the cause. The entry was simply opened late, on a Sunday. The newest one, on 25 December, was even written after the event: up to 45 minutes of delay in some American workspaces. So a green page on a weekend morning proves little, and the number beside "Syncing" proves more.

Linear can also tell an unpleasant story properly. After 24 January 2024 it published how a database change had deleted data on its own production servers, and that over 99 percent of it was back within 36 hours [7]. If you want to know how a provider behaves on its worst day, that text says more than any percentage.
