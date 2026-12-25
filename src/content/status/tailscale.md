@read 2026-12-25
@1 Tailscale Docs: If the coordination server is down | https://tailscale.com/docs/reference/coordination-server-down
@2 Tailscale Docs: DERP servers | https://tailscale.com/docs/reference/derp-servers
@3 Tailscale Docs: Key expiry | https://tailscale.com/docs/features/access-control/key-expiry
@4 Tailscale status page | https://status.tailscale.com/
@5 Tailscale incident feed (JSON) | https://status.tailscale.com/api/v2/incidents.json

If Tailscale has an outage, your network mostly goes on working. That sounds like advertising, but it follows from the way it is built, and Tailscale has a page of its own about exactly this question [1]. So if two of your machines cannot find each other, the cause is more often a sleeping laptop, an expired key or a firewall.

## What the central server does, and what it does not {#coordination}

Tailscale has one central place, the *coordination server*. It hands out the keys and the rules. Your data does not pass through it.

| Goes on while it is down | Stops while it is down |
|---|---|
| Existing connections between your devices | Adding a new device or person |
| Access rules, because each device keeps a copy | Changing rules |
| The keys that lie on the devices | Renewing keys, withdrawing keys |

The right column shows the slow danger. Keys have an end date. If the server were missing for a very long time, one device after another would drop out [1]. During the interruptions in our list, of which the longest took a few hours, this played no part.

What follows for you in the acute case: **leave everything switched on and signed in.** Do not log out, do not reinstall, do not restart the service on a distant server. A device that has forgotten its login needs the central place that is just now missing.

## One device is unreachable {#one-device}

- `tailscale status` shows whom your computer sees at all. If the other one is listed as offline, go there. If it is not listed, look at the account under which it was signed in.
- **Has the key expired?** By default a login is valid for 180 days, then the device has to sign in again [3]. Until then every connection to it is dead. This hits forgotten servers above all, half a year to the day after they were set up. An administrator can extend the key for a short time in the console, so that you get in again.
- Switch off key expiry for servers that stand in a cellar and that nobody sees. Leave it on for laptops.
- A caution from Tailscale itself: the command `tailscale up --force-reauth` can cut the connection. Do not run it over the very SSH line that hangs on it [3].

## It works, but it creeps {#derp}

Normally two devices talk directly. If a strict firewall prevents that, the traffic goes by way of relay servers called DERP. It stays encrypted there; the relay only passes on what it cannot read [2]. It is slower, though.

With `tailscale netcheck` you see which relays your device can reach and how far away they are [2]. If a single relay is ill, as New York was for 24 minutes on 14 November 2026, only those who depend on it notice something. The status page has a line for the relays, but the region is named only in the text.

If you regularly end up on a relay, do not wait for a better day. Open the way for direct connections, or let one of your own machines serve as a *peer relay*. Tailscale recommends this rather than running a DERP server yourself [2].

## Funnel is a different animal {#funnel}

Funnel makes a service on your machine visible for the whole internet. For this, unlike in your private network, every request passes through Tailscale's own entrance. If it fails, your visitors stand in front of a closed door, while you and your colleagues notice nothing.

Funnel is the restless part. Of the 25 newest entries seven are about it [5], more than about anything else: slow, not reachable, or with names that were not found in the public address book for two days at the end of October. So if you show a customer something through Funnel, have a second way ready. For lasting public services an ordinary server is the calmer choice.

Certificates are related to this. In August 2026 new ones could not be issued at times; existing ones continued to work. If you set up a new name on such a day, it is not your mistake.

## Sign-in fails {#login}

Tailscale has no passwords of its own; you sign in with Google, Microsoft, GitHub or another provider. If their page does not appear, the trouble lies there. If you come back from there and then get an error 500, it lies with Tailscale. That was the case on 1 October 2026 for some networks, for three quarters of an hour.

Devices that are already in the network need no login. Only the one person with the new laptop has bad luck. Lend them another device for an hour.

## Before the next time {#prepare}

1. Keep *one* second way to your most important server: the console of your hoster, a serial line, or a key for ordinary SSH from a fixed address. A network that can be repaired only through itself cannot be repaired.
2. Look into the console every few months for keys that will soon expire.
3. Write down the 100.x addresses of the three most important machines. If the name service of Tailscale plays up, the address often still works.

## Tailscale outages: five months in short {#history}

The feed shows the 25 newest reports, from 3 August to 22 December 2026 [5]. Tailscale's page has 18 lines [4], but the reports do not say which one is meant; the title does.

Seven belong to Funnel and six to the coordination service, four of these in August alone. Three were major, none critical. Half of those that were finished lasted no longer than two and a quarter hours, and only two took more than a day, both about Funnel names. On 22 December Funnel was slow once more, for most of a day.
