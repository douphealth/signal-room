@read 2026-12-25
@1 GitHub Docs: Rate limits for the REST API | https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
@2 GitHub Docs: Troubleshooting the REST API | https://docs.github.com/en/rest/using-the-rest-api/troubleshooting-the-rest-api
@3 GitHub Docs: Actions limits | https://docs.github.com/en/actions/reference/limits
@4 GitHub Docs: Handling failed webhook deliveries | https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries
@5 GitHub Docs: SSH over the HTTPS port | https://docs.github.com/en/authentication/troubleshooting-ssh/using-ssh-over-the-https-port
@6 GitHub Docs: Troubleshooting connectivity problems | https://docs.github.com/en/get-started/using-github/troubleshooting-connectivity-problems
@7 GitHub Online Services SLA | https://github.com/customer-terms/github-online-services-sla
@8 GitHub Status and its API | https://www.githubstatus.com/api
@9 GitHub incident feed (JSON) | https://www.githubstatus.com/api/v2/incidents.json

"GitHub is down" is nearly always one part of GitHub. A push can work while pull requests do not load, and Actions can stand still while the website is quick. So the useful question is which part you need right now.

## What breaks what {#parts-map}

| When this part fails | You notice | This usually still works |
|---|---|---|
| Git Operations | `git push`, `pull` and `clone` fail or hang | Your local repository: commit, branch, merge |
| Actions | Jobs stay queued, checks never report | Pushing and reviewing |
| Webhooks | Other tools do not hear about pushes: no deploy, no build | Everything on GitHub itself |
| API Requests | `gh`, bots and dashboards fail | The website, mostly |
| Pull Requests, Issues | Pages do not load or show old data | Git, so you can still merge by hand |
| Packages | Images and packages cannot be fetched, builds stop | The code |
| Copilot | No suggestions, chat errors | All of the rest |

Webhooks deserve a second look, because they fail without a sound. GitHub counts a delivery as failed when your server needs more than 10 seconds, and it does **not** send it again by itself [4]. After a webhook incident you have to redeliver by hand or by script, otherwise the missing build stays missing.

## Rate limit or outage? {#limits}

The API answers both 403 and 429 when you are over a limit [2]. The headers settle it: `x-ratelimit-remaining: 0` means the hour is used up, and `x-ratelimit-reset` says when it ends.

| Who asks | Requests per hour |
|---|---|
| Nobody signed in (counted per IP address) | 60 |
| A person's token | 5,000 |
| `GITHUB_TOKEN` inside a workflow | 1,000 per repository |

A second set of limits looks at speed: no more than 100 requests at the same time, 900 points a minute for REST, and in general 80 new pieces of content a minute [1]. If there is no `retry-after` header, wait at least a minute. GitHub warns that going on while limited can get an integration banned.

Two more codes mislead people. A **404** on a repository you know exists means your token may not see it; GitHub does not want to confirm that private things exist. A **server error after ten seconds** is a timeout: GitHub cuts any API request that takes longer, so ask for fewer items per page before you call it an outage [2].

## Actions: queue, limit or fault {#actions-checks}

Before you blame GitHub, count your jobs. The Free plan runs 20 jobs at a time, Pro 40, Team 60; for macOS it is 5 on all three [3]. The twenty-first job waits, and that looks exactly like an incident. A job ends after 6 hours on GitHub's own runners. If your queue is empty of your own work and still nothing starts, it is probably them.

## Ways around it {#meanwhile}

- **Git over SSH hangs, the website is fine:** use port 443. The host is `ssh.github.com`, for example `git clone ssh://git@ssh.github.com:443/OWNER/REPO.git` [5].
- **Cloning over HTTPS fails:** try SSH, or the other way round. GitHub itself suggests the switch when a connection is poor [6].
- **Actions is down and the fix must go out:** run the same script from your machine. This only works if the deploy lives in a script and not in the workflow file, so move it there on a quiet day.
- **You need the code itself:** a clone of a colleague is a full copy. `git pull` from their machine is not elegant, but it works without GitHub.
- **Only you are affected:** try GitHub's own test page, linked at the end of its connectivity guide [6].

GitHub promises 99.9 percent per calendar quarter for the services in its agreement, counted for each service alone. A credit is not automatic: it has to be asked for in writing within 30 days after the quarter ends [7].

## 56 days in numbers {#history}

GitHub's feed holds 50 incidents [9], and on 25 December 2026 those 50 covered only 56 days. Actions was named in 17 of them, webhooks in 10, the models behind Copilot in 9, pull requests and Pages in 7 each, Git itself in just 4. If you want to protect one thing, protect your build and deploy, not your source.

They are short: the middle value is 54 minutes, 27 of 48 were closed within an hour and none took longer than 4 hours and 27 minutes. Ten were rated "critical", which sounds worse than it was; one of these ended after 13 minutes. In 16 entries no part was named, so the picture is not complete. On 16 December the cause was not GitHub at all, but an outage at Docker.

GitHub opens its data to everyone and lets you subscribe by mail, text message, Slack or webhook [8].
