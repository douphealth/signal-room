@read 2026-12-25
@1 DigitalOcean Docs: Recovery Console | https://docs.digitalocean.com/products/droplets/how-to/recovery/recovery-console/
@2 DigitalOcean Docs: App Platform limits | https://docs.digitalocean.com/products/app-platform/details/limits/
@3 DigitalOcean Docs: Manage App Platform deployments | https://docs.digitalocean.com/products/app-platform/how-to/manage-deployments/
@4 DigitalOcean Docs: Regional availability | https://docs.digitalocean.com/platform/regional-availability/
@5 DigitalOcean incident feed (JSON) | https://status.digitalocean.com/api/v2/incidents.json
@6 DigitalOcean Docs: API reference | https://docs.digitalocean.com/reference/api/reference/

DigitalOcean lists 277 parts on its status page: nearly every product once for every data centre. A yellow dot for Kubernetes in New York says nothing about your Droplet in Amsterdam. This page shows how to find your own line and what to do when a server is silent.

## Find your data centre first {#region}

You need two words: the product and the short name of the data centre, such as `nyc3`, `ams3` or `sfo3`. The short name stands next to every Droplet, database and cluster in the control panel. DigitalOcean's table shows which product exists where [4]. This matters because old data centres do not offer everything, and a missing option in the panel is then not a fault.

The part called "Global" for a product means all locations, or the machinery behind them: creating, resizing, deleting. When "Global" is yellow, running servers are usually fine and only changes are affected.

## My Droplet does not answer {#droplet}

1. **Ping and SSH both fail.** Open the Recovery Console in the control panel. It works independently of the network settings of the server, as if you sat in front of it with screen and keyboard [1].
2. **You get a login there.** Then the machine is alive and the network or firewall is the trouble. Did you change a firewall rule or the network configuration last? Take it back.
3. **You see nothing, or an endless start.** Now the disk or the system is damaged, or the host has a problem. Compare with the status above before you force a restart.
4. **SSH works, the website does not.** The status page cannot help. Look at the web server and at the free disk space.

One preparation is worth doing today: the Recovery Console asks for a **password** and does not accept SSH keys [1]. If you only use keys and never set a password for a user with admin rights, you stand in front of a locked door exactly when you need it.

## App Platform has its own rules {#app-platform}

Many "outages" of apps are one of these limits [2]:

- Each container has 4 GiB of disk, and it is not permanent. When it is full, the container counts as unhealthy and is replaced, together with every file your app has saved there.
- A build ends after one hour.
- An upload may take 600 seconds.

If a new version is broken, roll back: App Platform lets you return to any of the ten most recent successful deployments, as long as region and database are the same [3]. That is quicker than finding the bug under pressure.

## Language models are a separate world {#models}

More and more people use DigitalOcean not for servers but to put questions to language models. That runs at an address of its own, `inference.do-ai.run`, and according to the documentation it is independent of the main interface at `api.digitalocean.com` [6]. So one can fail while the other works. If your app gets no answers from a model, do not restart its server; look for the line with "Inference" in it, and let the app say in the meantime that this one function is resting.

## If the fault is theirs {#meanwhile}

- Do **not** delete and recreate a server in the affected data centre. Creating is often the very thing that fails, and you give up the IP address.
- Restore a snapshot or backup in a second location instead, and move the DNS record. Try this once in a quiet week, and write down how long it takes.
- Set the lifetime of that DNS record to a few minutes now. During an incident it is too late.
- If the control panel is unreachable, the API is listed as a separate part and may still answer. On 24 August both were down together for a day, so this is a hope and not a plan.

## What 227 days show {#history}

The feed held 50 incidents on 25 December 2026, back to 12 May [5]. They last long compared with other hosts on this board: the middle value is 2 hours and 53 minutes, only 10 of 50 were over within one hour, and 21 took more than four.

Kubernetes and the new AI products lead the list with six entries each, followed by managed databases with five. Droplets hardly appear: the worldwide entry for them was named twice in seven months. If you want the quietest product here, it is the oldest one.

Three dates explain the word "critical". On 19 August the location MKC1 was out for 8 hours and 25 minutes. On 24 August the control panel and the API failed for a little more than 25 hours. And on 27 October, managing Kubernetes clusters did not work for 3 hours and 40 minutes, rated "major". In two of these three cases, servers that already ran were not the subject at all. It was the ability to change something that was missing.
