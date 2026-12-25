@read 2026-12-25
@1 RFC 9110: HTTP Semantics | https://www.rfc-editor.org/rfc/rfc9110.txt
@2 RFC 6585: Additional HTTP Status Codes | https://www.rfc-editor.org/rfc/rfc6585.txt
@3 Cloudflare Docs: 5xx errors | https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/
@4 GitHub Docs: Troubleshooting the REST API | https://docs.github.com/en/rest/using-the-rest-api/troubleshooting-the-rest-api
@5 OpenAI: Error codes | https://developers.openai.com/api/docs/guides/error-codes
@6 Shopify Dev: GraphQL Admin API | https://shopify.dev/docs/api/admin-graphql/latest
@7 Notion Developers: Status codes | https://developers.notion.com/reference/status-codes
@8 Resend Docs: Idempotency keys | https://resend.com/docs/dashboard/emails/idempotency-keys

The standard for the web divides errors neatly: codes that start with 4 mean that the one who asked "seems to have erred", codes that start with 5 mean that the server knows it has failed [1]. That is a good first cut, but it has exceptions, and this guide is about those, with examples from providers' own documents.

## Start with one question: was there an answer? {#answer}

**No number at all** (a timeout, "connection refused", "could not resolve host") means that you did not reach the service, or it did not reply in time. This can be anything from your router to a burning data centre. The number is missing, so ask the network: does the address resolve, does another site open, does it work from a phone?

**A number** means that somebody answered. The next question is *who*.

## Who is speaking? {#who}

Between you and the service there is usually a second company that forwards the traffic, and it answers in the name of the service. Two signs give it away:

- The answer is a web page although you expected data. A program then complains about an unexpected `<`.
- The header `server`, or a request ID, belongs to somebody other than the provider.

Two codes exist only for this situation. **502** says: I am a go-between and got something unusable from behind. **504** says: I am a go-between and got nothing in time [1]. Neither tells you that the go-between is broken. On sites behind Cloudflare, the numbers 520 to 526 all describe trouble between Cloudflare and the website's own server [3].

## The table {#table}

| Code | Usually whose | Retry? | The exception to remember |
|---|---|---|---|
| 400, 422 | Yours | No | None. The same request fails again |
| 401 | Yours: key or sign-in | No | Your key was valid until a moment ago and nobody changed it |
| 403 | Yours: rights, country, plan | No | GitHub also uses 403 for "too many requests" [4] |
| 404 | Yours: wrong address | No | GitHub answers 404 for things you may not see, so as not to reveal that they exist [4] |
| 408 | The line | Yes | |
| 409 | Two changes at once | After reading again | |
| 413 | Yours: too large | No | May come from the go-between, which can have a limit of its own |
| 429 | Yours: too fast | Yes, after a pause | Not if money or quota is used up |
| 500 | The provider | Yes, a few times | Can be set off by one odd request of yours, every time |
| 502, 504 | Behind the one who answers | Yes | The work may have been done all the same |
| 503 | The provider, for now | Yes, after a pause | Some services send it when **your** function does not start |

## The 429 that never ends {#429}

A 429 says "too many requests in a given amount of time", and may come with `Retry-After`, the seconds to wait [2]. Two kinds hide behind the number:

- **Speed.** It goes away by itself. Waiting is the right answer.
- **Budget.** The month's money, credit or quota is used up. It does not go away, and OpenAI for example says clearly that repeating does not help [5].

Your program has to read the name of the error in the text, not just the number. If it does not, it will knock politely on a closed door for three weeks.

## The 200 that is an error {#200}

Not every failure has an error code. With interfaces of the GraphQL kind the answer can be 200, and the error stands in the body. Shopify's documentation says so expressly and names `THROTTLED` as an example [6]. Streams are similar: the answer begins with 200 and breaks off in the middle.

A good test for your own code: count the *results*, not the green numbers.

## When is a second attempt safe? {#retry}

The standard has a word for requests that may be repeated without harm: *idempotent*. Reading, replacing and deleting belong to it; creating something with POST does not [1]. That is precisely where it hurts: orders, payments, messages.

Take a 503 from Notion. Its documentation warns that a write may have been saved although you got that code [7]. Whoever repeats blindly has the entry twice. Three ways out, the best one first:

1. **A key per action.** Some providers let you send a key of your own with each request and recognise the repetition. Resend keeps such keys for 24 hours [8].
2. **Look first.** Search for the record before you create it again.
3. **Leave it to a person.** For anything with money, a list "please check these five" beats an automatic second attempt.

## How to wait {#wait}

- `Retry-After` is there? Use it, exactly.
- No header: 1 second, 2, 4, 8, and add a random part each time. Without it, all your machines come back in the same second and cause the next overload.
- Stop after four or five attempts and tell somebody. An endless loop turns a small fault of the provider into a large bill of yours.

## The two-minute order {#order}

1. Is there a number? If not, look at the network.
2. Who is speaking, the service or a go-between?
3. 4xx: read the text of the message. In most cases the solution is in it.
4. 5xx: send one tiny, different request. If it works, your first request is the problem and not the service.
5. Both fail: look at the [status of the service](/#all-services). Note time, code and request ID.
