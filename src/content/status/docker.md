@read 2026-12-25
@1 Docker Docs: Pull usage and limits | https://docs.docker.com/docker-hub/usage/pulls/
@2 Docker Docs: Docker Hub usage | https://docs.docker.com/docker-hub/usage/
@3 Docker Docs: Troubleshoot Docker Hub | https://docs.docker.com/docker-hub/troubleshoot/
@4 Docker Docs: Mirror the Docker Hub library | https://docs.docker.com/docker-hub/image-library/mirror/
@5 Docker Docs: docker image save | https://docs.docker.com/reference/cli/docker/image/save/
@6 Docker incident feed (JSON) | https://www.dockerstatus.com/api/v2/incidents.json

When `docker pull` fails, Docker Hub is up in most cases and you have run into its pull limit. The two look alike in a build log, but the number tells them apart: **429** is the limit, **500** is Docker.

## The pull limit in short {#limit}

| Who pulls | Images in 6 hours |
|---|---|
| Not signed in | 100, shared by everyone behind the same IPv4 address |
| Signed in with a free Personal account | 200 |
| Signed in with Pro, Team or Business | No fixed limit |

Source: [1]. The word "shared" causes most of the confusion. An office, a school or a build service with one public address uses the 100 together, and the person who meets the wall has perhaps pulled a single image. An image for two processor types counts as two pulls when you fetch both.

There is a second, separate barrier against abuse. It counts every request to Docker Hub, web pages included, and lies in the order of thousands of requests a minute [2]. A build script without a pause between its attempts can reach it.

## How many pulls are left? {#remaining}

You can ask without using one up. Docker keeps a test image for this purpose, and a request for its headers only does not count as a pull [1]:

1. Fetch a token: `curl "https://auth.docker.io/token?service=registry.docker.io&scope=repository:ratelimitpreview/test:pull"`
2. Ask for the headers of `https://registry-1.docker.io/v2/ratelimitpreview/test/manifests/latest` with that token.
3. Read `ratelimit-remaining`. The answer `20;w=21600` means: 20 left in a window of 21,600 seconds, which is six hours.

If `docker-ratelimit-source` shows an address instead of an account, the machine is not signed in, whatever you believed. In build systems this is the quickest way to find a login that silently failed.

## Sorting the error {#errors}

- **"You have reached your pull rate limit"**: sign in. That alone doubles the allowance, and it is yours alone.
- **"Unexpected status code 500"**: Docker names one possible cause for this, a temporary fault of Docker Hub [3]. Wait and check the status.
- **The image or tag is "not found"**: it does not exist or was removed. No status page will help.
- **Access is "denied"** when pushing: wrong account or missing rights.
- Pull works, push does not, or the other way round: that can be a real partial fault. Docker lists signing in, the registry and the website as separate parts.

## Building without Docker Hub {#meanwhile}

1. **Look at what you already have.** `docker images` often shows the base image from last week. A build only asks the registry again if you force it to.
2. **Carry it over.** `docker save` writes an image into a file, `docker load` reads it on another machine [5]. For one server in need this is faster than any repair.
3. **Run a mirror.** Docker's own registry program can work as a pull-through cache: the first machine fetches an image, the others get it from your network [4]. It saves pulls every day and carries you through an outage.
4. **Copy base images to a second registry** and name them there in your build file. Then Docker Hub is a source for updates and no longer a condition for every deploy.
5. **Pin versions.** With a fixed version, or better a digest, the copy on your disk is certain to be the right one. `latest` always raises the question whether something newer exists.

## What the feed reveals, and where it misleads {#history}

Docker's feed held 25 entries on 25 December 2026 [6]. Whoever only looks at the dates sees a terrible 24 August with 19 incidents. That day never happened: older incidents were entered afterwards, all at once. The messages inside them carry the true times, and by those the list reaches back to November 2025. Half of the 25 were over within an hour and a half, and three took longer than a day.

The four newest are worth knowing: sandboxes in the cloud could not be created for two and a half days from 19 December, signing in was slow for an hour and a half on the 11th, and the website hub.docker.com loaded badly for nine hours on the 10th. On 21 October Docker Hub itself was slow and at times unreachable for 1 hour and 26 minutes.

Others feel it as well: GitHub reported trouble on 16 December and named an outage at Docker as the reason. If your [GitHub](/status/github) jobs fail while loading an image, check here first.
