@read 2026-12-25
@1 Snowflake Docs: Parameters | https://docs.snowflake.com/en/sql-reference/parameters
@2 Snowflake Docs: Working with resource monitors | https://docs.snowflake.com/en/user-guide/resource-monitors
@3 Snowflake Docs: Common connectivity issues | https://docs.snowflake.com/en/user-guide/client-connectivity-troubleshooting/common-issues
@4 Snowflake Docs: Using persisted query results | https://docs.snowflake.com/en/user-guide/querying-persisted-results
@5 Snowflake Docs: Introduction to Snowpipe | https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro
@6 Snowflake Docs: Redirecting client connections | https://docs.snowflake.com/en/user-guide/client-redirect
@7 Snowflake Docs: Account identifiers | https://docs.snowflake.com/en/user-guide/admin-account-identifier
@8 Snowflake Docs: Failing over account objects | https://docs.snowflake.com/en/user-guide/account-replication-failover-failback
@9 Snowflake incident feed (JSON) | https://status.snowflake.com/api/v2/incidents.json

Snowflake runs in dozens of regions on three clouds, and its status page carries almost 700 lines for them. Practically every week one of these lines is red. For you exactly one region counts: the one your account lives in. So before you read any incident, find out its name.

## Your region in ten seconds {#region}

If you can still log in, run `SELECT CURRENT_REGION();` [7]. If you cannot, look at the address you connect to; older addresses carry the region in them. Write the result where the on-call person finds it, together with the cloud (AWS, Azure or GCP). The status page groups everything under names such as *Azure - East US 2 (Virginia)*, and a fault in Virginia on Azure says nothing about Virginia on AWS.

## The query does not finish {#stuck}

Most "Snowflake is hanging" messages end here, and none of the following is an outage.

| What you see | Probable reason | What to look at |
|---|---|---|
| The query waits and never starts | The warehouse is full and new statements queue | Queue and running queries of this warehouse |
| It runs for two days and stops | The default limit for one statement is 172,800 seconds [1] | `STATEMENT_TIMEOUT_IN_SECONDS` |
| Several warehouses stop at the same minute | A resource monitor has reached its credit limit | Whether it was set to suspend at once, which also cancels running statements [2] |
| Small results arrive, large ones do not | Your proxy or firewall blocks the storage addresses | Everything over about 100 KB comes from there [3] |
| Certificate or OCSP errors | Port 80 is closed, or somebody opens the encrypted traffic on the way | Your network team [3] |

The fourth line deserves attention, because it looks so convincing. Logging in works, `SELECT 1` works, only the real report fails. That is nearly always your own network.

A useful check from the other side: open the web interface, Snowsight, on a phone without the company network. If the same query runs there, stop reading status pages.

## Snowsight is not Snowflake {#snowsight}

The interface and the database can fail separately. On 15 June 2026 people in the regions concerned could not work in Snowsight; the entry was rated critical and stayed open for 30 hours. It concerned the web interface. A program with its own driver connects without it.

In the 50 newest incidents the part called *Applications* appears 27 times, tables and databases 19 times, warehouses 15 times. If the browser is blank, try the command line or your BI tool before you call the whole team together.

## Keeping the work going {#meanwhile}

1. **Stop the schedule, not only the job.** Forty tasks that start again at the same moment make the first minutes after an outage worse than the outage.
2. **Do not enlarge the warehouse blindly.** If the storage behind it is disturbed, a bigger warehouse costs more and is not faster.
3. **Use what is already calculated.** Results of a query are kept for 24 hours and can be returned without running it again, if the text of the query is exactly the same and the data has not changed [4].
4. **Leave the files where they are.** Snowpipe remembers for 14 days which files it has loaded, by path and name. A file with a known name is skipped even if its content is new, and that includes files that failed the first time [5]. So never "repair" a load by overwriting the same file name.
5. **Write loads so that they may run twice.** Then "did it arrive?" is no longer a frightening question.

For companies that cannot wait there is a second account in another region. Data is copied there regularly, and *Client Redirect* points the same address at the other account when an administrator promotes it [6]. Switching over a whole account needs the edition Business Critical or higher [8]. It is not a button for the day of the outage: whoever has not practised it should not press it for the first time at three in the morning.

## Who was to blame? {#cause}

Read the long text of an entry and one phrase returns again and again: a third-party cloud platform. On 13 December 2026 a storage fault at Microsoft's Azure slowed or stopped queries in several regions; most had recovered after five hours, the last after seven. On 21 November people in the affected regions could not sign in at all, again because of a cloud provider. If your account is on Azure or AWS, their status pages belong in the same bookmark folder.

## Snowflake outages: 200 days, fifty numbers {#history}

Snowflake gives its incidents numbers instead of names, INC20000401 for example. You cannot guess from the title what happened; you have to open it. In exchange the reports are among the most thorough we read: every one of the 50 newest entries, back to 8 June 2026, ends with a finished investigation [9].

The middle duration was just under two hours, seven were over within one hour. The severity is high: 22 critical and 11 major. That fits the way it counts, by region: critical for one city, invisible for the rest.

The longest entry is a special case and a lesson. From 28 August to 12 November one region did not have enough computing power, because the cloud provider could not deliver. Warehouses started late or not at all in busy hours. It was rated "minor" and lasted 76 days. No alarm goes off for such a thing. If your jobs become slower week after week, look for an old open entry and not for a new one.
