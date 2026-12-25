@read 2026-12-25
@1 Zoom Developer Docs: API errors | https://developers.zoom.us/docs/api/errors/
@2 Zoom Developer Docs: API rate limits | https://developers.zoom.us/docs/api/rate-limits/
@3 Zoom Developer Docs: Meeting SDK error codes | https://developers.zoom.us/docs/meeting-sdk/web/error-codes/
@4 Zoom service status | https://www.zoomstatus.com/
@5 Zoom incident feed (JSON) | https://www.zoomstatus.com/api/v2/incidents.json

You have a meeting in five minutes and Zoom does not open. Do not start with the status page. Start with the second way in, and find out afterwards what was wrong.

## Five minutes to the meeting {#now}

1. **Join in the browser.** Open the invitation link and look for the small link that joins without the app. It is not always switched on, but it often works when the app hangs.
2. **Take the phone**, with mobile data instead of Wi-Fi. This rules out the network of the building and your computer in one step.
3. **Dial in**, if the invitation contains a phone number. Sound only, but you are there.
4. **You are the host?** Send a different link now, not in ten minutes. A meeting that starts on another service beats twenty people who wait politely.

## Which half is broken? {#which}

Zoom's status page has 309 parts [4]. For normal users, five questions replace them:

- *Nobody* can start or join: "Zoom Meetings".
- The meeting runs, but the page for scheduling does not load: "Web Portal". Meetings that already exist can still be started from the app.
- Only the AI summary is missing: "Zoom AI". The meeting itself is not affected.
- The desk phone is dead: "Zoom Phone", listed separately for each part of the world.
- Recordings are not there: look under recording before you worry. Processing can be late without anything being lost.

If a meeting works for others and not for you, it is your side. The usual suspects are the microphone permission of the browser, an old version of the app, or a VPN.

## When it goes wrong in the middle {#during}

Sound matters more than pictures. If words are chopped up, switch off your own camera first, then ask the others to do the same, and stop sharing the screen. If that helps, the line was too narrow, and no status page would have told you.

If everyone is thrown out at the same second, nobody's flat has a fault. Agree at the start of important calls on one sentence for this case: "If we lose each other, we wait three minutes and then use the second link." Without that sentence, ten people write ten messages.

## For teams that build on Zoom {#developers}

Zoom writes in its documentation that a 5xx error is a fault on the server side "unrelated to your request" [1]. That is unusually clear. Repeat with growing pauses, then look at the status page. The 4xx codes are yours, and two of them are often misread:

| What you get | What it is |
|---|---|
| 429 | Your account's limit. On Pro, 30 "light", 20 "medium" or 10 "heavy" requests a second [2] |
| 429 when creating meetings | A daily limit per host: 100 on free accounts, 300 on paid ones [2] |
| 4700 | The access token is wrong, expired or lacks a right [1] |
| SDK 3705 | The signature has expired. Check the clock of your server [3] |
| SDK 4009 | An internal error at Zoom [3] |

The daily limit per host catches test scripts in particular. They create and delete the same meeting all day under one user, and in the evening nobody can schedule anything for that user.

## Phone and contact centre {#phone-checks}

If your company telephones through Zoom, keep three things outside of it: a list of the most important mobile numbers, a forwarding rule at the provider of your main number, and a short text for the website. A phone system cannot announce its own failure.

Watch the word "subset" in the notes. It appears in many Zoom entries and means that some customers are hit and others are not. A colleague at another company with working phones proves nothing.

## Fifty notes in 67 days {#history}

Zoom publishes small things as well, and that is why the list is long. On 25 December 2026 the 50 newest entries went back to 19 October [5]. Thirty-seven were rated "minor" and 13 had no impact rating. There was no "major" and no "critical" among them.

Ordinary video meetings hardly appear. Phone calls in single countries, the contact centre, AI functions and links to other programs fill the list: outgoing calls in Argentina, calls in China, Google Drive sharing, WhatsApp. The middle duration was 1 hour and 24 minutes, 19 of 50 were over within the hour, three lasted more than a day. The longest, just over three days, concerned incoming calls for part of the contact centre customers.

In 21 of the 50 cases the first note already gave the cause or the end. Zoom often writes once it knows something. So if your meeting fails and the page is green, give it a quarter of an hour, and take the browser link meanwhile.
