@read 2026-12-25
@1 Asana Developers: Errors | https://developers.asana.com/docs/errors
@2 Asana Developers: Rate limits | https://developers.asana.com/docs/rate-limits
@3 Asana Developers: Webhooks | https://developers.asana.com/docs/webhooks-guide
@4 Asana status page | https://status.asana.com/
@5 Asana incident feed (JSON) | https://status.asana.com/api/v2/incidents.json

Is Asana down? It rarely is, and when it happens, it is mostly brief. That makes the question harder and not easier: with a tool that stands still for 40 minutes every few weeks, the reason for a blank page is usually somewhere else. This page helps you to find out where.

## Signs that it is Asana {#asana}

- A page with an error and a small nonsense sentence of English words. Asana builds these phrases by chance for every server error, so that support can find the exact case in its records [1]. **Copy it before you reload.** It is the most useful thing you can send to them.
- The web app and the phone fail in the same minute. They are two programs with one origin.
- Colleagues in the same company, but in another city, see it as well.

## Signs that it is not {#not-asana}

- **One project is empty, the others are there.** Somebody changed the rights or put a filter on it.
- **"You do not have access".** That is a decision and not a fault. Ask the owner of the project.
- **It hangs only in the browser.** Try the app on the phone. If that is quick, empty the browser's storage for Asana.
- **Notifications are missing, and only yours.** Look into your own settings, because Asana sends what you chose.

## Five regions, seven lines {#regions}

The status page repeats the same seven lines for the US, the EU, Japan, Australia and the Middle East [4]. Companies with data in Europe should look only at the block for the EU. Of the entries since 2024, several concerned one region alone, such as the automations of the European customers on 21 September 2026.

The line you need depends on what is missing:

| Missing | Line |
|---|---|
| Pages, lists, boards in the browser | App |
| Everything on the phone | Mobile |
| Rules, recurring tasks, imports | Automations and Background Actions |
| E-mails and the inbox | Notifications |
| Changes in connected programs | Webhooks and Event Streams |

"App" and "API" often turn red together. In our list the app is named 29 times and the interface 25 times.

## When a rule did not run {#rules}

Rules belong to the background work, and this line can lie still while you happily tick off tasks. In the night to 24 October 2026 it was so for over two and a half hours: the pages had recovered, but the work behind them was still jammed.

After such a day, do the following. Filter your project for tasks that were changed during that time. Go through them, and start by hand only what is really missing. Do not switch the rule off and on; that does not bring the lost run back, and it can touch old tasks.

## Integrations, in numbers {#api}

Asana answers with ordinary codes, and its documentation says what they mean [1]:

- `402` is not a fault but a question of the plan: the function belongs to a paid one.
- `403` means the key is valid, but this person may not see that object.
- `429` is the brake. 150 requests a minute are allowed in the free version and 1,500 in the paid ones, for each key [2]. Search has its own limit of 60.
- `500` is Asana's fault, with the nonsense phrase described above.

Something that few people expect: refused requests count as well [2]. A script that keeps knocking therefore keeps itself locked out. Respect the header `Retry-After`; it names the exact seconds.

There is also a brake for requests at the same time: 50 when reading and 15 when writing. So a program can be stopped although it is far below 1,500 a minute.

**Webhooks** forgive an outage on *your* side for up to 24 hours. Asana repeats the delivery at growing intervals and also sends an empty sign of life every eight hours. If nothing is answered for a whole day, it deletes the connection [3]. Nobody rings you up about that. So after a long weekend with a dead server, check whether your webhook still exists. For losses on the other side, Asana recommends asking the interface regularly for the state in addition. That this is no theory was shown at the beginning of August 2026, when for a day and a half some events were not sent at all.

## A working day without Asana {#meanwhile}

Tasks are patient. What suffers during an hour of standstill is the meeting that was to be held with the project on the screen. Hold it anyway and write decisions down as sentences with a name and a date: "Kim sends the draft on Thursday." From this a task can be made in ten seconds later.

If you had text open in a description, copy it before you reload. If a comment does not go through, do not click five times. After the repair you would see it five times.

An administrator can export projects as a table. For a project with a hard deadline that is worth doing once a week.

## Asana outages: 29 months in one list {#history}

The 50 entries go back to 26 July 2024 [5]. That is fewer than two a month. Half of those with a duration lasted 46 minutes or less, among them total failures: 46 minutes in all regions on 7 November 2025, 37 minutes on 21 October 2026. The longer afternoon was 31 August 2026, when according to the title a quarter of the users had a full outage for two hours.

23 entries end with a report, a high share. Two entries last almost two weeks. One was only maintenance of the connection for AI tools. The other was serious for a small group: in March 2026 a failure at Amazon in the Emirates made Asana unreachable for customers whose data lies in the Middle East.

Autumn 2026 was busier than the summer. Five entries fell into September alone, one each into November and December.
