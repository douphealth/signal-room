@read 2026-12-25
@1 Twilio Docs: Error 20429 | https://www.twilio.com/docs/api/errors/20429
@2 Twilio Docs: Error 30008 | https://www.twilio.com/docs/api/errors/30008
@3 Twilio Docs: REST API best practices | https://www.twilio.com/docs/usage/rest-api-best-practices
@4 Twilio Docs: Verify rate limits and timeouts | https://www.twilio.com/docs/verify/api/rate-limits-and-timeouts
@5 Twilio Docs: SendGrid API responses | https://www.twilio.com/docs/sendgrid/api-reference/how-to-use-the-sendgrid-v3-api/responses
@6 Twilio Docs: SendGrid rate limits | https://www.twilio.com/docs/sendgrid/api-reference/how-to-use-the-sendgrid-v3-api/rate-limits
@7 Twilio incident feed (JSON) | https://status.twilio.com/api/v2/incidents.json

Twilio almost always has an open incident, and nearly always it concerns one phone company in one country. The question is therefore not "is Twilio down" but "does this entry name my country and my channel". Verify and the mail service SendGrid stand on the same status page, so all three share this page.

## Three layers, three kinds of trouble {#layers}

A text message passes through more hands than an API call:

1. **Your request to Twilio.** If this fails, you get an HTTP error at once and nothing was sent.
2. **Twilio's own platform.** A fault here affects many customers, and the status page lists it under "Twilio platform", messaging or voice.
3. **The phone companies.** Twilio hands the message over. What happens then is out of its hands, and you learn about it from a delivery receipt, if one comes.

Most entries belong to layer three. The word "receipt" in a title is worth reading twice: "Delivery Receipt Delays" means the **confirmation** is late. The message may have arrived long ago. If your program sends again because no confirmation came, your customers get the text twice.

## Error codes that settle it {#errors}

| Code | Meaning | Send again? |
|---|---|---|
| HTTP 429, error 20429 | Too many requests at the same time, or a limit of Verify | Yes, after a pause. Twilio did not process it, so nothing goes out twice [1] |
| 30008 | The phone company reported a failure without a reason. Phone switched off, roaming, or a blocked route | Test other numbers and networks first [2] |
| A webhook error in the debugger | Twilio could not reach **your** server | No. Repair your own address |

Two answer headers help. `Twilio-Concurrent-Requests` shows how many requests your account has open at the moment. `Twilio-Request-Id` is what support asks for [3].

A test that saves time: send the same request by hand with `curl`. If it works there and not in your program, Twilio says the fault is most likely in your code [3].

## Codes that never arrive {#verify-checks}

- A code is valid for ten minutes, and **stays the same** until then [4]. Pressing "send again" does not create a new one. If a customer types the older text, it still works.
- Asking for the state of a check is limited to 60 requests a minute, 180 an hour and 250 a day [4]. A page that asks every second reaches this within a minute and then sees only errors.
- Offer a second way before you need it: a voice call, e-mail or an authenticator app. When a mobile network in one country is disturbed, this is the only thing that lets people in.

## Mail through SendGrid {#sendgrid-checks}

SendGrid stands on the same page but has its own parts: sending in the US and in the EU, webhooks, marketing campaigns. The block above reads only these, so that a disturbed phone line in Africa does not paint your mail yellow.

- **202** means "accepted", not "delivered".
- **403** has two causes: the sender address does not belong to a verified sender, or you were blocked for a while after many bad requests [5].
- **429** is the rate limit of one endpoint. `X-RateLimit-Reset` says when it is over [6].
- **500** is a fault on their side.

If the mails were accepted but do not arrive, look at the activity list first. A block by one mailbox provider is not an outage and does not end by waiting.

## Sending through a bad day {#meanwhile}

- Store every message with its state before you call Twilio. Then you can send what is missing afterwards, and only that.
- Separate the urgent from the pleasant. Login codes may go out by a second route; the newsletter can wait until tomorrow.
- For one country in trouble, use another channel for that country only. Switching everything over creates more risk than it removes.

## 25 days hold 50 incidents {#history}

On 25 December 2026 the fifty newest entries reached back only to 30 November [7]. That looks frightening and is not: 46 were "minor", not one was "major" or "critical". In the regional lists, text messages in Africa and the Middle East, in Asia and in Latin America were named seven times each, Europe five times for texts and five for voice.

But they last. The middle duration was 6 hours and 5 minutes, only 5 of 46 were over within the hour. Repairs depend on companies that Twilio does not own. Delayed calls to Egypt needed more than 15 days.

For planning this means: do not wait for the all-clear. If a route is disturbed at nine in the morning, count on the whole working day.
