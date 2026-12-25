@read 2026-12-25
@1 OpenAI: Error codes | https://developers.openai.com/api/docs/guides/error-codes
@2 OpenAI: Rate limits | https://developers.openai.com/api/docs/guides/rate-limits
@3 OpenAI status page | https://status.openai.com/
@4 OpenAI incident feed (JSON) | https://status.openai.com/api/v2/incidents.json

Most failed calls to OpenAI's API are not outages. The number and, above all, the `code` field in the error body tell you which of the two you have. This page sorts them, so that you only wait when waiting helps.

## Read the code, not just the 429 {#errors}

A 429 from OpenAI can mean "slow down", "your money is used up" or "your own limit is reached". Only the first one goes away by itself. OpenAI says plainly that repeating a request will not bring access back when the cause is billing, spending or quota [1].

| What you get | What it means | Whose side | Do this |
|---|---|---|---|
| 400 | The request itself is wrong | Yours | Read the message; the same request will fail again |
| 401 | Key wrong, expired or revoked, or your address is not on the project's list | Yours | Check key and organisation |
| 403 | Country not supported, or a policy block | Yours | Read `error.code`; do not retry a policy stop |
| 404 `model_not_found` | The model does not exist or your project may not use it | Yours | Check the model name and access |
| 429 `rate_limit_exceeded` or `slow_down` | Too many requests or tokens, or too steep a rise | Yours | Wait as long as `Retry-After` says, then go slower |
| 429 `credit_balance_exhausted` | The prepaid balance is empty | Yours | Pay; retrying does nothing |
| 429 `organization_spend_limit_exceeded` | A spending limit is reached | Yours | Ask the owner of the organisation |
| 500 | A fault on OpenAI's servers | OpenAI | Retry after a few seconds, then look at the status page |
| 503 `server_is_overloaded` | The model has no free capacity | OpenAI | Back off, or use another model |

One header deserves a line in your code: if the answer carries `x-should-retry: false`, stop [1].

## The two errors that prove nothing {#connection}

`APIConnectionError` and `APITimeoutError` come from the client library, not from OpenAI. The first can happen before your request ever reaches a server: a proxy, a firewall or a certificate your runtime does not trust is enough. The second only says that the library stopped waiting. The server may still finish the work, and both can appear after a 200 while a stream is being read [1].

So check for a result before you send the same job again, otherwise you pay twice. And count the retries you already have: OpenAI's libraries repeat a failed call on their own before your code sees anything [2].

## Three checks that take a minute {#checks}

1. Send one tiny request with the same key to a different model. If it works, the key and the network are fine and the trouble belongs to one model.
2. Send the same request from another network, for example a phone hotspot. If that works, look at your proxy.
3. Open [Limits in your account settings](https://platform.openai.com/settings/organization/limits). Limits differ per model and per tier, and a new project often sits in a lower tier than the old one.

The monthly ceiling also depends on the tier: 100 dollars on Free, 500 on Build, 5,000 on Launch and 200,000 on Grow [2]. A job that has run well for weeks and stops at the end of the month has more often met this ceiling than an outage.

## Keep working while it is down {#meanwhile}

- Put everything that can wait into a batch job instead of single calls, so that a bad hour delays the work and does not lose it [2].
- Name a second model in your settings and switch by hand or after a fixed number of 503 answers. Capacity is reported per model, so the neighbour may be fine.
- Raise traffic slowly after the fault is over. At high volume OpenAI asks for steps of at most 50 percent every 15 minutes; a sudden jump earns a `slow_down` of your own making [2].
- Keep the request ID, endpoint, model, time with time zone and the error code. Support asks for exactly these [1].

## What OpenAI's feed tells, and what it hides {#history}

OpenAI lists 36 parts on its status page [3], from Chat Completions and Responses to Realtime, Batch and Files. That is precise. The incident list is not: none of the 25 entries we read on 25 December 2026 names the part it affected in a form a program can read [4]. That is why the numbers further down cover all of OpenAI, ChatGPT included, and why we do not claim an API-only figure.

Those 25 entries go back just 25 days, to 1 December. Two carried the impact "major": errors in the Agents API that lasted 20 hours and 34 minutes from 4 December, and errors across several APIs on 20 December that were over after 2 hours and 43 minutes. Eighteen were "minor". Half of all finished incidents took longer than 1 hour and 40 minutes; one in three was over within the hour, and one in three needed more than four.

What follows from this: one incident a day is normal noise at this size, and most of it will not touch you. Do not page anyone because OpenAI opened an incident. Page when your own error rate rises and the code is a 5xx.
