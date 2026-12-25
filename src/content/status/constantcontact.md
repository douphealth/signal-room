@read 2026-12-25
@1 Constant Contact Community: Is Constant Contact down? | https://community.constantcontact.com/faqs/post/is-constant-contact-down-right-now-heVhYs9EwDzFv56
@2 Constant Contact Community: Connectivity troubleshooting | https://community.constantcontact.com/faqs/post/connectivity-troubleshooting-for-constant-contact-0IztPLGUiDZ6aQL
@3 Constant Contact Community: Schedule your email and delivery troubleshooting | https://community.constantcontact.com/community-blog/post/constant-tips-schedule-your-email-and-delivery-troubleshooting-Yvxsy6Ax5ndhajG
@4 Constant Contact Developers: Rate limits | https://developer.constantcontact.com/api_guide/rate_limits.html
@5 Constant Contact Developers: HTTP response codes | https://developer.constantcontact.com/api_guide/glossary_responses.html
@6 Constant Contact incident feed (JSON) | https://status.constantcontact.com/api/v2/incidents.json

When Constant Contact has a bad day, it usually begins at the door. In 19 of its last 50 published incidents the login is named, more than any other part. That is good news in one respect: a newsletter that you scheduled yesterday does not need you to be signed in today.

## You cannot get in {#login}

Take these in order. They cost five minutes together.

1. **Look at the status page and open the groups.** Behind the plus sign stand the single parts, and the newest day of each bar is at the right edge [1]. A green line at the top can hide a yellow one inside.
2. **Open a private window.** If the login works there, an extension or an old stored file is the cause and not the service [1].
3. **Switch off ad blockers, VPN and security programs for this one site.** Constant Contact names them as frequent culprits [2].
4. **Try another network.** The phone without Wi-Fi is enough. Company filters often block the addresses from which editor and pictures are loaded.
5. **Clear only the stored images and files.** Leave saved passwords and other website data alone; Constant Contact warns about this itself [2].

If the start page opens but one area crawls, the editor for example, it may be your own mail: very many or very large pictures make it heavy.

## The campaign has not gone out {#campaign}

First compare the *date*. A send time that slipped to tomorrow, or to the wrong half of the day, explains more missing newsletters than all outages together. Then look at the state of the campaign.

| State | What to do |
|---|---|
| Scheduled, time not reached | Nothing. If sending is disturbed, move the time by a few hours |
| Scheduled, time has passed | Wait and watch the status part "Email Delivery" |
| Sent, some readers have it and others not | Look at which mail provider the others use |
| Sent, nobody has it | Send a test to an address outside your company |

Do not copy the campaign "to be on the safe side". In a similar case on 7 July 2026 the service wrote, after five hours of delay, that all scheduled mails had now been sent. Anyone who had started a copy greeted the list twice.

The third line is not theory. On 22 January 2026 mails to addresses at Microsoft came late because Microsoft had an outage. Constant Contact listed it, but could do nothing about it. The delay ended after 13 hours.

A small convenience for such hours: people who join the list between scheduling and sending are included automatically [3]. So postponing a mail loses nobody.

## Automations and segments are slower to recover {#automation}

Mails to new contacts, birthday greetings and reminders do not run at a fixed time. They wait for a signal, and the signal can be late. On 23 July 2026 segments and the start of automated paths were delayed for almost two days, while normal campaigns were not mentioned. If your welcome mail is missing, look for "Automation" and "Segments" in the entry before you rebuild the path. A path that you change in the middle starts over for some people and not for others.

## For a connected shop or program {#api}

The interface allows 10,000 requests a day and four a second for each key [4]. Both limits answer with **429**, and only the text inside tells them apart:

- `throttled` means you were too fast. One second later it works again.
- `quota_exceeded` means the day is used up. It begins anew at midnight UTC, which is early evening in New York. No pause in between helps.

A **409** tells you that the name exists already, typical when a program repeats a request that had in fact succeeded. A **401** is an expired token, a **403** a missing right [5]. All of these are on your side. Numbers from 500 upwards are not.

## Work that you can do without the login {#meanwhile}

- Write the text in an ordinary document. It is safer there anyway: an editor that loses its connection loses paragraphs.
- Collect sign-ups on paper or in a table with date and consent, and enter them later.
- Tell customers on another channel if the mail contained a date. The website and the social profiles do not hang on the same thread.
- Export your contacts now and then on a quiet day. A list that exists only in one account is borrowed.

For questions about the account, use the contact page after signing in at constantcontact.com. In the hours of an outage advertisements with false support numbers appear in search results.

## Constant Contact outages: twenty-six months of notices {#history}

The 50 newest entries begin on 19 October 2024 [6]. After the login come campaigns by e-mail with 15 and automated mails with eight. The middle duration was 1 hour and 42 minutes; 18 were done within one hour.

The short ones are the strong ones. On 4 November 2026 the login failed completely for 26 minutes and was rated critical, and on the same evening the live chat was gone for over two hours. The longest disturbance of this autumn, 15 hours on Sunday, 29 November, hit connections to other programs, the picture library and shop reports, one day before the online sales of Cyber Monday.

Three entries fall into the last 30 days. The most recent, on 7 December, was the login again: 27 minutes. If you want a rule from all this: give it half an hour, then an afternoon, and only after that a new plan.
