@read 2026-12-25
@1 Resend Docs: Errors | https://resend.com/docs/api-reference/errors
@2 Resend Docs: Usage limits | https://resend.com/docs/api-reference/rate-limit
@3 Resend Docs: Idempotency keys | https://resend.com/docs/dashboard/emails/idempotency-keys
@4 Resend Docs: Webhook retries and replays | https://resend.com/docs/webhooks/retries-and-replays
@5 Resend incident feed (JSON) | https://resend-status.com/api/v2/incidents.json

An e-mail that does not arrive can be stuck at four places: in your code, at Resend, at the receiving mail provider, or in a spam folder. Only one of these is a Resend outage. The answer you got when sending narrows it down in seconds.

## What Resend answered {#errors}

| Status and name | What is wrong | Who repairs it |
|---|---|---|
| 400 or 401 `validation_error`, "API key is invalid" | The key was deleted or copied wrongly | You |
| 403 "domain is not verified" | You send from a domain without the DNS records | You |
| 403 "This API key is suspended" | The account is blocked | Write to support |
| 429 `rate_limit_exceeded` | Too many calls in one second | You: slow down |
| 429 with a daily or monthly quota | The plan's number of mails is used up | You, or the calendar |
| 500 `application_error` | Something unexpected at Resend | Resend |
| 503 | Resend is not available for the moment | Resend |

The names are Resend's own [1]. If you got a 200 with an ID and the mail is missing, stop looking at the API: search for the ID in the dashboard. There you see whether it was delivered, delayed or refused.

## Ten a second, for the whole team {#limits}

The normal limit is ten requests per second, and it counts for the team and not for each key [2]. A newsletter script and the password mails of your shop share it. When the script starts, the password mails fail with a 429, and it looks like an outage of one minute, every Tuesday at ten.

The answer headers `ratelimit-remaining` and `ratelimit-reset` show how close you are. The way out is the batch endpoint, or a queue which lets the important mails pass first.

## Retry without sending twice {#idempotency}

This is the most useful thing Resend offers for bad days. Give every request a key of its own, for example `welcome/12345`. If the connection breaks and you do not know whether the mail went out, send the same request with the same key. Within 24 hours Resend recognises it and does not send a second mail [3]. The key may have up to 256 characters.

Without such a key you have to choose between "perhaps twice" and "perhaps never". With it, a loop of retries is harmless. Put it in before the next incident, it is one line.

## If your webhooks were down, not Resend {#webhooks}

Resend tries to deliver each event again: after 5 seconds, 5 minutes, 30 minutes, then 2, 5, 10 and once more 10 hours [4]. A server that was away for a night therefore gets its events later without your help. If it fails for much longer, Resend switches the endpoint **off** and sends a mail to the team. After a longer fault, look whether it is still on. Otherwise you wait for events that nobody sends any more.

## Bridging an outage {#meanwhile}

- Put mails into a table of your own first, and let a worker send them. When Resend is back, it continues where it stopped.
- Decide what must go out within minutes: login links, codes, receipts. Only for these does a second provider pay off. Its DNS records have to be in place beforehand, because they need time to spread.
- Do not switch a large newsletter to a new provider in a hurry. Mail services judge a sender by its history, and a sudden wave from an unknown address ends in spam.
- Sent mail in the queue of Gmail or Outlook is out of Resend's reach. If only one mailbox provider delays, wait.

## What Resend wrote down in 113 days {#history}

Its feed held 25 incidents on 25 December 2026, back to 3 September [5]. The middle duration was 50 minutes, 12 of 20 were over within the hour. A few entries carry end times before their start; we leave those out.

Read the titles and a pattern appears: a good part is not about sending at all, but about logs, statistics and the dashboard. When you see numbers that do not move, this may be the reason, and the mails went out normally.

The serious day was 16 December. Incoming mail was not processed for an hour and a half, the only recent entry rated "critical", and stayed slow for hours afterwards. If your support address runs through Resend's inbound feature, keep a normal mailbox as a second destination. On 12 November there was an entry of almost a full day whose cause lay at Microsoft 365: Resend worked, Microsoft's mailboxes did not take the mail.
