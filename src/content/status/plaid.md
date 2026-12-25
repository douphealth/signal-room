@read 2026-12-25
@1 Plaid: How it works for consumers | https://plaid.com/how-it-works-for-consumers/
@2 Plaid Docs: Institution errors | https://plaid.com/docs/errors/institution/
@3 Plaid Docs: API errors | https://plaid.com/docs/errors/api/
@4 Plaid Docs: Item errors | https://plaid.com/docs/errors/item/
@5 Plaid Docs: Webhooks | https://plaid.com/docs/api/webhooks/
@6 Plaid Docs: Institutions | https://plaid.com/docs/api/institutions/
@7 Plaid incident feed (JSON) | https://status.plaid.com/api/v2/incidents.json

Plaid stands in the middle. On one side is your bank, on the other the app that wants to see your account, and Plaid carries the data between them [1]. When the connection breaks, three companies can be the cause, and the most frequent answer in Plaid's own list is the bank. In 12 of the 25 newest entries the title names one: Chase alone five times.

## You only want to connect your bank {#users}

You have a budget app or a payment app in front of you, and the window with the bank says that something went wrong. You can narrow it down without knowing anything about technology.

1. **Open the website or app of your bank.** If you cannot sign in there either, the bank is disturbed. No app will get in while that lasts.
2. **Try a second bank account, if you have one.** If it connects, Plaid and the app are working.
3. **Look at the incident list for the name of your bank.** Plaid writes it into the title.
4. **The connection worked for months and now wants a new sign-in?** That is normal when you have changed your password or the bank asks for a fresh confirmation. It is no outage. Start the renewal from inside the app that you use.

Your bank lets you in, a second bank connects, and only this one combination fails? Then leave it for some hours. Repeating it ten times can make the bank lock your access as a precaution, and then you have to deal with the bank as well.

> Sign in to your bank only in the window that you opened yourself in the app. Nobody from an app, from Plaid or from a bank needs your password, a code from a message or remote access to repair a connection. Get help from inside the official app of your bank or of the service you use, never through a number from a search result.

## For developers: the name tells you the guilty side {#errors}

| Error | Whose fault | Sensible reaction |
|---|---|---|
| `INSTITUTION_DOWN` | The bank: maintenance or a fault | Offer another account, try again later [2] |
| `INSTITUTION_NOT_RESPONDING` | The bank answers only sometimes | A second attempt may succeed [2] |
| `INSTITUTION_NOT_AVAILABLE` | Plaid has closed or slowed the way to this bank, or your own access does not cover it | Read the status page; check your permissions [2] |
| `ITEM_LOGIN_REQUIRED` | Nobody: the user must sign in again | Open Link in update mode [4] |
| `INTERNAL_SERVER_ERROR` | Plaid, but also a bank that answers nonsense, or a product the user has not agreed to | Repeat; after that a ticket with the `request_id` [3] |
| `PLANNED_MAINTENANCE` | Plaid, announced beforehand | Wait [3] |

Pay attention to the HTTP number. "The bank is down" arrives as **400**, not as 503. A monitoring rule that counts only answers from 500 upwards sleeps through the most frequent kind of failure.

Plaid also hands out the state of each bank by program. For logins there are three words: healthy, degraded and down, where the last means that nearly all requests fail. Next to it stands a breakdown into faults of the bank and faults of Plaid, calculated from the past minutes up to six hours [6]. Ask it before you show the user an error, and write the name of the bank into the message. "Your bank is not answering at the moment" causes less anger than "Something went wrong".

## Missing transactions are not missing money {#transactions}

Reading an account and moving money are different functions. If the list in your budget app stands still, the balance at the bank is still right. In August 2026 updates from Capital One came late for almost six days, although the connections were marked as healthy. The bank's own app was the place to look.

Apps learn of new transactions through a call from Plaid. If the app does not answer within ten seconds, Plaid goes on trying for up to 24 hours, with pauses that become four times longer each time, starting at 30 seconds. An answer of the 400 kind, apart from a few exceptions, counts as final and is not repeated [5]. So a fault in your own login check for such calls can swallow a whole day silently.

## Payments that are on their way {#payments}

On 11 December 2026 Plaid's transfers were disturbed for five hours, and the notice shows how different "disturbed" can be:

- Real-time payments failed at once. No money had moved, and they had to be sent again.
- Ordinary bank transfers were accepted, held, and later sent on by themselves. Sending those again would have paid twice.

Before you repeat a payment, find out which of the two kinds it was. If you are the customer and not the programmer, ask the company you were paying and look at the account at your bank. A second click is the only way to make a delay expensive.

## Plaid outages: 25 entries in 145 days {#history}

Plaid's feed shows only the 25 newest, from 2 August to 15 December 2026 [7]. The middle duration was three and a half hours, eleven took longer than four. The entries are often about *others*, so the length is a measure of how long the banks need.

Chase stands out through the hour at which it fails. Four of its five entries began in the late evening or at night in New York and were over after 18 to 79 minutes. The fifth was different: nine hours of scattered errors on 16 November, on a Monday during the day. So if Chase does not connect at eleven at night, try again at breakfast.

In ten of the 25 the first note went further than "investigating": the cause was known, or the repair already done.
