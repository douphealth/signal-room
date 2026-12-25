@read 2026-12-25
@1 Coinbase status page | https://status.coinbase.com/
@2 Coinbase Exchange status page | https://status.exchange.coinbase.com/
@3 Coinbase Developer Docs: Get single product | https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/products/get-single-product
@4 Coinbase Developer Docs: App error messages | https://docs.cdp.coinbase.com/coinbase-app/api-architecture/error-messages
@5 Coinbase Developer Docs: App rate limiting | https://docs.cdp.coinbase.com/coinbase-app/api-architecture/rate-limiting
@6 Coinbase incident feed (JSON) | https://status.coinbase.com/api/v2/incidents.json

Coinbase is rarely down as a whole. What is down, on most days of the week, is one coin, one network or one way of paying. The status page lists 170 separate parts [1], and its newest entries read like a railway timetable: this line is late, that line is closed, all others run. So the useful question is not "is Coinbase down?" but "is *my* coin on *my* network open right now?"

## What exactly is standing still? {#which}

| You cannot … | Look for this in the list | What usually still works |
|---|---|---|
| send or receive one coin | The name of the network, for example Solana | Buying and selling the same coin inside Coinbase |
| pay in or out | The way of paying: card, wire, bank transfer | Everything that is already in the account |
| sign in | Website and Mobile, listed separately | Sometimes one of the two |
| trade on the professional side | The separate page for Coinbase Exchange [2] | The normal app |
| reach the help pages | "Coinbase Support and Help Center" | The account itself |

The first line is by far the most frequent. When Coinbase closes the door to a network, it often writes in the same notice that buying, selling and bank transfers are not affected. A coin that cannot leave today has therefore not disappeared.

## "Delayed", "paused" and "disabled" are three things {#words}

- **Delayed sends:** your order was accepted and will be carried out later. Do nothing. A second transfer does not overtake the first; it is a second transfer.
- **Paused or disabled sends and receives:** new transfers are not possible. This also happens when the network itself has stopped. On 1 December 2026 the makers of Cosmos had halted their own blockchain, and Coinbase could only follow. It lasted 19 hours.
- **Limit-only, post-only, cancel-only:** trading in this coin is open in part. In limit-only mode, for example, you can set an order with a fixed price and withdraw it, while a market order is refused. For programs this stands in the data of each pair as a field of its own [3], so a bot can ask before it runs into a wall.

Coins that are on their way to you do not vanish either while receiving is closed. They are written on the blockchain. What is missing is only the entry on the screen.

## Before you blame Coinbase {#own-side}

1. Was the transfer sent from outside? Look up its number in a public explorer of that network. If it has no confirmations there, Coinbase cannot see it yet.
2. Is it the right network? Many coins exist on several. An outage will be over in hours; a coin sent on the wrong network is a different problem, and waiting does not solve it.
3. Does another device, on mobile data, show the same? If not, the app or the line at home is the cause.
4. Is it asking you for documents? Then it is a check of your account. The docs list missing identity or document checks as an error of their own, next to wrong logins [4].

If you use the interface for programs: **401** means the login, **403** a permission your key does not have, **429** more than 10,000 calls in an hour for one user [5]. Only **500** belongs to Coinbase [4].

## While something is closed {#meanwhile}

- Do not move coins from one network to another in a hurry to get round a closed one. Each step costs a fee and can be wrong in a new way.
- If a payment has a date, use a way that is not in the open entry. The notices themselves often say which one: when paying by US card failed on 22 October, Coinbase named the bank account.
- Write down the number of the transfer and the time. Support will ask for both.
- Prices go on moving while a network is closed. We give no advice on whether to buy or sell because of that.

> The hours of an outage are the working hours of fraudsters. Someone who offers in a chat to "release" your coins wants to have them. Contact support only from inside the Coinbase app or from coinbase.com, typed by yourself. Never tell anyone your password, a login code or the recovery phrase of a wallet, and never install a program so that somebody can help you. On this page there is no phone number, and that is intended.

## Coinbase incidents: fifty in seventy-four days {#history}

Coinbase writes more than almost any other provider on this site. Its 50 newest entries reach back only to 12 October 2026 [6]. Sixteen came in the last 30 days. Just one was rated major, the halt of Cosmos described above.

Website and app are named in eight of the 50 each, and even then mostly because of one coin. Solana was the most frequent single network with four entries. The middle duration was a little over three hours, eleven lasted longer than a day, and the longest had nothing to do with a blockchain at all: withdrawals in Indian rupees stopped on 9 November because of a partner bank and were normal again only on 17 December, 38 days later.

When we read the feed on 25 December, one entry was open: sending and receiving on the network SEIEVM. Trading in that coin went on.

Two habits help you to read this page. More than half of the entries name no part, so the coloured lights can stay green while an entry is open. And the title is precise: if your coin or your way of paying is not in it, the entry is not about you.
