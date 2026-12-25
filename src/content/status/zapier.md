@read 2026-12-25
@1 Zapier Help: Zap limits | https://help.zapier.com/hc/en-us/articles/8496181445261-Zap-limits
@2 Zapier Help: Replay Zap runs | https://help.zapier.com/hc/en-us/articles/8496241726989-Replay-Classic-Zap-runs
@3 Zapier Help: Webhooks, common problems | https://help.zapier.com/hc/en-us/articles/8496291737485
@4 Zapier Help: Error notifications | https://help.zapier.com/hc/en-us/articles/8496289225229
@5 Zapier incident feed (JSON) | https://status.zapier.com/api/v2/incidents.json

A Zap that did not run has three possible culprits: Zapier, the app at one end, or a limit of your own plan. Zapier's status page only knows the first. The Zap history knows all three, so open that first.

## Read the state of the run {#states}

| In the Zap history | What it means | What to do |
|---|---|---|
| No run at all | The start signal never came. The app did not send it, or the Zap is off | Check the first app, then the switch of the Zap |
| **Held** | Nothing is lost. A limit or a safety stop applies | Release or replay it, see below |
| **Errored** | One step got an error from an app | Read the error of exactly this step |
| **Success**, but the result is missing | The app accepted it and did something else | Look at the data that was sent |

"Held" frightens people for no reason. Zapier keeps the data of the start signal, and you can run it later [1].

## Limits that look like an outage {#limits}

- **The month's tasks are used up.** From this moment every run is held until the new month or a bigger plan. Zapier warns by mail; in many companies that mail goes to somebody who has left.
- **Too many at once.** If 100 or more events arrive together at a Zap that checks for news at intervals, Zapier stops and asks by mail whether this is meant [1]. This happens after every large import. Without an answer, nothing goes on.
- **Free plan:** a Zap that checks at intervals is held after 200 requests in ten minutes [1].
- **Webhooks:** more than 20,000 requests in five minutes per user get a 429 [1]. A single one may have 10 MB when it comes in and 5 MB when it goes out. Larger ones end with a 413 [3].

One more that is not a limit but sounds like it: "Error -2" on a webhook means that Zapier could not find the address. Often there is just a space in front of it [3].

## Whose fault? A test with two apps {#test}

1. Look at which **app** the failed step belongs to.
2. Does another Zap with the *same* app fail as well? Then it is that app or your connection to it. Reconnect the account and look at the status page of the app.
3. Do Zaps with *different* apps fail at the same time? Then it is probably Zapier.

The titles of the incidents show how often step two is the answer. Most of the recent entries concern a single app such as ServiceTitan, Wufoo, Salesforce Pardot, Google Ads or Jira. The rest of Zapier ran without a fault at the time.

## After the fault: catch up {#replay}

Zapier can repeat failed runs, by hand on every plan, and by itself with **Autoreplay** on the paid ones [2]. Before you press the button, think for a moment:

- Will a second attempt do something twice? An invoice, a message to a customer, an order? If a run failed in step four, steps one to three have already happened.
- Is the order important? Replayed runs come later than new ones. A replay can overwrite a fresh value with an old one.
- Runs that never started cannot be repeated. If the start signal was lost, you have to trigger it again in the first app.

For anything that costs money, put a check in front of the step: "does this order already exist?" That one search makes every replay harmless.

## Do not depend on one path {#meanwhile}

Decide which of your Zaps would hurt after four hours of silence. Usually it is two or three. For these: write down how the job is done by hand and who does it, send error mails to an address that several people read [4], and put the source data in a list that is filled without Zapier.

## 81 days, 25 entries {#history}

On 25 December 2026 the feed held 25 incidents since 5 October [5]. Twenty of them carry **no** impact rating, four are "major". Zapier rates modestly, so the colour at the top says less here than the title.

The middle duration was 2 hours and 33 minutes; 6 of 25 were over within the hour, 5 took more than a day. One of the longest waited for somebody else: the link to Salesforce Pardot was disturbed for three and a half days.

The newest entries include delays with Zaps that are started by webhooks, two and a half hours on 18 December. If your webhook was sent and the Zap ran later, that could be the explanation.
