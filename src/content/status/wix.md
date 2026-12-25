@read 2026-12-25
@1 Wix Help: Wix Services Status page | https://support.wix.com/en/article/wix-services-status-page
@2 Wix Help: Editor publishing issues | https://support.wix.com/en/article/wix-editor-publishing-issues
@3 Wix Help: Flushing your DNS | https://support.wix.com/en/article/flushing-your-dns-3875391
@4 Wix Help: Wix Domain Assistant | https://support.wix.com/en/article/wix-domain-assistant-3777632
@5 Wix Help: Troubleshooting your SSL certificate | https://support.wix.com/en/article/troubleshooting-your-ssl-certificate
@6 Wix incident feed (JSON) | https://status.wix.com/api/v2/incidents.json

Is Wix down, or only your own site? "My Wix site is down" can mean that visitors see nothing, or that you cannot edit. For your business the difference is enormous. The first costs customers. The second costs you an evening, and nobody outside notices.

## See your site as a stranger sees it {#visitor}

Take a phone, switch Wi-Fi off, and type your address by hand. Do not use the preview, and do not use the browser in which you are signed in at Wix.

- **It opens:** the site is live. What does not work is the editor or your own network.
- **Your address does not open, but wix.com and the sites of others there do:** the domain is probably the problem and not Wix's servers. Read on below.
- **An error page with a Wix logo or a number from 500 upwards:** now an outage is likely. Look at the group "Site Loading".
- **It opens, but a shop, a form or the booking is missing:** Wix lists these as parts of their own on its status page [1], about 90 in all.

## If only your domain fails {#domain}

This is the case people most often take for an outage, and no status page will ever show it.

1. **Did somebody change something in the last two days?** After a change of the DNS entries it can take up to 48 hours until every network knows the new address [4]. In that time the site works at your home and not at your customer's, or the other way round.
2. **Has the domain or the plan expired?** A card that ran out is enough. After a late payment it can again take up to 48 hours until the site is back [4].
3. **Did you confirm the owner's e-mail address?** The authority for domains demands it, and an unconfirmed domain can be switched off [4].
4. **"Not secure" in the browser?** Then the certificate is missing. It can be issued only when the domain is connected correctly, so check the entries first [5].
5. Only *your* computer shows the old page? It remembers the old address. Wix describes how to empty that memory [3].

## If the editor is on strike {#editor}

Leave the tab open. That is the whole secret. What you have changed since the last saving exists only there.

Publishing fails for three simple reasons that Wix names itself: you were signed out, you are signed in with a different account in the same browser, or the connection was interrupted [2]. In all three cases you solve it in a *second* tab and then return to the first and press the button again.

If the status page mentions the editor, stop publishing. On 7 May 2026 a faulty version of the editor was delivered. Wix withdrew it quickly, but for people who had published in that short time the trouble went on for ten hours. An evening on which you do not publish is an evening on which nothing breaks.

## While it lasts {#meanwhile}

| You have | Do this |
|---|---|
| a shop | Tell customers on your social profiles that the site has a fault and that orders are welcome tomorrow. Do not promise a time |
| bookings | Take the next day's appointments by phone or on paper. Print the calendar in the morning if you live from it |
| an advertisement running | Pause it. You pay for each click on a page that does not load |
| a newsletter planned with a link to the site | Move it by a day |
| an online payment that hangs | Compare it with the list of the payment service before you ask the customer to pay again |

Do not move to another provider in anger, and do not change the DNS entries because of a fault that is over in an hour. The change would last longer than the outage.

What you *can* prepare: texts and pictures of the most important pages in a folder of your own, the password of the company where the domain is registered, and a list of the people who may publish.

## How Wix reports an outage, and how long it takes {#history}

The 50 newest entries begin on 6 August 2025, and 13 of them fall into that single first month [6]. Since then no month has had more than five, and there were only two in the last 90 days.

In 25 entries the loading of live sites is named, in 19 the editor, in 17 Wix Studio. So about every second incident can be seen by visitors. The middle duration was 51 minutes, and no entry reached a whole day. Weekends were almost empty, two of 50. The heaviest exception was a Saturday, though: 1 August 2026, over three hours, rated critical, with many functions at once.

Wix publishes a report afterwards for some incidents, and they are worth reading, because they are honest about numbers. On 4 November 2026 less than five percent of the visits to live sites failed while the editors were gone for a quarter of an hour. On 15 September it hit only Europe; the cause was a clean-up of supposedly unused parts in a data centre. If your customers live there and you sit in New York, everything looked fine from your chair. Ask a customer, not only your browser.

Most finished entries carry "RESOLVED" in front of the title. Do not rely on it: a handful were closed without this word, so look at the last message inside.
