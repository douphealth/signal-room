@read 2026-12-25
@1 Shopify Dev: Response status codes | https://shopify.dev/docs/api/usage/response-codes
@2 Shopify Dev: API limits | https://shopify.dev/docs/api/usage/limits
@3 Shopify Dev: GraphQL Admin API | https://shopify.dev/docs/api/admin-graphql/latest
@4 Shopify Help: Placing a test order | https://help.shopify.com/en/manual/checkout-settings/test-orders
@5 Shopify incident feed (JSON) | https://www.shopifystatus.com/api/v2/incidents.json

Read this first: the green light above is weak evidence for Shopify. The public feed we read has not received a new incident since 24 June 2025. Either Shopify has had a spotless year and a half, or it no longer reports there. We cannot tell which. So trust your own test more than any status page, this one included.

## Test your shop in three minutes {#test}

1. **The front.** Open your shop in a private window, on a phone, with mobile data. You then see what a customer sees, without your sign-in and without your network.
2. **The basket.** Put something in and go to the address step. A shop that looks fine and cannot take orders is the most expensive kind of fault.
3. **The payment.** Shopify offers a test mode for orders [4]. It is meant for the time before opening, so do not switch it on in a running shop during business hours. Instead, look at the time of the last real order. If there is usually one every ten minutes and the last is an hour old, you know enough.
4. **The admin.** If the admin does not load and the shop does, customers do not notice. Orders come in, you just do not see them yet.

## Shop, theme, app or Shopify? {#whose}

- **One page is broken, others are not:** the theme or an app. What did you install or change last?
- **Everything is slow, only for you:** your line. Compare with mobile data.
- **Only one way of paying is missing:** the provider of that payment. Offer the others and write a line about it at the top of the shop.
- **The address of the shop leads nowhere, but `yourshop.myshopify.com` works:** the domain has expired or its DNS entry is wrong. This is the least known and one of the most frequent causes.
- **Nothing opens, not even other Shopify shops you know:** now it is Shopify.

## For apps and scripts: the codes {#errors}

Shopify's list [1] has a few that exist nowhere else:

| Code | Meaning |
|---|---|
| 402 | The shop is frozen, the owner has to pay an open amount |
| 423 | The shop is locked, for example after far too many requests or suspicion of fraud |
| 430 | Shopify considers the request malicious |
| 429 | Too many requests |
| 500 | An internal fault. If a big query fails again and again, ask for fewer items |
| 503 | Not available. Here Shopify itself sends you to the status page |
| 504 | No result within 10 seconds. Split the request |
| 530, 540 | A name could not be resolved; or a function is switched off for the moment |

A trap in the GraphQL interface: the answer can be **200 OK** and still be an error. The word `THROTTLED` then stands in the text of the answer [3]. A program that only looks at the number believes that everything was saved.

The speed limit works like a bucket with a hole: each request pours something in, and it runs out at a steady pace. How big the bucket is depends on your plan [2]. A quiet script may therefore make a short sprint, but not a long one.

## When customers cannot buy {#meanwhile}

- Put a notice where customers see it: social media, the greeting on the phone, the reply of your mailbox. "We know, please try again at six" saves more orders than silence.
- Stop running advertisements. Each click costs money and ends at a shop that cannot sell.
- Selling in person: cash works. Write down item, price and time, and enter it later. Before relying on card payments without a connection, look up which of them Shopify allows for your device and country.
- Do not delete or reinstall the theme or apps. If the cause lies at Shopify, you only add a second fault to the first.

## What the old entries still teach {#history}

The 50 incidents in the feed stretch from 17 October 2019 to 24 June 2025 [5]. After 2023 there are just two. So a count per month would be nonsense, and we give none.

As a description of what tends to break they are still useful: the admin was named in 24 of the 50, the checkout in 18, services of others in 14, the shop front in 13. Half took less than an hour. The two newest, both from the same day in June 2025, were about Shop Pay, which was missing for 33 minutes, and about sales on iPhones and iPads in shops, for 3 hours and 6 minutes.

It fits the advice above: first check whether the money still comes in, then everything else.
