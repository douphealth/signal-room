@read 2026-12-25
@1 Square Help: Take payments offline | https://squareup.com/help/us/en/article/7777-process-card-payments-with-offline-mode
@2 Square Developer: Handling errors | https://developer.squareup.com/docs/build-basics/general-considerations/handling-errors
@3 Square status page | https://www.issquareup.com/
@4 Square incident feed (JSON) | https://www.issquareup.com/api/v2/incidents.json

Is Square down? You ask because someone stands at your counter with a card in their hand, and the reader does nothing. First the short answer: Square can take cards for a while without its servers, if this was allowed beforehand. The longer answer is what that costs you when a card is declined later.

## Twenty seconds at the counter {#counter}

1. Look at the phone or tablet itself: does any other website open? If not, it is your internet, not Square.
2. Switch the device to mobile data or to the hotspot of a phone. That solves more "Square outages" than any repair.
3. Try a different kind of card. Some of the faults Square reported this summer concerned a single card network: Mastercard on 15 August, the Australian eftpos cards on 24 August. All others went through.
4. Only now look at the status page [3].

Ask the customer for cash or another card *before* you try the same one a third time. If you do not know whether the first attempt went through, look into the list of payments and not at the reader.

## Offline payments: what they really do {#offline}

Square stores the card payment in the app and sends it as soon as there is a connection. The company writes that this works both when your own network fails and when Square's service is disturbed [1]. That is why it belongs on this page.

| Rule | What it means |
|---|---|
| Within 24 hours | The time in which Square recommends that you reconnect |
| 72 hours | The last limit. After that a stored payment expires and cannot be brought back |
| Who bears the loss | You. If the bank says no later, Square cannot give you the name of the customer |
| Highest amount | You set it yourself, from 1 to 50,000 dollars for each payment |

It does not work with everything. Typed card numbers, gift cards, Cash App Pay, Afterpay and EBT are excluded, and so are some old readers [1].

So set the limit to the amount you could lose without pain. A café with small bills loses little. A jeweller should rather write an invoice.

You find the switch in the settings of the app under Checkout. Look at it today, while everything works. During a disruption it is too late to think about the amount.

## Orders, kitchen, website, bank {#elsewhere}

Square is not one machine. In the 25 entries that we read, payments at the till were only a part:

- **The kitchen screen receives nothing.** Go back to paper. Number the slips, so that you can type them in afterwards in the right order.
- **The online shop takes orders, but they do not reach the till.** Look into the dashboard in the browser, not only at the till.
- **The transfer to the bank is late.** Sales are not lost because of that. For the slow instant transfer to Canadian debit cards in December, Square named the normal transfer on the next business day as the way round.
- **Points or gift cards show an old balance.** In December this concerned only the card in the phone's wallet. According to Square the balance at the till was right.
- **The register has a faulty program version.** That happened in August, and an update by hand helped. If only *one* of your devices goes wrong, look for its version first.

## For shops with their own connection {#api}

Programs that talk to Square get an answer with a category and a code. An `AUTHENTICATION_ERROR` with 401 very often means that a test key was used for the real address, or the other way round [2]. A 429 with `RATE_LIMITED` means too many requests in a short time; Square recommends waiting longer after each attempt and adding a little chance to the pause [2].

And be careful with batch requests: they can come back with 200 although single parts of them failed [2]. Whoever checks only the number believes that everything was booked.

Before you repeat a payment, look up whether it exists. This is the only rule on this page that must never be skipped.

## Evening after the outage {#after}

Compare the list of payments in the dashboard with your slips, before you close the till. Three lists belong side by side: paid, stored offline and not yet sent, and declined. The third is the one people forget.

Do not call a number that you found with a search engine. False support lines for payment services are an old trick. Open the help inside the Square app or your dashboard. No real employee needs your password, a one-time code or a card number that you read aloud. Money questions, for example about a chargeback, belong to Square's own support and your bank and not on a website like this one.

## What Square's status page tells you, and what not {#history}

The page is run in its own style. It has **no list of parts**. You read a title, and it is usually only "Service Disruption"; what is broken stands in the first sentence below. So always open the entry [4].

The rating does not help either. All 25 entries since 22 July 2026 are marked "minor", the lightest step, even the one of 27 September, when payments, refunds and tips were slow across the whole of Square.

Half of the finished entries took less than two hours. Some stayed open for days; the one about Square's own credit card in December took almost twelve. When we read the page on Christmas Day, two were not yet finished: the balances in the phone wallet, and calls to account managers and the sales team. Neither had anything to do with taking a card.
