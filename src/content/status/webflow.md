@read 2026-12-25
@1 Webflow Developers: Rate limits | https://developers.webflow.com/data/reference/rate-limits
@2 Webflow Developers: Webhooks | https://developers.webflow.com/data/docs/working-with-webhooks
@3 Webflow status page | https://status.webflow.com/
@4 Webflow incident feed (JSON) | https://status.webflow.com/api/v2/incidents.json

If Webflow is down, the first question is for whom. The designer who cannot open the Canvas is annoyed; the visitor who sees an error is lost. Webflow keeps the two apart on its page [3], and you should do the same before you alarm a client.

## The site shows 500, 503 or 504 {#site-errors}

A page made with Webflow has no server of yours behind it. An error beginning with 5 is therefore practically never your doing, and changing the design does not cure it.

But read "some hosted sites" literally. In the list these faults hit a part of the sites, and often a part of the *pages*:

- On 30 November 2026 it was pages with content from the CMS, for nearly two hours.
- On 15 September it was mostly sites that had been published shortly before.
- On 9 and 12 November it was over before Webflow had written it down; the entries were added afterwards.

So test three addresses: the home page, a page from a collection, and a plain page without a collection. If only the middle one fails, it fits the pattern. And do not publish again in such an hour. The sites that nobody touched got away best in September.

A **404** on a page that exists is something else. Look at whether the page is a draft, and whether its address was changed.

## The form was sent, but no mail came {#forms-mail}

If you only take one thing from this page, let it be this one. Six of the 50 titles are about mails that forms should have sent, once for almost 39 hours, and several times the cause was a supplier. Again and again Webflow added that what visitors had sent was saved.

**The message is lost or late, the enquiry is not.** Open the settings of the site and then *Forms*. Everything that visitors have sent stands there.

Make it a habit to look there once a week even without a fault. Nobody notices a mail that does not come. Agencies should tell their clients about this place, too, for the client is the one who believes that "nobody has written this week".

If you pass forms on by webhook, know the rules. The other side must answer with exactly 200. Anything else is tried again up to three times and then dropped, and after repeated failures Webflow switches the webhook off [2]. A redirect counts as a failure as well. After an outage *on your side*, therefore, check whether it is still switched on.

## The Canvas will not open {#canvas}

1. Reload once. In April a message asked for exactly that and came back all the same; then it was Webflow.
2. Private window, without extensions.
3. Another project. If it opens, your project is very large or has been damaged in one place.
4. Do two people work at the same time? On 18 December the joint editing failed for an hour and a half. Agree that only one of you touches the project.

Webflow keeps backups of a site. In August even looking at them failed for some hours, so for important texts keep a copy of your own outside.

## You press "Publish" and nothing changes {#publish}

Publishing is limited through the interface to one success per minute [1]; hammering does not help. If the page reports longer publishing times, one attempt is enough, and it may arrive later.

It can also happen that the publishing succeeds and the old state remains visible. In March exactly this was an entry. Open the page with a question mark and any word behind the address; if you see the new version there, a memory in between is at fault, perhaps only the one in your browser.

After such a fault, publish once more. Webflow recommended this in October 2025.

## Selling with Webflow {#selling}

Ecommerce is a line of its own under the hosted sites. In the 50 entries it was named only once, on 2 October 2025, and then along with others. This does not mean that a shop never stands still: if pages of the site fail, the product pages fail as well, because products are content like any other.

So test the shop in three steps: product page, basket, payment. If the first two work and only the payment does not, look at the status page of the payment service that you use, and not at Webflow's.

Do not confuse this with an error in which *you* cannot buy a plan from Webflow. There were two of those in February and March 2026, and they do not touch your customers' purchases.

## Programs that talk to Webflow {#data-api}

The interface allows 60 requests a minute on the small plans and 120 on CMS, Ecommerce and Business. Beyond that comes a 429, and the pause is normally one minute [1]. The count is per key: two tools with one key share the 60.

The MCP server for AI assistants is young and had four entries, one of them open for nearly six days in July. If your assistant suddenly knows fewer tools than yesterday, this is worth a look.

## Webflow outages, September 2025 to December 2026 {#history}

Fifty entries in not quite 16 months [4]. Hosted pages were involved in 13, the dashboard in 11. The middle duration is a little over two hours.

This page has a virtue that is rare: after the end Webflow names the real window. An entry open for three hours on 1 December turned out to be two waves of 57 and 40 minutes. So always read the last text, and take the figure from there if a client asks how long the site was gone.

And a warning from the company itself: on 20 October 2025 the fault was so large that Webflow could not write on its own status page at first. A green page in the first hour proves nothing.
