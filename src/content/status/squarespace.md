@read 2026-12-25
@1 Squarespace Help: Connect a third-party domain | https://support.squarespace.com/hc/en-us/articles/205812378-Connect-a-third-party-domain-to-your-Squarespace-site
@2 Squarespace Developers: Rate limits | https://developers.squarespace.com/commerce-apis/rate-limits
@3 Squarespace status page | https://status.squarespace.com/
@4 Squarespace incident feed (JSON) | https://status.squarespace.com/api/v2/incidents.json

"My site is down" can mean four things with Squarespace: nobody can see it, only you cannot edit it, the shop does not take money, or the appointments do not work. The four have different causes, and for each of them the company has its own line.

## Can visitors see the site? {#visitors}

Ask somebody in another place, or use your phone without Wi-Fi. Take the public address and not the editor.

- **They see it.** Then your customers notice nothing. You have a problem with editing, and it can wait.
- **They see a page with "503".** This is the sign that Squarespace's servers are overloaded or disturbed. In November 2025 and January 2026 entries bore this number in their title. Nothing in your site causes it.
- **They see that the site has expired.** Look at the billing before anything else.
- **The browser does not find the name.** That is the domain, two sections further down.

Site loading is the line named most often in the 50 entries, thirteen times, followed by editing with eleven. Often the two appear in the same entry, for they share a foundation.

## You cannot save {#editing}

Do not reload while text is standing in the window. Copy it out first, into any note. Then open the editor in a private window: if it works there, an extension was in the way.

If the page reports a fault, stop building. Half-saved pages are more annoying than a late evening. Collect the pictures and write the texts in a document; tomorrow you will only have to paste them.

One thing in the list is easy to overlook: on 24 January 2026 the e-mails for confirming a login were late, and the entry stayed open for more than three hours. Whoever signed out on that day may have been left standing outside. So stay signed in as long as something is wrong.

## The domain and its fifteen days {#domain}

A site that worked for two weeks and then vanishes is a classic, and it is not an outage. If your domain was bought elsewhere, two entries of the type CNAME belong in it, and one of them is a code by which Squarespace checks that the domain is yours. If this code is missing or mistyped, the connection is cut after 15 days [1]. You can then go through the steps again.

Two more findings from the same page:

- A domain cannot be connected to a site that has expired. Renew the plan first.
- Never delete the MX entries. They belong to your mailbox, and without them your mail stops as well.

A domain *bought* at Squarespace is on another line, called Domains. Four entries concerned buying or moving names; none of their titles speaks of names that already work.

## The shop does not take money {#shop}

Test with your own order whether the whole till or just one way of paying is broken. PayPal had an entry of its own in October 2025, for 43 minutes.

Do not mix this up with *Accounts & Billing*. That line is about what you pay to Squarespace, not about what your customers pay to you.

If orders are fetched by a program, there is a ceiling: 300 requests a minute, and whoever goes above it gets a 429 and a break of one minute. Creating orders with an API key is limited to 100 an hour [2]. On a day with a big sale this can look like a failure, although it is arithmetic.

> Tell customers in one sentence on Instagram or by e-mail that they can order by message until the shop is back. Then really write the orders down, with time and address.

## Acuity is a house of its own {#acuity}

The appointment system Acuity Scheduling belongs to Squarespace, and it fills a large part of the list: about two in five titles name it. Your website can run perfectly while nobody can book, and the reverse.

What went wrong there is worth knowing, for each case needs something else:

| What happened | What helps |
|---|---|
| Reminders by SMS were not sent (Sept. 2025) | Write to tomorrow's customers yourself |
| The calendar at Google lagged behind (Aug. 2026) | Look into Acuity itself before you promise a time |
| The app crashed under iOS 27 (Sept. 2026) | Use the website; four days later an update came |
| Paying with Square failed (Sept. 2025) | Let people book and pay on site |

Print or photograph the appointments of the next two days in the evening. It takes a minute and turns an outage into a small matter.

## What the page says and what it leaves out {#page}

The page has thirteen lines [3], without regions and without a difference between old and new versions of the system. The texts are brief; often the last message is only that the incident has been resolved. Reasons are hardly ever given. If you need one for a customer, say honestly that you do not know it.

It is also a page for the platform and not for your site. A single site with a broken piece of code will never appear there.

## Squarespace outages since September 2025 {#history}

Squarespace's list covers about 15 months [4]. Spring 2026 was restless, with seven entries in April alone; since October it has been quiet, with only three.

Half of all entries carry the level "major", but they are short: the middle one lasted 80 minutes. Five were critical. The longest of these was on 3 November 2025, when loading and editing were disturbed for an hour and a half, and nearly as long was that of 28 April 2026, when new sites could not be created and domains could not be registered.

The most recent disturbance of the sites themselves was on 8 December 2026. For 65 minutes some were slow or not reachable. An entry from 16 December told of something past: for almost two days Acuity had not passed on conversions to advertising accounts. If you advertise, take these days out of your evaluation.
