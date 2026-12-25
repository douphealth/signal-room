@read 2026-12-25
@1 Atlassian Statuspage: Top-level status and incident impact | https://support.atlassian.com/statuspage/docs/top-level-status-and-incident-impact-calculations/
@2 Atlassian Statuspage: Backfill an incident | https://support.atlassian.com/statuspage/docs/backfill-an-incident/
@3 incident.io: Publishing incidents | https://docs.incident.io/status-pages/publishing-incidents
@4 Cloudflare Docs: Cloudflare Status | https://developers.cloudflare.com/support/cloudflare-status/

A status page is a notice board that the provider fills in by hand. It is not a measuring device. If you know who writes what and when, you can get a lot out of it. If you take the green dot for a measurement, it will mislead you at the worst moment.

## Three lines, three meanings {#three-lines}

Nearly every status page shows three things that people mix up.

1. **The headline**, for example "All Systems Operational" or "Partial System Outage". On the most common system, Atlassian's Statuspage, nobody writes this line. It is calculated from the parts below [1].
2. **The parts** (components). Somebody at the provider sets each of them: operational, degraded performance, partial outage, major outage or under maintenance.
3. **The incidents.** Texts with a title, an impact and a series of updates. They tell you what the provider knows, not what you see.

The three can contradict each other. An incident can be open while all parts are green, because nobody ticked a part. And a part can be yellow without any text.

## How the headline comes about {#headline}

The rule in Statuspage is short, and it surprises most people [1]:

| State of the parts | Headline |
|---|---|
| All operational | All Systems Operational |
| **At least one** in "major outage" | Partial System Outage |
| **At least one** in "partial outage" | Minor Service Outage |
| **At least one** in "degraded performance" | Partially Degraded Service |
| **All** in "major outage" | Major System Outage |

The number of parts does not matter. Cloudflare lists 481 of them. If one data centre on the other side of the world has a bad day, the headline changes for everybody. With a provider who only lists six parts, like npm, the same headline means far more. So before you react to a colour, look at how many parts there are and which one is meant.

This is also why this board does not simply copy the headline. For each service we choose the parts which belong to it and calculate the state from these. How that works is described on the [method page](/method).

## What "minor", "major" and "critical" say {#impact}

The impact of an incident is worked out in a similar way from the parts that are ticked: all of them in "major outage" gives *critical*, a single one gives *major*, a *partial* outage of one part gives *minor* [1]. The provider can overrule it.

So "critical" does not mean "terrible for many people". It can mean that a small service was ticked and is completely gone. And "none" does not mean harmless. In the feeds we read, one incident in five has no impact rating at all, and those run for longer than a day more often than the "critical" ones: 12.1 percent against 3.6 percent.

Compare a provider only with itself. If somebody who usually writes "minor" suddenly writes "critical", that is news.

## Investigating, identified, monitoring, resolved {#stages}

- **Investigating**: we have noticed something. The cause is not known. Nobody can give you a time.
- **Identified**: we know what it is and are working on it. Now a time would be possible, but you rarely get one.
- **Monitoring**: the repair is in, and we are watching. In the words of incident.io, customers "should expect things to be back to normal" [3]. For you this is the moment to try again, carefully.
- **Resolved**: finished, from the provider's point of view.
- **Postmortem**: a written review, days or weeks later. In our count, 7 percent of incidents got one.

One more thing we counted: in about one third of the incidents the first public note was **not** "Investigating". It began with "Identified", "Monitoring" or straight away with "Resolved". Providers often write only when they know something.

## Four things a green page does not tell you {#green}

1. **That nothing is wrong.** Somebody has to notice, agree on a text and publish it. In the first minutes your own error messages are quicker than any page.
2. **That the provider still writes at all.** The feed of one large shop system has had no new entry since June 2025. Always look at the date of the newest incident.
3. **That it was green all the time.** Incidents can be added afterwards, dated to the past, and subscribers are not told [2]. If you had strange errors last week, look again today.
4. **That you are not affected.** "A subset of users" is a common phrase in these updates. You can be the subset.

## A routine for the next time {#routine}

1. Write down the time and the exact error. You will need both.
2. Look for your **part** and your **region**, not for the headline.
3. Read the newest incident to the end, with its times. An update four hours old means something different from one four minutes old.
4. If nothing is there: test from a second network. If it fails there as well, it is most likely the provider, whatever the page says.
5. Subscribe to this one incident instead of the entire page. You get the end of it, without everything else.

And check where the page itself lives. A provider whose status page runs on its own systems cannot tell you when they are down. Cloudflare, for instance, points out that its status notifications are sent by a system independent of its network [4]. Not everybody can say that.
