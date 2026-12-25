@read 2026-12-25
@1 Smartsheet Developers: Error codes | https://developers.smartsheet.com/api/smartsheet/error-codes
@2 Smartsheet Developers: Scalability and rate limits | https://developers.smartsheet.com/api/smartsheet/guides/advanced-topics/scalability-options
@3 Smartsheet Developers: Webhook callbacks | https://developers.smartsheet.com/api/smartsheet/guides/webhooks/webhook-callbacks
@4 Smartsheet Developers: HTTP and REST | https://developers.smartsheet.com/api/smartsheet/guides/basics/http-and-rest
@5 Smartsheet status page | https://status.smartsheet.com/
@6 Smartsheet incident feed (JSON) | https://status.smartsheet.com/api/v2/incidents.json

When Smartsheet has a fault, plan for the afternoon and not for a coffee break. In the list behind its status page the middle entry was open for about three and a half hours, far longer than with most tools on this site. The good news: Smartsheet explains almost every one of them afterwards.

## Read the message on the screen first {#messages}

Smartsheet has a sentence for its own failure: "We're having trouble reaching Smartsheet right now." It appeared in May and in September 2026, both times in real incidents. If you see it, you can leave your computer in peace.

Other pictures mean other things:

- **A blank login page, or "upstream request timeout".** On 21 September 2026 this was a fault in signing in, moving from region to region. Whoever was signed in already did not need that page. So on such days: *do not sign out.*
- **"Something went wrong" on the start page.** In February this concerned Australia only, after a change of the system.
- **A single sheet does not open, others do.** Then it is probably that sheet: very large, or with many links to other sheets. Ask a colleague to open the same one.
- **"This action has been disabled. Contact your System Admin for details."** That sounds like a rule of your own company. In October 2025, however, it came from a faulty change at Smartsheet and hit attachments.

## The status page does not name your region {#regions}

Here lies the largest trap. The page has 68 lines [5], from forms and reports to connectors for Salesforce and Jira, but it does **not** separate them into America, Europe and Australia. The region stands only in the text. A red lamp at "Sheets" may be meant for US accounts alone, as on 11 September 2026. Open the entry, look for "US", "EU" or "AU", and only then tell your team something.

Thirteen of the lines belong to Brandfolder, the tool for pictures and brands. If only those are red, your sheets are safe.

## Sheets, forms, approvals: who notices what {#who}

| If this part fails | You notice | Outsiders notice |
|---|---|---|
| Sheets, reports, dashboards | nothing opens | nothing |
| Forms | no new rows arrive | their form cannot be sent |
| Workflows | approvals and reminders are missing | they wait for your answer |
| Data Shuttle | yesterday's figures stay | nothing |
| Login, single sign-on | you stand outside | nothing |

Forms deserve the most attention, because they are the only part that strangers use. They are named in ten of 50 entries. If you collect orders or registrations with a form, put a mail address beside it. In March 2026 rows from forms did not arrive in the sheet, and the entry was open for more than a day. Smartsheet played them in later and asked people *not* to send them again.

Approvals come back in a heap. On 1 October 2026 they failed in three regions for about four and a half hours; afterwards the waiting requests were worked off. Anyone who asks again by hand in the meantime risks that the question arrives twice.

## When a script talks to Smartsheet {#api}

An answer from the interface has two numbers: the usual one of the web and an own `errorCode` [1]. The second one says more.

- `4001`, sent with 503: Smartsheet is offline for maintenance.
- `4002`, sent with 500: the server took too long. Ask for fewer rows at once.
- `4003`, sent with 429: you asked too often. The limit is 300 requests a minute for each key, but for attachments and the history of a cell only 30 [2].
- `1002` and `1003`: the key is wrong or has run out. Waiting is useless here.

Smartsheet puts it simply in its guide: with a number beginning with 5 the request was in order and the failure lies on its side [4]. Then repeat with growing pauses. With a number beginning with 4 repair the request first.

Do several rows in *one* request instead of one after the other. That saves you the limit on normal days and makes catching up after an outage much shorter.

**Webhooks** wait for you. If your own server is away, Smartsheet tries again up to 14 times: the first seven with growing distance, the rest every three hours [3]. A night without a server can be survived that way. One detail confuses many people: messages are collected for about a minute before they go out, so a short delay is normal.

## A plan for four hours {#meanwhile}

1. **At once:** write down which two sheets the team really needs today.
2. **After half an hour:** look for a copy. Every report that was sent as an attachment this week is one. A yesterday's table is better than none.
3. **After an hour:** decide on *one* place for new entries, for example an ordinary spreadsheet with the same column names. With the same names you can paste the rows later in one go.
4. **After the end:** paste first, then switch on your own automations again. Otherwise each pasted row sends a message.

A weekly export of the most important sheet costs two minutes. It pays for itself on the first such afternoon.

## Smartsheet outages in eighteen months {#history}

The feed covers 27 May 2025 to 23 November 2026 with exactly 50 entries [6]; 48 of them have a report about the cause. Only three were finished in less than an hour. Five were critical, three of these within two and a half weeks of August 2026, when sheets, reports and login in the US failed repeatedly.

Since then it has become quieter: three entries in the last 90 days, one of them about a security incident at a *different* company, Optimizely, and not about a failure at all. Two were on a weekend.

Some entries last for weeks and are harmless. One reported a flood of advertising through public forms, another late monthly reports in Brandfolder. Look at the part concerned before you look at the length.
