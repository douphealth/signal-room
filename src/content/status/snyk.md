@read 2026-12-25
@1 Snyk Docs: CLI command "test" | https://docs.snyk.io/developer-tools/snyk-cli/commands/test
@2 Snyk Docs: Regions and data residency | https://docs.snyk.io/snyk-data-and-governance/regional-hosting-and-data-residency
@3 Snyk status page | https://status.snyk.io/
@4 Snyk incident feed (JSON) | https://status.snyk.io/api/v2/incidents.json

Snyk is a gate in front of your release. When the gate jams, nobody asks at first whether Snyk is down; they ask why the build is red. The difference between "a hole was found" and "the search did not work" is a single digit.

## The digit: exit code 1 or 2 {#exit-codes}

The command-line tool ends with one of four numbers [1]:

- **0** – searched, nothing found.
- **1** – searched and found something. This is a *result*. No status page changes it.
- **2** – the search itself failed. Snyk's advice is to run the command again, with `-d` if you want to see the details.
- **3** – no project was found that can be checked. Usually the wrong folder.

Many pipelines treat every number other than 0 the same way. Then an outage at Snyk looks like a security hole, people get nervous, and somebody switches the whole check off. Separate the two: stop for 1, and for 2 repeat twice with a pause.

What should happen after the third 2 is not a technical question. Decide it *before*, with whoever answers for security: let through and check later, or stop. Both are defensible. Deciding it at five in the afternoon with a customer on the line is not.

## Are you in the right region? {#regions}

Snyk runs separate worlds. An account lives in one of them, and its data cannot be moved to another [2]. On the status page [3] the names are these:

| Name | Address of the web app |
|---|---|
| SNYK-US-01 | app.snyk.io |
| SNYK-US-02 | app.us.snyk.io |
| SNYK-EU-01 | app.eu.snyk.io |
| SNYK-AU-01 | app.au.snyk.io |
| SNYK-GOV-01 | app.snykgov.io |

Look at your address bar and you have the block. That is worth the glance: on 23 December 2026 US-02 was completely gone for 18 minutes, on Christmas Eve US-01 for 24. In both cases the other regions had nothing to do with it.

The command line is a trap of its own. Without a setting it speaks to US-01. If your account lives elsewhere, the tool must be told so [2]. Otherwise it answers that your key is invalid, and that is no outage, even if it feels like one after moving to a new build server.

## Which of the checks has stopped? {#products}

- **Open Source** examines the packages that you use. It is the most frequent name in the list, in 37 of 50 entries.
- **Code** reads your own program.
- **Container** looks into images. In October 2026 importing them was unreliable for more than three days; repeating sometimes helped.
- **IaC** checks configuration for the cloud.

If only one is disturbed, let the others go on. A pipeline with four separate steps survives that; a pipeline with one large step does not.

It can also be a single language. On 11 November projects in Go failed now and then, on 4 August tests for .NET. If your Python project runs and the Go project next to it does not, read the titles with this in mind.

## A pull request waits for a tick {#pull-requests}

Checks on pull requests need three parties: GitHub, GitLab or Bitbucket, Snyk, and the connection between them. In October connections to GitLab and to Bitbucket were each impaired for hours. Then you see "pending" without end.

Pushing an empty commit starts the check afresh as soon as the service is well. Before that it is useless. Whether the rule may be bypassed is decided by an administrator and written down in the pull request, with a reminder to check later. A note that nobody follows up is worth nothing, so put a date on it.

## What you do in the meantime {#meanwhile}

A search that is missing for an hour does not make your program less safe than it was in the morning. What matters is that it is caught up.

1. Note which versions went out without a check.
2. Do not add new packages on such a day. Changing your own code is the smaller risk.
3. After the all-clear, first check the versions that are already in the hands of customers.
4. Compare the number of findings with last week's. A sudden zero is not good news; it is a sign that something was not read.

The tools of your programming language often have a small check built in, such as `npm audit`. It does not replace Snyk, but it knows many of the published holes and it asks a different server.

## Snyk outages in autumn 2026 {#history}

Fifty entries reach back only to 10 July 2026 [4], so there have been about nine a month. October was the fullest month with 13.

The durations need explaining, or they frighten. The middle one is over five hours, and eleven are longer than a day. But Snyk leaves an entry open for observation after the repair, gladly over a whole weekend. On 23 October the tests in US-01 stood still. The message that they worked again came after 69 minutes; the entry was closed on Monday, almost three days later. So read the line with "monitoring", not the last one.

Seven out of ten are marked as minor. Only one is critical, the short total failure of US-02 just before Christmas, and it was entered after it was over.
