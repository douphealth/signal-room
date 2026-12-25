@read 2026-12-25
@1 GitHub Online Services SLA | https://github.com/customer-terms/github-online-services-sla
@2 Atlassian: Service Level Agreement | https://www.atlassian.com/legal/sla
@3 Resend Docs: Webhook retries and replays | https://resend.com/docs/webhooks/retries-and-replays
@4 GitHub Docs: Handling failed webhook deliveries | https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries
@5 OpenAI: Rate limits | https://developers.openai.com/api/docs/guides/rate-limits
@6 Vercel Docs: Instant Rollback | https://vercel.com/docs/instant-rollback
@7 Cloudflare Docs: Always Online | https://developers.cloudflare.com/cache/how-to/always-online/

A fallback is a second way that you have already walked once. Everything else is a plan on paper. This guide helps you choose the one or two places where the effort pays, because a second way for everything costs more than the outages do.

## What the provider owes you: little {#sla}

Many people think that the contract protects them. Two examples from the documents:

- GitHub promises 99.9 percent per quarter in its agreement for Enterprise customers. If it is less, there is a credit of up to 25 percent of the fee, on request, within 30 days [1].
- Atlassian promises 99.9 percent a month on Premium and 99.95 percent on Enterprise. The cheaper plans are not in the table [2].

99.9 percent sounds like "always". In a month of 30 days it allows about 43 minutes of outage. And the credit concerns the *fee*, not your lost orders. The contract is no fallback.

## Find the one that matters {#choose}

Make a list of the services you use and answer two questions for each: what stops when it is gone, and after how long does it hurt?

| Example | It hurts after | What usually suffices |
|---|---|---|
| Payment, sign-in, phone number | Minutes | A real second way, tested |
| Sending mails with codes | Minutes | Queue plus second provider |
| Website | An hour | A static copy |
| Building and deploying | Hours | A script that runs on your own computer |
| Design, notes, tickets | Half a day | A file on the disk |
| Statistics, newsletters | Days | Nothing. Wait |

Only the first two lines deserve a second provider. In our count, [three in four published incidents](/guides/how-long-outages-last) are over within four hours. Whatever can wait four hours, let it wait.

## Four kinds, from cheap to expensive {#kinds}

1. **Do less.** Switch off the function that fails and say so. A shop without product recommendations is a shop; one with an error page is not. This is one switch in your settings, and nearly always the best value.
2. **Show the last known state.** Keep the last good answer and show it with its time. Cloudflare can do something like this for whole pages, but only for popular ones, and without forms or sign-ins [7].
3. **Collect now, send later.** Write the job into a list of your own first. A small program sends it. If the provider is away, the list grows and nothing is lost. For mails, messages and webhooks this is worth more than a second provider.
4. **Switch to a second provider.** The most expensive way: two contracts, two sets of data, two kinds of error messages. Take it only where minutes count.

## The queue does most of the work {#queue}

Providers behave very differently when *your* side is away for a moment. Resend repeats the delivery of an event for more than a day, with growing pauses [3]. GitHub does not repeat it at all by itself [4]. You find out which kind you have on the day it happens, or in the documentation, today.

If you build a queue, it needs three things:

- **A number for each job**, so that nothing is done twice.
- **An age limit.** A login code from three hours ago should not be sent any more. A receipt should.
- **A slow restart.** After an outage, do not send everything at once. OpenAI, for instance, treats a steep rise as a reason to slow you down, even if you are within your limits [5]. Otherwise you follow their outage with one of your own.

## Switching: by hand or by itself? {#switch}

An automatic switch sounds better than it is. It also reacts to false alarms, and it switches in the night, when nobody is watching. A useful middle way:

- The program **notices** by itself: five failures in a row of the kind 5xx or timeout, not 4xx. A wrong key is no reason to change the provider.
- A person **decides**, with one click or one command that everyone on duty knows.
- The way **back** is written down as well. It is forgotten more often than the way there. Vercel is an instructive example: after a rollback, new versions no longer go live on their own until you undo it [6].

## What people forget {#forget}

- **Both ways end at the same place.** Two mail providers do not help if your DNS is with one company and that is down. Draw a line from the customer to the result and look for the point where both ways meet.
- **The spare has never been used.** An account without a checked domain, a key that expired, a limit for beginners. Send one real thing a week through the second way.
- **The instructions lie in the system that is down.** Print them, or put them on a phone.
- **Data protection.** The second provider processes the same personal data as the first. It belongs in your documents before you use it.

## A test for Thursday morning {#test}

1. Choose the most important service on your list.
2. Block it for 15 minutes, for example with a wrong address in the test environment.
3. Watch what the customer sees, not what the log says.
4. Write down what surprised you. Repair one thing.
5. Put a date for the next test in the calendar.

Doing this once, on a quiet day, shows you what is missing. And if you would like to know first when a service on your list has trouble, you can watch it on the [stack monitor](/monitor).
