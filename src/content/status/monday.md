@read 2026-12-25
@1 monday.com Developers: Rate limits | https://developer.monday.com/api-reference/docs/rate-limits
@2 monday.com Developers: Errors | https://developer.monday.com/api-reference/docs/errors
@3 monday.com Developers: Webhooks | https://developer.monday.com/api-reference/reference/webhooks
@4 monday.com status page | https://status.monday.com/
@5 monday.com incident feed (JSON) | https://status.monday.com/api/v2/incidents.json

Your boards live in one of four places. The status page of monday.com is divided the same way: US, EU, AUS and IL, each with the same 17 lines [4]. A red lamp in Europe says nothing about an American account. So the first question is not "Is monday.com down?" but "Which region are we?" Ask your administrator on a quiet day and write the answer into the team handbook.

## The board does not load {#board}

The line for this is called **Platform**. It is the most frequent guest in the list, with 23 of 50 entries.

Before you announce an outage to forty colleagues:

- Open the board in a private window. If it loads there, an extension or an old copy in the browser was to blame.
- Open a *small* board. If it appears at once and the large one does not, then the size is the matter. monday.com itself sets a limit of 10,000 items for a board and refuses new ones above it [2].
- Ask a person outside the office network. Company firewalls produce the most convincing false outages.

Reload once after the all-clear. monday.com writes this into its own closing messages, because an open tab keeps the broken state.

## The board works, but nothing happens by itself {#automations}

Automations are ten times in the list. The typical picture: you set a status to "Done", and the message to the next colleague does not come. They are usually late and not lost. That creates a trap of its own: whoever moves the item by hand gets the same step twice when the queue is worked off.

What helps is a list on paper with three columns: item, what should have happened, done by hand yes or no. After the repair you look at every line once.

If only *one* automation is silent, look at its history. A person who left the company and whose account was closed is a more likely reason than a server.

## E-mails, updates and the login code {#mail}

| You miss | Where to look |
|---|---|
| updates in the item | Communication |
| mails from the CRM, mass mailing | Emails & Activities |
| the code for signing in | Login / SSO |
| results in the search, the activity log | Search |

Two of the longest faults were quiet ones of this kind. In February sign-in mails did not reach certain mail providers for almost 42 hours. In April mass mails appeared in the statistics up to hours late, and monday.com stressed that nothing was lost. If you send a mailing on such a day, do not send it again because the counter says zero.

## Own scripts and connected tools {#api}

The interface of monday.com has a peculiarity that costs many people a day: an error can come with **HTTP 200**. The answer then holds a list named `errors`, sometimes next to half of the data [2]. A script that asks only for the number thinks everything is fine.

The brakes are measured in points, not in requests. Every query has a "complexity". For an app there are five million points a minute for reading and the same for writing; a personal key has ten million in total, in a trial or free account one million [1]. In addition there is a daily number of calls, from 200 in the smallest to 25,000 in the largest plan, and it begins anew at midnight UTC [1].

From this follows a useful sign:

- Dead since the afternoon, alive again at midnight UTC: that was your daily allowance.
- Stops for a minute and then runs: that was complexity. The answer says how many seconds to wait.
- Fails for everyone and at any size: only that looks like an outage.

One message speaks of a temporary block of the interface and points to the status page itself [2]. In that case it is not your script.

Webhooks are sent when something changes on a board [3]. Do not rely on them alone after a disruption. Compare the board with your own copy once.

## Work on without the board {#meanwhile}

A team does not need forty columns in order to survive an hour. It needs to know who does what until lunch. Write that into the chat, one line for each person, and let *one* colleague enter it later. If you regularly export the most important board to a spreadsheet, for instance every Friday, you will have an answer at hand even on a bad Monday.

Do not build a second board in another tool in a hurry. Afterwards you have two truths.

## monday.com outages: thirteen months of entries {#history}

Between 25 November 2025 and 16 December 2026 there are 50 [5]. Half of the finished ones took less than an hour. Six were rated critical; the last of these, on 5 September, has the title of a planned maintenance in August, and yet its first message speaks of reports of trouble with connections. Do not judge by titles alone.

The most serious one of autumn was on 9 November: the US server was unreachable for around an hour because one of the main databases was overloaded. Dashboards and automations took longer than the boards to recover. This order is typical and good to know: first the board comes back, then the automatic part, last the figures.

After six incidents the company published a report. Read it if you need times for a contract: on 9 November the entry was open for more than twice as long as the server was away.
