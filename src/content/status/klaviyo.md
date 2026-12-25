@read 2026-12-25
@1 Klaviyo Developers: Rate limits, status codes, and errors | https://developers.klaviyo.com/en/docs/rate_limits_and_error_handling
@2 Klaviyo Developers: Working with system webhooks | https://developers.klaviyo.com/en/docs/working_with_system_webhooks
@3 Klaviyo Help: Understanding email deliverability | https://help.klaviyo.com/hc/en-us/articles/115005247008
@4 Klaviyo incident feed (JSON) | https://status.klaviyo.com/api/v2/incidents.json

With Klaviyo the question is seldom "is it up?" and nearly always "did the mail go out?" The two are different. The app can be slow while every campaign is sent on time, and the app can look perfect while thousands of messages wait in a queue. Klaviyo's status page therefore lists about 40 parts, and the ones for sending are separate from the one for the app.

## Follow one message through the machine {#path}

A shop mail passes four stations. When something is missing, find the last one that worked.

1. **The event.** Somebody places an order or leaves a basket. Does it stand in the profile of that person, with the right time? If not, the shop connection or the intake of events is late.
2. **The segment.** Is the person in the segment the flow asks for? Segments are named in 11 of the last 50 incidents. When they lag, the right people get the message later, or not in this round.
3. **The flow or campaign.** Does Klaviyo show the message as sent or as waiting? A condition of the flow that a person does not fulfil is no fault, even if it looks like one.
4. **The mailbox.** Klaviyo says "delivered" and the customer sees nothing: look into the spam folder. *Delivered* only means that the other server has accepted it [3].

A status page can explain stations one to three. The fourth is a matter of your sender's reputation, and an hour of outage does not change it.

## Low opens on a Tuesday are not always low opens {#analytics}

Reports suffer more often than most people think. In 11 incidents the analysis part was named: messages went out, people opened them, and the report did not know it yet. On 27 November 2026, a day after Thanksgiving, opens and clicks were late for eight and a half hours.

The practical rule: before you change a subject line, stop a test or blame the design, look at whether analytics is marked as disturbed. Numbers that are late do not come back wrong; they come back later. The same goes for a shop owner who looks at attributed sales on the evening of a big day.

## If your developer asks {#api}

Klaviyo counts calls twice at the same time, in a window of one second and in one of one minute, and per account [1]. Most endpoints belong to a size: M allows 10 a second and 150 a minute, L 75 and 700, XL 350 and 3,500.

- **429** means that one of the two windows is full. The answer then carries `Retry-After`, a number of seconds, while the usual headers about the remaining calls are missing. A program that only looks for those headers will be blind just when it needs them.
- **All private keys share one budget.** A new key for a second tool does not help. Apps that were connected through OAuth have a budget each.
- **400 to 404** are yours: a typing mistake in a parameter already counts as invalid.
- **5xx** stands for a fault or a pause at Klaviyo [1]. Repeat with growing gaps.

Events may be sent later: the time stamp may lie in the past. If you were cut off, keep the events with their *original* time and hand them over afterwards. Otherwise a basket from the morning looks as if it had been left in the evening, and the reminder comes at night.

Webhooks from Klaviyo want an answer within five seconds. Failed ones are repeated with growing pauses of up to one hour. If the address stays in error for more than 48 hours, the webhook is switched off and has to be switched on again by hand [2]. After a weekend with a broken server, check that first.

## A campaign is planned and sending is disturbed {#meanwhile}

- **It has not started:** move it by some hours. That costs less than a message that arrives in pieces.
- **It is running and stands still:** leave it. If you copy it and send the copy, the first half of your list gets everything twice.
- **It was cut off:** wait for the final note. On 23 November 2026 Klaviyo wrote that messages which had failed were sent again by itself. Someone who had repeated the campaign by hand sent it twice.
- **It carries a deadline,** for example "only until midnight": extend the offer in the shop first, and correct the text second.
- **Order confirmations and passwords:** find out now whether these come from Klaviyo or from your shop system. With [Shopify](/status/shopify) the shop usually has its own notices, and then customers are not left without a receipt.

Do not import a list again "to repair it". That triggers flows which wait for new subscribers, and a welcome message to somebody who has bought for years looks odd.

## Klaviyo outages: fifteen months of incidents {#history}

The 50 newest entries begin on 19 September 2025 [4]. The middle duration was 2 hours and 10 minutes, and only 10 of 49 finished within the hour. So plan for an afternoon and not for a coffee break. Sending e-mail appears in 18 entries, text messages in 13, push messages in 12.

The heaviest day was 5 May 2026. Website, interfaces and sending were down together; access came back after about three hours, and the message queue was worked off in the evening. The entry stayed open for two days because of repairs behind the scenes. That is a habit of this provider: it closes an entry only when the last clean-up is finished, so a long duration is not the same as a long outage.

In 19 of the 50 the first note was not "investigating" but already the cause or the end. If you notice a delay, you may well be earlier than the page. Give it half an hour before you conclude that the fault is in your shop.
