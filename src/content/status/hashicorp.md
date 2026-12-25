@read 2026-12-25
@1 Terraform Docs: CLI configuration file | https://developer.hashicorp.com/terraform/cli/config/config-file
@2 Terraform Docs: force-unlock | https://developer.hashicorp.com/terraform/cli/commands/force-unlock
@3 HCP Terraform Docs: Remote operations | https://developer.hashicorp.com/terraform/cloud-docs/workspaces/run/remote-operations
@4 HCP Terraform Docs: State | https://developer.hashicorp.com/terraform/cloud-docs/workspaces/state
@5 HashiCorp status page | https://status.hashicorp.com/
@6 HashiCorp incident feed (JSON) | https://status.hashicorp.com/api/v2/incidents.json

"HashiCorp is down" almost always means one of two things: `terraform init` cannot load anything, or HCP Terraform, formerly Terraform Cloud, does not run your plans. Vault, Consul or Nomad on your own machines do not depend on HashiCorp's servers. If those stand still, the reason is in your house.

## December 2026: read this before you search further {#december}

HCP Terraform was not merely slow this month, it was **switched off on purpose for more than five days**. On 9 December HashiCorp reported unauthorised access and suspended the service. In the early hours of 15 December (UTC) it was available again.

Three consequences last, and they look like faults:

- **Your runs stop before applying.** HashiCorp turned off automatic applying for all workspaces. You have to turn it on again yourself, workspace by workspace, when you are ready.
- **A connection may ask for a new login.** HashiCorp replaced its own credentials in the environment, among them those related to source control.
- **Old log entries disappear.** For the Standard and Premium plans the audit logs back to 26 November were kept longer, but only until 28 December. If you want to examine them, fetch them in time.

According to HashiCorp's closing report of 17 December no evidence was found that customer data was read through a break-in into the platform. For a small number of organisations it saw possible misuse of their own API tokens, and it informed them directly. The published programs were checked and found to be genuine. We only repeat what the company says there [6], and the notice was still being updated when we read it: its state was "monitoring". If you received such a message, follow it and not a website.

## `terraform init` fails {#init}

Init fetches from two places. The *registry* says which versions exist, and the *releases* server delivers HashiCorp's own files. Both have been disturbed within three months: the releases on 26 September for almost an hour, the registry on 10 December for about three.

| Message | Meaning |
|---|---|
| 502, 503, 504 | the other side; wait and repeat |
| 429 | too many requests from your address, common with shared build servers |
| 404 for a provider that exists | a typing error in the source, or a disturbed registry |
| "checksum does not match" | **do not repeat blindly**, find out why |

The best protection takes one line in the configuration of the command line. With `plugin_cache_dir` Terraform keeps downloaded providers in a folder and does not load them each time [1]. For whole teams there is the *filesystem mirror*: a folder or share from which the providers are installed, without asking the registry [1].

On a computer where the project has already run, `terraform plan` often still works, because the providers lie in the project folder. So do not delete `.terraform` in order to "clean up". That is the most common way of turning a small problem into a standstill.

## A run hangs in HCP Terraform {#runs}

HCP Terraform executes your plans on machines of its own [3]. If a run waits, find out at which stage:

- *Waiting for a worker*: either many runs of your own are queued, or HashiCorp is slow, as on 17 November.
- *Fetching the code*: the connection to GitHub or GitLab is disturbed. On 22 October it first looked like GitHub's fault; in the end it was a faulty version of HashiCorp's own agent.
- *Applying broke off*: now it is getting serious. Read the next section and do not press "run" again.

## The state is locked {#lock}

So that two people do not change the same thing at the same time, Terraform locks the state during a run. If the run dies, the lock can remain.

There is a command for this, `terraform force-unlock`. It changes nothing in your infrastructure, it only removes the lock [2]. That is why it is dangerous all the same: if the other run is *still alive*, two will write at once.

1. Ask in the team who was last at work.
2. Look in the web interface whether a run is still active there.
3. Only when both are ruled out, remove the lock, with the number shown in the message.
4. Then `terraform plan`, not `apply`. Compare what exists with what the state believes.

HCP Terraform keeps earlier versions of the state [4]. Nevertheless put a copy of the important ones somewhere else, encrypted, because a state can contain passwords.

## When production has to be changed today {#urgent}

Make the change by hand in the console of your cloud provider, if it cannot wait. That is allowed, and it is better than a clumsy workaround. But write down each click with the time. Afterwards you bring the change into the code and check with a plan that Terraform wants to change nothing any more.

Nothing that is running stops because Terraform is away. Servers, databases and networks live on without it. This is the sentence that calms the person beside you.

## Reading the HashiCorp status page {#history}

HashiCorp's feed shows only the newest 25 entries, and in December it reaches back no further than 16 September [6]. The page has 62 lines without groups, many of them only regions of Amazon and Azure [5]. The entries themselves do not name any of these lines. So read the title; "HCP Terraform" or "app.terraform.io" is what most people need.

Half of the finished ones took just under three hours. Without the December suspension there remain about ten that concerned HCP Terraform directly, among them two critical ones: 404 errors on 23 September and high error rates on 18 November.

One entry on 20 November was no fault but a farewell: new accounts with e-mail and password are no longer possible. New users sign in with an IBMid or with GitHub.
