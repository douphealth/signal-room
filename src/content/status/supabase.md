@read 2026-12-25
@1 Supabase Docs: Project pausing | https://supabase.com/docs/guides/platform/free-project-pausing
@2 Supabase Docs: PostgREST error codes | https://supabase.com/docs/guides/api/rest/postgrest-error-codes
@3 Supabase Docs: Edge Function status codes | https://supabase.com/docs/guides/functions/status-codes
@4 Supabase Docs: Edge Function limits | https://supabase.com/docs/guides/functions/limits
@5 Supabase Docs: Connect to your database | https://supabase.com/docs/guides/database/connecting-to-postgres
@6 Supabase Docs: Backups | https://supabase.com/docs/guides/platform/backups
@7 Supabase incident feed (JSON) | https://status.supabase.com/api/v2/incidents.json

A Supabase project that no longer answers has three usual explanations: it was paused, it ran into one of its own limits, or its region has a problem. The first two are far more common for small projects, and neither shows up on a status page.

## Paused, not down {#paused}

On the Free plan, Supabase pauses projects with little database activity over seven days. The owner gets a mail about a week before and another one when it has happened [1]. If a hobby project is dead after a holiday, look there first. In the dashboard, "Resume project" brings it back with its data, for up to one year after the pause. Paid projects are never paused for being quiet.

## What the error code says {#errors}

The data API passes on codes from the database. Supabase singles out four of them which, when they appear in large numbers, point to the machine and not to your queries [2]:

| Code | In plain words | What to do |
|---|---|---|
| `25006` | The database is read-only because its disk allowance is used up | Free some space or enlarge the disk |
| `53100` | The disk is completely full | The same, now |
| `53300` | Too many open connections | Use the pooler, close idle clients |
| `57P03` | The database is starting, restarting or failing over | Wait a minute, then look at the status |

And the codes that start with PGRST:

- `PGRST000` to `PGRST002` (503): the API layer cannot reach the database. If you changed nothing, this is the best candidate for a real fault.
- `PGRST003` (504): all connections of the API layer were busy. A slow query is a frequent reason.
- `PGRST301` (401): the login token is broken or expired. Yours.
- `PGRST202` (404): the function is not known, or the API still has an old picture of it. Yours.

"Connection refused" on the direct database address looks dramatic, but Supabase says it is usually a ban of your IP address and not an outage [5]. A script with a wrong password can cause that.

## Edge Functions speak their own numbers {#functions}

A 503 usually means a site is overloaded. For a Supabase function it means something else: the function did not **start** (`BOOT_ERROR`), mostly because of a syntax error or a missing import. A 500 is an exception nobody caught. A **546** is Supabase's own invention: the function used more memory or processor time than allowed [3].

The allowance is 256 MB of memory. A worker may live 150 seconds on Free and 400 seconds on the paid plans [4]. If a function dies after the same time on every run, you have found a limit, not an outage.

## Check your region, not the headline {#region}

Supabase's status page has 189 parts, because most products are listed once per region. The overall colour is therefore of little use. You find your region in the project settings, for example `eu-central-1`. Look for that name on the official page. And keep apart what is broken:

1. The **dashboard** is down, your app works: leave it alone. Do not restart the project "to be safe".
2. Your app cannot log people in, but reads data: that is Auth.
3. Nothing in one region answers: that is the kind of fault nothing in your code can repair.

## Before the next one {#prepare}

- **Backups.** Pro keeps 7 days of daily backups, Team 14, Enterprise up to 30. With point-in-time recovery you lose two minutes at worst. Free has none that you could restore yourself, which is why Supabase advises exporting the data regularly [6].
- **Connections.** Serverless functions should use the pooler in transaction mode, on port 6543 [5]. Many `53300` errors end there.
- **Reads without the database.** Keep the last good answer of your most important query in a file or a cache. During a failover, an old list is better than an empty page.

## 25 incidents, read closely {#history}

Supabase's feed reached back 51 days on 25 December 2026, to 4 November [7]. It moves slowly: the middle duration was 3 hours and 4 minutes, and only 2 of 21 finished incidents were over within an hour. Part of the reason is what is counted. Delayed project operations, preview branches that hang, late restores: such things are open for long while running databases feel nothing.

Two were rated "major", both on 17 December: the dashboard could not be reached for 1 hour and 32 minutes, and operations on projects in the EU took almost nine hours to return to normal.

One entry shows how to use such a list. "API endpoint degradation observed Nov 13-16" was published on 23 November, a week later. If you had strange errors in a certain week, come back some days afterwards. The explanation sometimes arrives late.
