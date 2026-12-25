@read 2026-12-25
@1 LaunchDarkly Docs: Evaluating flags | https://launchdarkly.com/docs/sdk/features/evaluating
@2 LaunchDarkly Docs: Offline mode | https://launchdarkly.com/docs/sdk/features/offline-mode
@3 LaunchDarkly Docs: Relay Proxy guidelines | https://launchdarkly.com/docs/sdk/relay-proxy/guidelines
@4 LaunchDarkly status page | https://status.launchdarkly.com/
@5 LaunchDarkly incident feed (JSON) | https://status.launchdarkly.com/api/v2/incidents.json

A LaunchDarkly outage is a strange thing. Your website stands, your customers buy, and yet something is wrong: a function that was switched on yesterday has vanished, or a switch in the dashboard has no effect. The reason is that your programs do not ask LaunchDarkly each time. They keep the last known answers and go on working with them.

## What your program does when LaunchDarkly is away {#behaviour}

There are three cases, and the whole outcome depends on which one is yours:

| The program | Gets |
|---|---|
| has been running since before the fault | the last values it knew |
| starts during the fault, with a stored copy | the values in the copy |
| starts during the fault, without a copy | the **fallback value** in your own code |

The third row is the dangerous one. The fallback is the value that a developer once typed in as the last argument, perhaps two years ago and without much thought. It comes when LaunchDarkly cannot be reached, when the key of the flag does not exist or when the login of the program is refused [1].

From this follows the most important rule for the next hour: **do not restart anything and do not deploy.** Turn off automatic scaling downwards if you can, because each new instance begins without a memory.

On phones and in browsers it is similar. Without a connection the last stored values are used, and only if there are none, the fallback [2].

## You cannot turn a function off, and it is urgent {#kill-switch}

That is the bitter case: a flag was meant to be the emergency brake, and the brake is out of reach.

1. Try the interface with a script, if the web app does not load. They are different lines on the status page, and one can live without the other.
2. If neither works, change the code or a setting on your own server. A second, simple switch of your own, such as an environment variable, is worth having for exactly the two or three functions that could do harm.
3. Write down what you changed. Later the flag and your emergency change must not contradict each other.

## The dashboard is green, but the flags are old {#stale}

First look at how your program receives changes. There are two ways: a standing line, called *streaming*, or regular asking, called *polling*. The status page has a line for each. On 10 December 2026 polling was slow for customers in Southeast Asia, while streaming ran untouched. Whoever knew their own way had the answer in ten seconds.

Then look into your log. After the great disturbance of 10 July 2026 LaunchDarkly was healthy again, but many customers' programs were not. They had received a refusal with the number 401 during the fault and had given up for good. LaunchDarkly named the words to search for:

- "giving up permanently"
- "Invalid SDK key"
- "unauthorized" or "not authorized"

A service with such a line in its log gets no changes until it is **restarted**, and it does not notice that. If you use a Relay Proxy, restart this one first and your applications after it. The entry with these instructions remained open for 19 days, because so many had to do something themselves.

So after every greater incident do a test: change a harmless flag and see whether it arrives everywhere.

## Is a Relay Proxy worthwhile? {#relay}

A Relay Proxy is a small program in your own network that keeps the line to LaunchDarkly and passes on the values. It can bridge an outage for new instances too, if it has a store of its own. But it is one more thing that can fail. LaunchDarkly recommends at least three of them in two separate zones, behind a load balancer; otherwise, it says, your own proxy is less reliable than the service it is supposed to protect you from [3].

For a website with two servers that is too much. Good fallback values bring more there.

## An hour of homework that pays {#homework}

- Go through your flags and read the fallback values aloud. Is each one the *safe* answer?
- Remove flags that have been "on" for everyone for a year. What is not asked cannot fail.
- In a test environment, block the connection to LaunchDarkly and start your application. That is the only honest proof.
- Decide who may use the own switch at night.

## What stands on the page and what does not hurt {#lines}

There are 39 lines in twelve groups [4], and LaunchDarkly itself sorts them into *core* and *non-core*. For your customers only the first group counts, the one called Flag Delivery Network. Experiments, data export, session recordings, e-mails: annoying for the team, invisible outside.

This also puts the length of the list into perspective. Most of the 50 entries since 3 March 2026 speak of late results, missing messages or the dashboard [5]. Half of those with a duration were closed within 77 minutes.

## LaunchDarkly outages: the days to remember {#history}

**10 July 2026** was the heaviest: the web app could not be reached, and fetching flag values failed more often than usual. Four days earlier there had been a first shock with the delivery network, which lasted under an hour.

**19 March 2026** was short and nasty. New streaming connections were refused in three regions, for anything between two minutes in one of them and about forty in another. Those already connected noticed nothing. The entry was written only afterwards, because the repair was quicker than the message. Please remember that: a green page is not proof for the last ten minutes.

In the 90 days before Christmas there were seven entries, all of them rated as minor.
