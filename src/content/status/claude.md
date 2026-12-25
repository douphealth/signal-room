@read 2026-12-25
@1 Claude Docs: API errors | https://platform.claude.com/docs/en/api/errors
@2 Claude Docs: Rate limits | https://platform.claude.com/docs/en/api/rate-limits
@3 Claude Code Docs: Error reference | https://code.claude.com/docs/en/errors
@4 Claude Code Docs: Troubleshooting | https://code.claude.com/docs/en/troubleshooting
@5 Claude status page | https://status.claude.com/
@6 Claude incident feed (JSON) | https://status.claude.com/api/v2/incidents.json

Claude is three things for most people: the app on claude.ai, the API behind other products, and Claude Code in the terminal. They share models, so they often stumble together, but not always. The blocks below read each one separately.

## 429, 500 or 529: the difference that matters {#errors}

Three numbers get mixed up all the time. A 429 is about you, a 529 is about everybody, a 500 is a fault inside Anthropic.

| Code and type | Meaning | What to do |
|---|---|---|
| 400 `invalid_request_error` | The request is malformed. Also: you reached a spending limit **you** set | Read the message, it names the limit and the date when access returns |
| 401 `authentication_error` | The key is wrong, revoked or expired | New key; no point in retrying |
| 402 `billing_error` | Payment details | Fix them in the Console |
| 413 `request_too_large` | Over 128 MB for messages, 256 MB for a batch, 500 MB for files | Send less. This answer comes from Cloudflare, before Anthropic sees the request |
| 429 `rate_limit_error` | Requests or tokens per minute, or a rise that is too steep | Wait as many seconds as `retry-after` says |
| 500 `api_error` | Unexpected fault on Anthropic's side | Retry with growing pauses |
| 504 `timeout_error` | The work took too long | Stream the answer or use a batch |
| 529 `overloaded_error` | Too much traffic from all users together | Wait, or take another model |

There is a trap in the 429. When an organisation reaches the monthly cap of its tier, the API also answers 429, but without a `retry-after` header, and it goes on until the cap is lifted [1]. Those caps are 500 dollars on Start, 1,000 on Build and 200,000 on Scale [2]. A program that politely retries will go on doing so for days. The body helps: `error_code` then reads `enforced_spend_limit_reached`, and moving to a higher tier opens the door again [2].

A stream can also break after it started with a 200. Check the end of the stream, not only the first status.

## Claude Code: is it me or the server? {#claude-code-checks}

Claude Code repeats failed calls up to ten times before it shows an error [3]. So when you see one, a short hiccup is already ruled out.

- **"529 Overloaded"**: capacity, not your plan. The documentation says so in as many words: it is not your usage limit and does not count against your quota. Capacity is tracked per model, so `/model` and a different model often gets you going at once [3].
- **"500 Internal server error"**: server side as well. Wait a minute and type "try again"; your message is still in the conversation.
- **"You've hit your session limit"** or **weekly limit**: this is your plan. The status page will not help.
- **"Request blocked before it reached Anthropic's API"**: a proxy or your region. Look at your network first.
- Anything odd after an update: run `claude doctor` in the shell [4].

## Before you blame the service {#checks}

1. Send a small request to a second model. An error for one model only is typical for Claude: 22 of the 50 titles in the incident list name one, two or three models and leave the others out.
2. In the API, look for the `request-id` header. If it is there, you reached Anthropic. If not, something on the way answered for them.
3. On claude.ai, open an existing chat **and** a new one. If only one of them fails, it is that conversation, not the site.

## Getting through a bad hour {#meanwhile}

- The official libraries retry twice on their own, with pauses between half a second and eight seconds [1]. Raise the number of attempts for background jobs, not for a user who is waiting.
- Send long jobs as a batch. They do not hang on one open connection.
- In the terminal, commit before you start a long run. An interrupted agent leaves half-finished files, and `git diff` then shows you exactly how far it got.
- Do not start ten new sessions to "test" it. When the service is overloaded, that is part of the problem.

## What 114 days of incidents show {#history}

We read the 50 entries in Anthropic's feed on 25 December 2026; they go back to 2 September [6]. Unlike OpenAI, Anthropic names the affected parts, so we can count: claude.ai appears in 41 of the 50, Claude Cowork in 34, Claude Code in 30, the API in 29. Most faults therefore hit several products at once. If claude.ai is in trouble, the API is worth a look before you deploy.

Anthropic also uses strong words early: 32 incidents were "major" and two "critical". Yet half of all incidents were over within 1 hour and 4 minutes, and 25 of 50 took less than an hour. The seven that ran longer than a day were narrow: an Office add-in missing for some users, errors on the Console page, Claude Cowork on Windows, a sign-in problem on iOS. "Major" on this page [5] means "clearly broken for those it hits", not "gone for the day".
