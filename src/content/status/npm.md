@read 2026-12-25
@1 npm Docs: Common errors | https://docs.npmjs.com/common-errors
@2 npm Docs: npm ping | https://docs.npmjs.com/cli/v11/commands/npm-ping
@3 npm Docs: npm cache | https://docs.npmjs.com/cli/v11/commands/npm-cache
@4 npm Docs: Configuration | https://docs.npmjs.com/cli/v11/using-npm/config
@5 npm Docs: npm view | https://docs.npmjs.com/cli/v11/commands/npm-view
@6 npm Docs: npm publish | https://docs.npmjs.com/cli/v11/commands/npm-publish
@7 npm incident feed (JSON) | https://status.npmjs.org/api/v2/incidents.json

`npm install` hangs or fails, and the terminal fills with red text. Real registry outages are rare: 50 incidents in two and a half years. Three short commands show whether today is one of those days.

## Three commands {#commands}

1. `npm ping` calls the registry you have set up. If it answers, the registry is reachable [2].
2. `npm config get registry` shows which registry that is. The normal address is `https://registry.npmjs.org/`. If a company address or a forgotten mirror stands there, the public status page is not about you.
3. `npm view react version` fetches a little real data [5]. If this works and your install does not, the problem is one certain package or your project.

## Red text, translated {#errors}

| In the terminal | What npm says about it [1] | Whose side |
|---|---|---|
| `http 500` from the registry | Most likely a short fault of the registry. If it stays, the package itself may be damaged | npm |
| `Unexpected token <` in JSON | You got a web page instead of data. A fault of the registry, a damaged cache, or a company proxy | Either |
| `SELF_SIGNED_CERT_IN_CHAIN` | The certificate in between is not trusted, often because of an old npm version or a network that inspects traffic | Yours |
| `ENOSPC` | The disk is full, or you may not write there | Yours |
| `404 Not Found` | The package or version does not exist, or you may not see it | Yours |
| `EACCES` | Missing rights on a folder | Yours |

Never "solve" a certificate error by switching the check off. Then npm accepts packages from anybody who sits in between.

## Installing while the registry struggles {#meanwhile}

npm already repeats a failed download twice, with a pause of ten seconds or more, and gives up a request after five minutes [4]. On a bad day you can be more patient or more modest:

- **More patient:** `npm install --fetch-retries=5`. This helps with short gaps, not with an outage of an hour.
- **From the cache first:** `npm ci --prefer-offline` takes everything it already has without asking whether something newer exists, and only fetches what is missing.
- **From the cache only:** `npm ci --offline`. Works if this machine has installed the same versions before, and fails quickly if not.

npm itself warns against relying on that cache: it gives no guarantee that something stored yesterday is still there today [3]. For a deploy that must not fail, use one of these instead:

- Keep `node_modules` of the last good build in the cache of your build system.
- Run a small registry proxy in your own network. It keeps every package that was fetched once.
- Do not build on the day of the outage at all. Deploy the finished result of the last good build.

And keep the lockfile in the repository. Without it, the first install after an outage may pick newer versions than the last one before it, and you search for the wrong fault.

## Installing and publishing are two things {#publish}

If you publish packages, look at the other half. Publishing was named in 25 of the 50 incidents, installing in 20, the website npmjs.com in 23. A failed `npm publish` is therefore a little more likely to be npm's fault than a failed install.

Do not publish again in a hurry. First ask `npm view yourpackage versions`: the version may have arrived although the command reported an error. The same version number can never be used twice, not even after the version was withdrawn [6].

## 927 days on one page {#history}

The list we read on 25 December 2026 reaches back to 11 June 2024 [7], further than most feeds with 50 entries. That makes npm one of the quieter services here: about one published incident every 19 days. Lately it has been a little livelier, with seven in the last 90 days.

The middle duration is 2 hours and 3 minutes, ten took more than four hours and none a whole day. Only one was "critical": the website could not be reached for 1 hour and 24 minutes on 27 April 2026, while installs are a separate part in the same feed. The longest was a mixture of slow installs and failed publishing in April 2025, 12 hours and 5 minutes.

Nearly every incident begins with "Investigating" in the feed; there is one exception among the fifty. So npm tends to write early, and an empty page is worth more here than with providers who report afterwards.
