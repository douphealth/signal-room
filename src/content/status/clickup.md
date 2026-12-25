@read 2026-12-25
@1 ClickUp Developer: Rate limits | https://developer.clickup.com/docs/rate-limits
@2 ClickUp Developer: Common errors | https://developer.clickup.com/docs/common_errors
@3 ClickUp Developer: Webhook health | https://developer.clickup.com/docs/webhookhealth
@4 ClickUp Developer: Webhooks | https://developer.clickup.com/docs/webhooks
@5 ClickUp status page | https://status.clickup.com/
@6 ClickUp incident feed (JSON) | https://status.clickup.com/api/v2/incidents.json

Is ClickUp down, or just one corner of it? ClickUp puts tasks, documents, chat, whiteboards and time tracking into one window. If the window stays white, everything seems to be gone; usually it is one part. The status page has 22 lines and no groups [5], so finding the right one is quick, if you know what your problem is called there.

## Your problem and its line {#lines}

| What you see | Line |
|---|---|
| Nothing loads, not even the sidebar | ClickUp Platform |
| The sidebar is there, but spaces and lists are missing | Hierarchy |
| The list opens, the task does not | Tasks |
| The list is empty, the calendar full | Views |
| A field shows no value | Fields |
| Rules do not run | Automations |
| The answer of the assistant does not come | Brain |
| A script gets errors, the browser does not | Public API |

"Hierarchy" is ClickUp's word for the tree of spaces, folders and lists. Knowing it saves you a wrong search.

## Before you call it an outage {#check}

**A filter.** The most frequent reason for "all my tasks are gone" is a filter that somebody saved in the common view. Open the same list in another view.

**Your rights.** If a colleague sees the task and you do not, it was made private or moved. This cannot be repaired by waiting.

**The desktop app.** It is a shell around the website. If the browser works and the app does not, restart the app, and update it when it asks.

**The network.** ClickUp's phone app over mobile data is the fastest cross-check. If it runs there, the firewall or the VPN of the office is to blame.

If all four are in order, and somebody in another company reports the same, then it is ClickUp.

## Automations and webhooks {#automations}

Two things people confuse. An automation runs *inside* ClickUp. A webhook sends a message *out*, for example to your own program.

For webhooks ClickUp has strict rules, and after an outage on your side they are more important than the outage [3]:

- Your server must answer within seven seconds.
- For each event there are up to five attempts. After that it is given up, and **it is not sent again**, even when your server recovers.
- After 100 such failures the webhook is suspended.
- Whoever answers with 410 or 401 is suspended immediately.
- ClickUp does not notify you about this.

So put it in your calendar: after each longer maintenance of your own server, look at the state of the webhook and set it back to active if necessary. What was missed in between you have to fetch yourself.

A second trap: a webhook hangs on the person who made it. If this person's account is closed, it stays in the list and falls silent [4]. If an integration goes quiet on the last day of a month, ask the personnel office before the technicians.

## When the interface says no {#api}

The number of requests depends on the plan: 100 a minute in the smaller ones, 1,000 and 10,000 in the larger ones, for each key [1]. Too many give a 429. The header `X-RateLimit-Reset` contains the time at which it goes on.

Codes that begin with `OAUTH_` are never an outage. They mean that a permission is missing, was withdrawn, or was not given for this workspace [2]. In that case connect the integration again; waiting does not help.

And a message about CORS in the browser console says only that the request was sent straight from a web page, which ClickUp does not allow [2].

## Working on for an hour {#meanwhile}

- Leave open what is open. A task that still stands on the screen can be read, even if it cannot be saved.
- Write comments in a text file. Paste them later, with the time in front.
- Do not start timers. Note beginning and end on paper, and enter the time afterwards.
- Hold the stand-up without the board. Each person names one thing. You will be surprised how short it becomes.
- Do not send colleagues into a *second* tool. The hour is over quickly, and the double tasks remain.

People who live by a fixed plan should have next week's as a printed or saved table every Friday.

## ClickUp outages: a warning about the numbers {#history}

On other pages of this site we say how often a service failed. For ClickUp we cannot do that honestly, and here is why.

The public feed contains 25 entries [6]. Twenty-four of them carry the same entry date, 20 July 2026, 09:27 UTC. If you open them, you find times from **August 2018 to April 2019**. Evidently old messages were taken over into the present page on that day. Whoever only counts them gets a frightening July that never happened.

Exactly one entry is recent: on 27 July 2026 the search was impaired for some customers in the US. It was entered on 1 September, five weeks after the event.

It would be wrong to conclude from this that ClickUp has been free of faults since then. It shows only that this feed is not a good diary. For the moment itself, the lamps above are the better source, and next to them the question to a colleague outside your company. If you need proof for a contract, ask ClickUp's support in writing for a list of the incidents, and keep your own notes with the time.
