@read 2026-12-25
@1 Replit Docs: Troubleshoot publishing | https://docs.replit.com/build/troubleshooting
@2 Replit Docs: Deployments | https://docs.replit.com/learn/projects-and-artifacts/replit-deployments
@3 Replit Docs: Checkpoints and rollbacks | https://docs.replit.com/features/version-control/checkpoints-and-rollbacks
@4 Replit Docs: AI billing | https://docs.replit.com/billing/ai-billing
@5 Replit status page | https://status.replit.com/
@6 Replit incident feed (JSON) | https://status.replit.com/api/v2/incidents.json

Replit is a workshop, a builder and a shop window in one. The builder, called Agent, may be ill while the window with your finished app shines on. That is good news on most bad days: what you have published is not the same thing as what you are building.

## Which of the three is it? {#three}

Open two tabs. In one your published address, in the other your project.

- **The published app opens, the project does not.** Your visitors notice nothing. Make a coffee.
- **The project opens, Agent does not answer.** You can still read and change the code yourself, run it and publish it.
- **The project runs in the preview, but publishing fails.** This is the most common complaint, and it is treated below.
- **Only the published app is broken.** Then look at your app first. Replit's own guide starts there as well [1].

Replit saves a snapshot when you publish and runs that one [2]. For this reason your half-finished experiment from this morning cannot have broken the public version. Only publishing again does that.

## When Agent says nothing {#agent-silent}

Agent does not think by itself; it asks models from other companies. The feed shows it: on 17 September 2026 the cause was given as the providers of the models, and on 2 December the entry simply spoke of Anthropic's models. If Agent hangs, a look at [Claude](/status/claude) or the [OpenAI API](/status/openai-api) may tell you more than Replit's page.

What to do, in this order:

1. Send a very small request, such as a question about one file. If it is answered, your large request was too large.
2. Do not send the same order three times. If all three are carried out in the end, they get in each other's way, and paid work is billed by effort [4].
3. Reload the project once. In November messages vanished from the chat for some people and came back with the answer; not one was lost.
4. Look at the budget. An exhausted allowance looks like silence, too. The free mode has its own limits.
5. Voice input is a separate thing with a separate supplier. If it fails, type.

## Publishing fails {#publishing}

Nine of the 50 entries are about this, for instance on 2 December, when for two hours neither new apps nor updates got through. But the reasons in your own project are more frequent, and Replit lists them [1]:

| Sign | Reason |
|---|---|
| Works in the preview, "undefined" after publishing | The secrets were not entered for publishing; they do not come along by themselves |
| It fails at the very last step | The home page needed more than five seconds for its first answer |
| The app starts and ends again and again | The program finishes instead of waiting for visitors |
| No port is found | The server listens only to `localhost`; it must be `0.0.0.0` |
| Too big | More than 8 GB, or 1 GB for a static page |

Read the log under *Publishing* before you ask the page. If there is an error with a name from your own code in it, it is yours. If there is hardly any text and the attempt breaks off differently each time, it is more likely Replit.

> An update that fails to publish does not take the old version away. Leave it alone and do not delete the deployment in order to begin anew.

## A step back without tears {#rollback}

When Agent is interrupted in the middle of a change, the project may be half rebuilt. For this there are checkpoints: complete pictures of files, settings and conversation, to which you can return [3].

The catch is the database. It is **not** rolled back by default; you have to tick it, and the one of the published app is not touched by it at all [3]. So before you go back, ask yourself which data have been added since.

In September some projects could not be published because of a database address, for three days. When it closed the entry, Replit added a warning: those who saw missing columns or a change with strikingly many deletions should contact support first. The advice holds in general. Never approve a change to the database that you do not understand, least of all on a day like that.

## You have paid and still have the old plan {#paid}

This happened twice in the period, in August and on 26 November. Money was taken, but the plan stayed as it was, and a second attempt gave a strange message. Replit asked people not to buy again. The plans were put right later.

Take a picture of the receipt, wait for an hour or two and only then write to support from inside your account.

## Keep a spare key {#spare}

Connect the project to GitHub while all is well. Then the code lies in a second place, and somebody who knows what they are doing can run it elsewhere. But connections are the weak spot of the list: the one to GitHub was under observation for almost two weeks in autumn, and HubSpot and others had days of their own. So look now and then whether the last change has really arrived there.

Write down your secrets in a password manager, too. They do not come along with the code, and that is as it should be.

## Replit outages: August was the worst month {#history}

Fifty entries in less than five months [6]: 20 of them in August, 7 to 10 in each of the next three months, and 6 in December up to the 22nd. The middle one took just under two hours.

Four critical entries concerned the whole platform or the way into it: on 17 August the login, on 30 October access, on 2 November the chats and on 13 December everything. None of these lasted an hour. The long ones are about parts, above all connections to other services.

Two peculiarities of the page [5]. The titles are sometimes careless; one is called just "11". And the last message is occasionally the first one repeated, so that a finished incident still reads "we are investigating". Look at the state and not at the sentence.
