@read 2026-12-25
@1 Kajabi Help: Custom domain issues | https://help.kajabi.com/en/articles/17175058-troubleshoot-custom-domain-issues
@2 Kajabi Help: Emails after connecting a domain | https://help.kajabi.com/en/articles/17175185-troubleshoot-emails-after-connecting-a-custom-domain
@3 Kajabi Help: Login issues (read in Spanish) | https://help.kajabi.com/en/articles/17175765-resolve-login-issues-across-platforms
@4 Kajabi status page | https://status.kajabi.com/
@5 Kajabi incident feed (JSON) | https://status.kajabi.com/api/v2/incidents.json

Two sorts of people look for "Kajabi down": those who sell a course and those who have bought one. They sign in at different doors, and one door can be shut while the other stands open. So first the right door.

## I bought a course and cannot get in {#members}

You do not have an account "at Kajabi" but with the person who sells the course. The address is theirs, for example `name.mykajabi.com` or a domain of their own. If you sign in at `app.kajabi.com`, which is meant for the owners, you may be told that the account is locked, and yet nothing at all is wrong with it [3].

- Look for the first e-mail after the purchase. The right link is in it.
- Open it in a private window. If it works there, a blocker or an extension disturbs it. Kajabi needs third-party cookies for the login [3], and strict browsers refuse them.
- If the app does not let you in, try the browser. In October 2026 the app could not sign members in for a while, and the browser was not affected.
- Forgotten passwords are reset on the course's own site.

Is all this in vain? Then write to the creator and not to Kajabi. They see your account, and they know whether the offer has ended.

## I sell, and my site does not open {#owners}

Try the site under its Kajabi address, `yoursite.mykajabi.com`. This single test separates two worlds:

**It opens there.** Then the platform runs and your own domain is the trouble. The errors 1014 and 1034 from Cloudflare belong here, and so does a domain that was changed less than 48 hours ago, because that is how long it may take [1]. Send your customers the Kajabi address in the meantime.

**It does not open there either.** Then it is Kajabi, and nothing in your settings will help. Leave them alone.

And one warning, which costs people their mail again and again: do not remove the domain in order to connect it afresh "just to try". If it uses Kajabi's name servers, all records go with it, including those for your mailbox [1]. Save a copy first.

## Forty-six times "no impact" {#none}

Here is what makes this status page [4] different. Of the 50 entries that we read, 46 carry the level "none", as if nobody had noticed anything. Among them is one from 24 June that begins with the sentence "The Kajabi platform is currently unavailable."

> At Kajabi the coloured level says almost nothing. Read the title and the text.

It also means that the sign at the top of the page can be green while an open entry describes exactly your problem. This page therefore shows you the open entries and not only the sign.

## You have a launch today {#launch}

Sales windows with a countdown are the moment when an outage costs money. Prepare for three failures:

1. **The checkout.** Have a second way to pay, such as an invoice or a payment link from your own payment service. Apple Pay was gone for half an hour in November, because of another company; cards were not named.
2. **The e-mails.** Export the list of your contacts on the day before. If the broadcast is stuck, you can write to the most important people yourself.
3. **The automations.** In August everything that hangs on a date stood still for three days. Offers with a deadline did not reach everyone, and Kajabi said so only when it closed the entry.

If something fails, prolong the offer for all and say it in one sentence. This is fairer than a hundred single exceptions, and nobody has to prove anything.

## E-mail: three different roads {#mail}

| Which mail? | Who carries it |
|---|---|
| Receipts, access data | always sent from Kajabi's own domain [2] |
| Your newsletters | Kajabi, in your name, once your mail domain is set up |
| Letters *to* your address | your mailbox provider; Kajabi only if it manages your DNS |

"I am not receiving any mail since I connected my domain" thus is not an outage. The records of the mailbox have to be entered at Kajabi as well [2]. After that allow up to two days.

A fault can also last beyond its end. In September the link to unsubscribe led into nothing. The repair helped new letters only; those already sent keep the broken link. If you wrote to people on that day, look after the requests by hand.

## Support during an outage {#support}

The help itself was the subject several times: chat late in April and August, away in November, and in March the mails from support did not go out for nine days. So do not write to just one of them. Describe the problem once, with the address of the page, the time and a picture, and keep the text ready for the second route.

## Kajabi outages, February to November 2026 {#history}

Fifty entries in nine months, and none after 17 November [5]; the five weeks before Christmas were quiet.

Most entries concern a corner and not the house: the community most often, with ten titles, then the app, the e-mails, the uploads. The middle duration is a little over two hours. The very long ones, up to nine days, were about support mails, incomplete invoices, late automations or a fix for the app under observation.

Two entries concerned nearly everyone: about twenty minutes on 24 June, and almost four hours of slow pages on 30 June, the only one marked as critical.
