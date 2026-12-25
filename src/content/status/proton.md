@read 2026-12-25
@1 Proton: Services status | https://status.proton.me/
@2 Proton VPN: What is a kill switch? | https://protonvpn.com/support/what-is-kill-switch
@3 Proton VPN: Advanced kill switch | https://protonvpn.com/support/advanced-kill-switch
@4 Proton VPN: Server load explained | https://protonvpn.com/support/server-load-percentages-and-colors-explained
@5 Proton: Troubleshooting sign-in issues | https://proton.me/support/common-login-problems
@6 Proton: Connection issues in Bridge | https://proton.me/support/how-to-resolve-connection-issues-in-bridge
@7 Proton incident feed (JSON) | https://status.proton.me/api/v2/incidents.json
@8 Proton: Recover data after a password reset | https://proton.me/support/recover-encrypted-messages-files
@9 Proton: Report on the outage of 27 August | https://proton.me/blog/august-27-outage-incident-report

Is Proton down? With this provider one sentence is worth more than any table: *an outage of the VPN can look like an outage of the whole internet.* If all pages are dead and not only your mail, read the next section first. For mail, calendar, drive and passwords go on to the one after it.

## No internet at all? Look at the kill switch {#kill-switch}

The kill switch in Proton VPN does exactly what its name promises. If the connection to the VPN server is lost, it blocks all traffic until you are connected again [2]. That protects you, and it feels as if your provider had failed.

There are two kinds, and the difference decides what you have to do:

| Kind | Blocks when | After you disconnect yourself |
|---|---|---|
| Standard | the connection drops by accident | the internet works normally |
| Advanced | always, as long as no VPN stands | still nothing, even after a restart of the computer [3] |

On Android the switch of the system itself is used, and it behaves like the advanced one [3].

What to try, in this order: choose another server, best in another country. Then another protocol in the settings of the app. Only as a third step turn the kill switch off, and only if you can live with the network seeing your real address. For somebody who uses a VPN for protection, being offline for an hour is the better choice.

## Slow is not down {#load}

The app shows the load of each server in per cent and in a colour. Up to 75 it is green, from 91 red [4]. Proton says itself that you will hardly notice the difference if your line is slower than about 50 megabits. So if everything creeps on a normal line, the load is rarely the reason. Distance is a better suspect: a server in the neighbouring country beats an empty one across the ocean.

A single country can be missing for days. Most entries of the status page are of this kind: Bangladesh, Iceland, Andorra, a power cut in North Macedonia. If you need precisely this country, there is nothing to do but wait. If you only need *a* VPN, take the next one.

## Mail: late, not lost {#mail}

On the status page, incoming and outgoing mail are two lines of their own [1]. In the two serious outages of last summer Proton stated that no data had been lost, and queued mail was delivered afterwards.

- **You wait for a mail:** ask the sender whether an error message came back. If not, it is on its way. Mail servers all over the world repeat the delivery for hours.
- **You wait for a code from another service:** choose a different way of confirming, if there is one. Do not ask for five codes; as a rule only the newest one counts.
- **You wrote something and it does not go out:** leave it in the drafts. Copy the text into a note.
- **Outlook or Thunderbird report an error:** they talk to Proton through Bridge. If Bridge loses its connection, it deliberately shuts down the local mail server, so that the mail program notices it [6]. A red notice appears in Bridge. Restart Bridge first and the mail program second. A VPN or a virus scanner can cause the same thing.

## You cannot sign in {#login}

First rule out the small things that Proton lists: capital letters, a space that was copied along, the wrong one of two accounts, an extension in the browser that interferes. A private window shows the last one at once [5].

If none of it helps and the status page speaks of login trouble, **stop**. Especially with Proton a hurried reset of the password is the wrong move. Proton warns that after a reset by e-mail or SMS you may be back in the account and still not get at your data; to unlock it you need the old password or another way of recovery [8]. After an outage your old password simply works again.

Your recovery phrase belongs to you alone. Nobody from Proton needs it, whether by mail, in a chat or on the phone, and no website that promises to "restore your account during the outage" does either. Get help only through the app or the official Proton site.

## The other products {#others}

**Pass:** if you use it for all passwords, it is the part whose failure hurts most. Keep the login for your mail and your bank in your head or on paper as well.

**Drive and Docs:** they fail separately. In January 2026 Docs and Sheets could not be used for almost two hours, and only partly for the rest of the evening; a faulty new version had flooded the servers with retries. For a deadline save the document as a file the evening before.

**Mac apps:** on 2 October 2026 some computers reported the apps for Mail and Meet as malware. That was a false alarm: one of Proton's developer accounts had been revoked at Apple. New versions came the same evening, and until then Proton recommended the web apps. If a warning of that kind appears, look at the status page before you delete anything.

## What two years of Proton outages say {#history}

There are 50 since the end of August 2024 [7]. Thirty of them name the ordinary VPN servers; mail appears in only four. The middle duration of over 15 hours is therefore misleading. It comes from small VPN locations that were gone for weeks, not from the mailbox.

The night to 27 August 2026 was the most serious. In a data centre in Frankfurt the cooling failed, and for about two hours nearly everything was unreachable, except the VPN for some users. Five days later there was a second disruption, which Proton put down to damage from the heat; outgoing mail was stopped on purpose for a while. Proton published a detailed report about the first night [9].

Since October there have been two entries, and none in the last 30 days.
