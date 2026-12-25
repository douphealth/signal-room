@read 2026-12-25
@1 Twitch Developers: Video Broadcast | https://dev.twitch.tv/docs/video-broadcast/
@2 Twitch Developers: API guide | https://dev.twitch.tv/docs/api/guide/
@3 Twitch Developers: Handling webhook events | https://dev.twitch.tv/docs/eventsub/handling-webhook-events/
@4 Twitch incident feed (JSON) | https://status.twitch.com/api/v2/incidents.json

For Twitch, "down" means one thing to the person who watches and something else to the person who broadcasts. The two halves run over different systems, and Twitch lists them separately: *Video (Watching)* and *Video (Broadcasting)*.

## You are watching and it stops {#watching}

1. Open a **second, big channel**. If that one runs, the fault lies with the first streamer, whose connection may have dropped.
2. Lower the quality by hand from "Auto" to 480p. If it runs then, your line is too slow at the moment. This is no outage, even if it feels like one.
3. Try the app on the phone, with mobile data. If it works there, look at the browser: an ad blocker or an extension often interferes with the player.
4. Video runs, chat stands still? Chat is a part of its own. Reload only the chat by opening it in a separate window.

## You are streaming and drop out {#broadcasting}

When your program (OBS or another) loses the connection, look at the numbers *there* first. Dropped frames because of the network mean: the way between you and Twitch is too narrow or unstable. Twitch has many entry points in the world, called ingest servers, and you choose one [1]. Three things help, in this order:

- **Change the ingest server.** The nearest one is not always the best on a given evening. A disturbance often hits only one location.
- **Lower the bitrate** by a third. A stable picture with fewer details beats a sharp one that stops.
- **Test without viewers.** Twitch accepts streams with the addition `?bandwidthtest=true` behind the stream key [1]. The data is sent for real, but nobody sees it. So you can try out a server in the middle of a problem.

If your program says "connected" and the channel stays dark, the fault is behind the entry point. That is the moment for the status page. Leave the stream running for a few minutes; when the disturbance ends, the picture often returns by itself.

## Money: do not press twice {#purchases}

Payments are named more often in Twitch's incident list than any other part. If a subscription or bits do not appear after paying, wait. Look at the receipt from the payment service, and after that at your purchase history on Twitch. A second attempt can charge you a second time, and getting it back takes longer than waiting.

For streamers this means: a sudden gap in new subscriptions on one evening may be a fault of the checkout and not of your show.

## Bots, overlays and alerts {#developers}

- **429** means the bucket of points for this minute is empty. `Ratelimit-Reset` tells you when it is full again [2].
- **Alerts have stopped for good?** Twitch withdraws a subscription to events if your server answers too slowly too often. Its state then reads `notification_failures_exceeded` [3], and it does not come back by itself. After any longer fault of your server, check which subscriptions still exist and create the missing ones again.
- Confirm an event at once, within a few seconds, and do the work afterwards [3].

This explains a common puzzle: Twitch was disturbed for half an hour, everything is green again, and your follower alert stays silent for days.

## Your plan for the evening {#meanwhile}

- Keep recording locally while you stream. If Twitch fails, you still have the show and can publish it later.
- Tell viewers in advance where you post when the stream breaks. A pinned message on another network is enough.
- A second platform as a spare is only useful if the account is set up, approved and tested. Some need a day before the first live stream is allowed.

## Five years, fifty entries {#history}

Twitch writes very little. The 50 newest incidents, read on 25 December 2026, go back to 2 July 2021 [4]: 20 of them about purchases, 13 about watching, 12 about the website, 10 about broadcasting, 8 about signing in, 7 about chat.

It also writes late. In 34 of the 50 the first note was not "Investigating" but already the cause or the end. There have been only two entries in the last 90 days. If Twitch stutters and the page is green, this proves nothing; ask in the chat of a big channel.

The middle duration was 58 minutes. The gravest recent case was on 27 August 2026: 6 hours and 22 minutes, rated "critical". On 16 September the checkout was disturbed for almost three hours.
