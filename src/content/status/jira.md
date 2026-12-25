@read 2026-12-25
@1 Atlassian Support: IP addresses and domains | https://support.atlassian.com/organization-administration/docs/ip-addresses-and-domains-for-atlassian-cloud-products/
@2 Atlassian Developer: Jira rate limiting | https://developer.atlassian.com/cloud/jira/platform/rate-limiting/
@3 Atlassian: Service Level Agreement | https://www.atlassian.com/legal/sla
@4 Jira incident feed (JSON) | https://jira-software.status.atlassian.com/api/v2/incidents.json

Jira Cloud is not one place. Atlassian keeps your site in a region, and an incident may hit the site of a partner company while yours runs on. The first question is therefore whether **your own** address, `yourname.atlassian.net`, answers.

## Slow, empty or gone? {#symptoms}

| What you see | Where to look | Can you go on? |
|---|---|---|
| Nobody in the company gets in | "Authentication and User Management" | Tabs that are open may still work; do not sign out |
| Tickets open, boards stay empty | "Viewing content", "Search" | Open tickets by their number in the address line |
| Rules do not fire | "Automation for Jira" | Yes, but note what has to be done by hand |
| Mails to the service desk create no ticket | Notifications and mail intake | Yes. Look into the mailbox itself |
| Only an add-on is broken | "Marketplace", or its maker | Yes. Ask the maker of the add-on |

The third row is the treacherous one. When automation stands still, nothing looks broken. Tickets are not assigned, customers get no reply, and it is noticed on Monday. After an incident with automation, open the audit log of your most important rules and run what is missing.

## If only your office is affected {#network}

Jira loads its parts from more addresses than the one in the browser line. Atlassian's list for firewalls names these first [1]:

- `*.atlassian.net` and `*.atlassian.com`, including deeper levels below them
- `*.atl-paas.net`: scripts and pictures of the interface
- `*.awswaf.com`: checks whether the browser is real; needed to sign in

If the page appears without colours or the sign-in turns in circles while a phone on mobile data works, the filter of your network is the likely reason. A rule that allows only the first level of a name is a common mistake: Atlassian's names have several levels.

## Scripts and integrations: read the reason {#api}

Jira answers 429 when you are too fast and also says **which** limit it was, in the header `RateLimit-Reason` [2]. There are three kinds:

1. **A budget per hour.** Apps get 65,000 points an hour, shared by default among all customers of the app.
2. **Speed per function.** A short burst is accepted, then the bucket has to fill up again.
3. **Writes to one single ticket**: 20 in two seconds or 100 in thirty. A script that adds two hundred comments to the same ticket is stopped here, while everything else goes on.

Follow `Retry-After`. Without the header, start with two seconds and double the pause each time, with a little chance in it so that not all scripts return at the same moment.

## Working without Jira for half a day {#meanwhile}

- Every participant writes the next three tasks on paper or in the chat. That is enough for a day, more is not needed.
- Commit messages with the ticket number still work. Git and Jira find each other later.
- For support: publish a different mail address, or read the mailbox directly. Tickets can be created from the mails afterwards.
- Do **not** import a big list or change workflows as soon as it is back. The queues are full at that time, and your change waits at the end.

## A right to money, but only on two plans {#sla}

Atlassian promises 99.9 percent a month on Premium and 99.95 percent on Enterprise [3]. Free and Standard are not in the table. A credit must be requested within 15 days after the end of the month. In Atlassian's own example, an availability of 99.86 percent gives 10 percent of the monthly fee back on Premium. Note times and error messages while it happens; you need them for the request.

## 325 days, explained better than elsewhere {#history}

The 50 newest entries on 25 December 2026 went back to 3 February [4]. Atlassian does something that only a few providers on this board do regularly: 16 of the 50 were followed by a written review. If something hit you hard, come back a week or two later and read it.

The count by parts is no help here. Atlassian usually ticks many boxes at once, so that "Viewing content" is named in 43 of 50 cases and "Signup" in 33. We therefore give no ranking.

The durations are clear: 3 hours and 8 minutes in the middle, 11 of 50 over within the hour, 21 longer than four hours. Ten were "critical", for example on 3 September, when Jira could not be reached in the east of the US for 1 hour and 5 minutes. The longest disturbance, almost seven days in February, concerned add-ons from the marketplace.

For your planning: if Jira is gone, assume the morning is lost, and decide after ten minutes how you go on.
