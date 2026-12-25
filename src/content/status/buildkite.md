@read 2026-12-25
@1 Buildkite Docs: The agent | https://buildkite.com/docs/agent
@2 Buildkite Docs: Retrying jobs | https://buildkite.com/docs/pipelines/configure/retry
@3 Buildkite Docs: REST API rate limits | https://buildkite.com/docs/apis/rest-api/rate-limits
@4 Buildkite status page | https://www.buildkitestatus.com/
@5 Buildkite incident feed (JSON) | https://www.buildkitestatus.com/api/v2/incidents.json

Buildkite is split in two, and an outage usually hits only one half. The control room, with the web page, the queue and the interface, belongs to Buildkite. The machines that do the work often belong to you. A build that does not move is therefore a question with two addressees.

## Who has the ball? {#whose}

Look at the job that hangs, and at the word beside it.

| The job says | Then |
|---|---|
| waiting for an agent, and your agents are busy | you need more machines, nothing is broken |
| waiting for an agent, and your agents are idle | the queue at Buildkite, or a wrong tag in the pipeline |
| running, but the log stands still | your machine, or the way from it to Buildkite |
| finished long ago, but GitHub still shows yellow | the notification is late |
| there is no build at all after a push | the message from GitHub did not arrive |

The fourth row is the nicest kind of outage: the work is done, only the postman is slow. "Delayed notifications" is a title that returns in the list again and again. Look at the result in Buildkite itself, and merge if your rules allow it.

## The agent and its line home {#agent}

An agent fetches its work. It asks Buildkite's *Agent API* by HTTPS whether there is something to do, so nobody has to open your firewall for it [1]. While a job runs, it sends the output back piece by piece and at the end the result.

This explains why the Agent API is the line on the status page [4] that counts. It is named 15 times in the 50 entries that we read, more often than any other. If it is disturbed, no new job starts, although your machines are bored.

Do not restart agents in the middle of the trouble. Whatever they are working on at this moment would be lost, and many machines that all report at once do not make the recovery easier.

There is one exception, and Buildkite named it itself: on 25 August 2026 a faulty change threw some agents off the line. It was withdrawn after five minutes, but a part of the agents did not come back on their own. The advice was to restart the service. So **after** the all-clear compare the number of connected agents with the number you should have.

## Exit code −1: nobody's bug {#lost}

If a job ends with −1, your test has not failed. Buildkite uses this value when it has lost contact with the agent [2]. The machine was switched off, ran out of memory, or the line was broken.

You can have such jobs repeated by themselves, and only such:

`retry: automatic: - exit_status: -1, limit: 2`

Do not do this for every failure. A repetition for all codes hides tests that fail now and then, and doubles the load during an outage. For deployments the documentation shows the opposite setting, too: no manual repetition, with a reason beside it [2].

## Machines from Buildkite {#hosted}

If you use *hosted agents*, both halves belong to Buildkite, and you have less to repair and more to wait for. Nine entries concern them: slow starts, macOS machines that did not begin, slow fetching of the code.

A small emergency plan helps here. Keep one agent of your own ready, on any computer in the office, with a queue called for instance `emergency`. It costs nothing as long as it sleeps, and the urgent repair of your shop can be built on it.

## Too many questions {#limits}

Not each 429 is an outage. By default the REST interface allows 200 requests a minute for a whole organisation and 50 for one person [3]. A dashboard on the wall that looks up every build every few seconds uses this up all alone, and then the deployment script gets the refusal. The answer has two kinds of headers, `RateLimit-…` for the organisation and `RateLimit-User-…` for you; look at which one has reached zero.

## Deploying without Buildkite {#meanwhile}

1. Is it really urgent? Most changes can wait an hour, and the outages here are short.
2. If yes: does a description exist of how to do it by hand? If not, write it next week, not now.
3. Two people do it together. One types, the other reads along. The safeguards of the pipeline are missing, and four eyes replace them.
4. Build from a commit that was tested, never from the state on somebody's laptop.
5. When everything runs again, let the pipeline go over the same commit once more.

Do not push the same commit five times to "wake it up". Each push may be processed in the end, and then five builds compete with each other.

## Buildkite outages: busy autumn, short faults {#history}

Fifty entries since 31 May 2026 is a lot [5]: ten each in August, September, October and November, and only five before that. The page is very open about small things, though. One entry only says that a great failure at Amazon had *no* effect on customers. Half of the finished ones were over within an hour, and none was marked as critical.

The day that stands out is 9 September. The website, the interfaces and the queue were disturbed in two waves of 38 and 26 minutes. Buildkite explained it with an automatic enlargement that worked against itself: more machines opened more connections than a central store could bear.

An entry can also bring homework. In October a foreign certificate authority had lost keys, and Buildkite published new versions of its agent that no longer trust it. If your agents are older than v4.7.0 or v3.138.2, an update is due.
