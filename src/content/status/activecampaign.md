@read 2026-12-25
@1 ActiveCampaign API: Rate limits | https://developers.activecampaign.com/reference/rate-limits
@2 ActiveCampaign API: Errors | https://developers.activecampaign.com/reference/errors
@3 ActiveCampaign status page | https://status.activecampaign.com/
@4 ActiveCampaign incident feed (JSON) | https://status.activecampaign.com/api/v2/incidents.json

An e-mail that is sent an hour late is a nuisance. An e-mail that is sent twice to 20,000 people is a disaster. For ActiveCampaign, therefore, the most important rule during an outage is what you should *not* do: press "send" again.

## The campaign hangs. And now? {#campaign}

1. Look at its state in the list of campaigns. "Sending" with a number that grows, however slowly, is good. Leave it.
2. Is an address of yours on the list? Check whether the letter came, and look in the spam folder too.
3. Do not copy the campaign and start it afresh. Both can go out as soon as the queue moves.
4. Was the content bound to a time, such as "only until 8 p.m."? Change the landing page and not the letter. The page can be corrected at once, the letter never.
5. Only if the state says that sending has failed *and* nothing has arrived anywhere may you try again, to a small segment first.

On 5 August 2026 campaigns to segments were disturbed in the EU region for just over a day. It is the longest critical entry of the list, and it is exactly the case for which these five points are made.

## Which block of the page is mine? {#blocks}

The page has three almost equal blocks of 13 lines each: US, EU and APAC [3]. Your account lives in one of them. An entry "for customers in EU" does not concern an account in the United States, not even if the text sounds dramatic.

Outside the blocks are the ways that all share: e-mail, SMS and WhatsApp under *Message Sending*, and forms, landing pages and tracking under *Site*.

If you do not know your region, watch the entries for a while and note which of them you noticed. Or ask support once, on a quiet day, and write the answer into your handbook.

## Automations: late is not lost {#automations}

An automation is a chain of steps with waiting times. If the machine behind it slows down, contacts simply stand longer at one place. Eleven of the 50 entries name automations, more than one in five.

While it is going on, please do not:

- push contacts on by hand; they would get a step twice,
- switch the automation off and on, because then it is unclear who is where,
- change waiting times.

After the all-clear, look at those steps where a deadline or a birthday is involved. A congratulation three days late is better deleted than sent.

## "Please reconnect Google" {#reconnect}

At the moment of our reading, on 25 December 2026, one entry was still open, and it is instructive. Since 23 December the connections to Google Sheets and Google Contacts have been asking some people to reconnect, and reconnecting does not always work. ActiveCampaign asks not to remove the connection, because the automations and imports attached to it may then have to be set up again from the beginning.

Remember this for every integration, not only this one: **removing is not repairing.** A connection that is broken for a day comes back. One that has been deleted takes its settings with it.

## Your shop or script gets an error {#api}

| Answer | In plain words |
|---|---|
| 402 | The bill of the account is open. Not an outage |
| 403 | The key is wrong or may not do this |
| 404 | This contact, list or tag does not exist |
| 422 | Something is missing in the request; the answer says what |
| 429 | Too fast: five requests a second are allowed for one account |

That is how the documentation describes them [2]. The limit of five is small, and it counts for all your tools *together* [1]: the shop, the form on the website, the spreadsheet. With a 429 the answer names the pause in seconds, under `Retry-After`.

Everything from 500 upwards, or no answer at all, points to the other side. Your shop should then store new contacts and hand them in later, and never show the customer an error because the newsletter is asleep.

## While you wait {#meanwhile}

Orders, bookings and questions do not depend on this tool, even if it feels that way. Confirm the most important ones by hand from your ordinary mailbox. If you do not have the addresses, they are in your shop.

Do not export your whole list into another newsletter service in a hurry. People agreed to receive mail from you in a certain way, those who have unsubscribed are easily forgotten, and a new sender lands in the spam folder.

## ActiveCampaign outages from August 2025 to now {#history}

There are 50 entries in 16 months [4], about three a month. The middle one took 106 minutes.

The heaviest day was 22 October 2026. A planned upgrade of the inner systems went wrong at 10:50 UTC. The cause was stopped after an hour, but until everybody was served again it was 20:36. The start given in the feed is later than the first message, so rely on the final text, which names the real times. Platform, API, sending, tracked links, forms: nearly everything was included.

On 28 September transactional mail, the kind with receipts and passwords, had failed for close to four hours. If your receipts go through this road, a second one is worth thinking about.

Three entries stayed open for four to seven days. They were about reports, about custom objects and about the pages for contacts and deals, and not about sending.
