@read 2026-12-25
@1 Discord Docs: Opcodes and status codes | https://docs.discord.com/developers/topics/opcodes-and-status-codes
@2 Discord Docs: Rate limits | https://docs.discord.com/developers/topics/rate-limits
@3 Discord Docs: Gateway | https://docs.discord.com/developers/events/gateway
@4 Discord incident feed (JSON) | https://discordstatus.com/api/v2/incidents.json

Discord can be half broken in a way that confuses everybody: chat works, but nobody hears anything in voice. Or all your servers are there except one. The reason is that text, voice and the connection to your servers are separate systems. This page shows which symptom belongs to which system.

## Symptom and system {#symptoms}

| What you see | System behind it | Good first test |
|---|---|---|
| The app stays on "connecting" | Gateway | Open Discord in the browser |
| Messages are red or do not send | API | Try another channel, then another server |
| Voice never finishes connecting | Voice, in one region | Change the region of the voice channel |
| Pictures and videos stay grey | Media Proxy | Open the picture in the browser |
| One server is greyed out, others work | Part of the gateway | Wait; leaving and joining again does not help |
| Nitro or a purchase fails | Payments, sometimes Google or Apple | Look at the receipt before you buy again |

Discord lists 17 voice regions one by one, from Atlanta to Warsaw. That gives you the best trick of this page: anyone allowed to manage a voice channel can set its region by hand in the channel settings. If one region is disturbed, move the channel to the neighbour and the evening is saved.

## Is it only you? {#only-you}

1. Same account on the phone, without Wi-Fi. If it works there, the network at home or the computer is the cause.
2. Same computer, in the browser instead of the app. If the browser works, restart the app fully, also from the tray.
3. Voice only: a VPN and many company networks let web pages through and block the kind of traffic voice needs. Chat then works perfectly and voice never connects.

If friends in other cities see the same at the same time, stop testing. Discord reacts quickly, see the numbers below.

## For people who run a bot {#bots}

When a bot goes offline, the close code of the gateway says whether you may reconnect [1]:

- **Do not reconnect** on 4004 (wrong token), 4010 to 4012 (wrong shard or version), 4013 and 4014 (intents that are wrong or not allowed). The bot would only fail in a loop.
- **Reconnect** on 4000, 4007, 4008 and 4009. The last one is an expired session and quite normal.
- **Voice 4015** is an open confession: Discord's documentation explains that the voice server crashed and adds "Our bad!". Try to resume.

On the HTTP side, **502** means that no gateway was free; wait a moment. The JSON code **130000** says the resource is overloaded. And **40333** is not an outage: Cloudflare blocks the request, often because your program sends no proper user agent.

Two limits cause "outages" that belong to you alone. A bot may send 50 requests a second overall. And an address that produces 10,000 invalid requests within ten minutes, answers 401, 403 or 429, is locked out for a while [2]. One bug in a loop is enough, and it hits every bot behind the same address.

After a real outage, thousands of bots return at once. Starting a session is limited too, so let yours wait a random number of seconds, and prefer *resume* to a fresh start [3].

## Where to meet when it is down {#meanwhile}

Agree on one other place in advance and write it into the server rules: a group chat, a mailing list, a page. During an outage you cannot tell people where you went, because the only way to reach them is broken. For an event with a fixed time, put the backup link into the announcement itself.

## 300 days of incidents {#history}

Between 28 February and 17 November 2026 Discord published 50 incidents, and none from then until we read the feed on 25 December [4]. Thirty-one were "major" and three "critical". That is an unusually high share, but they are short: 58 minutes in the middle, 25 of 50 over within an hour. Only two took longer than four hours.

Where a part was named, it was the API in 15 cases and the gateway in six. More than half name none, so we read the titles. Voice stands out in autumn: problems with starting calls on 2, 11, 16 and 17 September and on 30 and 31 October. The last of these was the longest real outage in the list, with 6 hours and 17 minutes.

The conclusion for communities: text is the more reliable half. If something important is decided by voice, write the result down in a channel.
