@read 2026-12-25
@1 Notion Help: Working offline in Notion | https://www.notion.com/help/guides/working-offline-in-notion-everything-you-need-to-know
@2 Notion Help: Reset the Notion app | https://www.notion.com/help/reset-notion
@3 Notion Developers: Status codes | https://developers.notion.com/reference/status-codes
@4 Notion Developers: Request limits | https://developers.notion.com/reference/request-limits
@5 Notion incident feed (JSON) | https://www.notion-status.com/api/v2/incidents.json

If Notion does not load, your notes are not gone. They lie on Notion's servers, and part of them perhaps on your device as well. This page explains how to get at them, how to tell a stuck app from an outage, and what is better left alone.

## First: do not reset anything {#careful}

The advice "reset the app" is everywhere, and it can help when pages look wrong. But it signs you out of every account [2]. If Notion's login is disturbed at that moment, you lock yourself out of the last copy you had. So the order matters:

1. Look at the status above and at the parts "View and edit content" and "Login and user accounts".
2. Open Notion in a private browser window. If it works there, the app on your device is the problem, and now a reset makes sense.
3. If neither works, do not touch the app. Pages which are already open can still be read and copied.

## What works without a connection {#offline}

Since Notion added an offline mode, this is more than most people think, but only for pages prepared in advance [1]:

- Any page can be marked "Available offline" in its menu at the top right. You have to do that on each device separately.
- On the Business and Enterprise plans, recent and favourite pages are downloaded by themselves. On Free and Plus they are not.
- For a database, only the first 50 rows come along automatically. More rows must be picked one by one.
- Changes made offline stay on the device and are sent when the connection returns.

Do this today for five pages: contacts, the current project, the emergency plan, the meeting for tomorrow, your passwords' location (not the passwords). It takes two minutes.

## When an integration fails {#api-codes}

Notion explains its error codes better than most [3], and one of them contains a trap:

| Code | Meaning | Care needed |
|---|---|---|
| 409 `conflict_error` | Two changes at the same moment | Read again, then write |
| 429 `rate_limited` | You are too fast | Wait as long as `Retry-After` says |
| 502, 504 | Notion did not get the answer in time | Try again later |
| 503 `service_unavailable` | Not available, **or** your request took more than 60 seconds | The change may have been saved all the same. Check before you write again |
| 529 `service_overload` | Overloaded for the moment | `Retry-After` counts here too |

The 503 is the trap. A script that simply repeats after a 503 creates the same entry twice.

The normal allowance is 180 requests a minute per connection, and 600 on Business and Enterprise. A second limit counts for the whole workspace [4]. That explains why your quiet integration is suddenly slowed down: a different one uses up the common budget. The connection's Health tab shows which limits it met in the last 24 hours.

## Working on without Notion {#meanwhile}

- Write in a plain text file and paste it later. Notion understands Markdown, so headings and lists survive.
- If your team decides things in Notion comments, agree on a place for "Notion is away" now. Otherwise three people create three versions.
- Export the whole workspace every few months. The export is not beautiful, but you can read it without Notion.
- Public Notion pages belong to the part "Notion Sites". If you run your help page or menu on it, keep a copy in a second place.

## What the last 87 days were like {#history}

The feed listed 25 incidents on 25 December 2026, back to 29 September [5]. Notion does not name the affected part in a readable form, so this is from the titles.

Once it was serious: on 23 October nobody could get into Notion for 3 hours and 6 minutes. That is the only "critical" entry. The other 24 concern pieces: search, images, sign-in with Apple, imports, links to Outlook and Confluence, tools for AI assistants.

Such pieces stay broken for a long time. The middle duration is 3 hours and 23 minutes, five lasted more than a day. Two of those were security work, not faults: Notion also uses the page to tell customers what it did about a newly found hole in common software. We count them because the feed does, but they did not stop anyone from working.

In short: a full outage is rare and over by lunchtime. A missing function is more common, and there a detour is quicker than waiting.
