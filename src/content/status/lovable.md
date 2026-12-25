@read 2026-12-25
@1 Lovable Docs: Publish your project | https://docs.lovable.dev/features/publish
@2 Lovable Docs: Built-in backend | https://docs.lovable.dev/features/cloud
@3 Lovable Docs: Sync with GitHub | https://docs.lovable.dev/integrations/github
@4 Lovable Docs: Project chat | https://docs.lovable.dev/features/projects/chat
@5 Lovable status page | https://status.lovable.dev/
@6 Lovable incident feed (JSON) | https://status.lovable.dev/api/v2/incidents.json

Is Lovable down? Two very different things can be meant by that: you cannot *build*, or the app you have built no longer *runs*. In the first case you lose time. In the second your own users lose patience. Check the second one first.

## Is your published app alive? {#published}

Open its address on a phone, outside your own Wi-Fi.

- **The page appears and data loads.** Everything is well for your visitors. Lovable publishes a copy of your project, and this copy stays as it is until you publish again [1]. A broken chat does not touch it.
- **The page appears, but nobody can sign in and lists stay empty.** The surface stands, the backend behind it does not answer. On 2 November 2026 that was the case for some apps for about an hour. On the status page look for "Built-in backend".
- **Nothing appears.** Test the free lovable address as well as your own domain. If only your domain fails, the fault is in the domain. "Custom domains" is a line of its own.

On 3 December 2026 both halves were hit: the editor, the login and also published apps, 17 minutes in all. This is rare in the list, and it was the shortest of the serious ones.

## The chat gives no answer {#chat}

Do not send the same message five times. Every one that arrives after all is worked on, may change your code and may cost credits. Do this instead:

1. Copy your instruction into a note. Long ones are the real loss when a page reloads.
2. Wait two minutes and reload *once*. Look whether the change is there in spite of the error message.
3. Send a tiny request, for example a different button text. If that works, the service is fine, and your large task was too large.
4. If the tiny one fails too, open the status page and look for the line "Chat" [5].

When the answers come but get worse each time, that is not an outage. Go back to the last version that worked, by undoing the change in the chat [4], and describe the task in smaller pieces.

## Your change is not visible to others {#unpublished}

This is the most common false alarm. The preview shows the new state, the live page the old one. It is meant to be so: only another click on Publish brings the change to the visitors [1].

There is a detail that surprises people. If you accept a *draft*, changes to the database and the functions of the backend take effect at once in the live app, whereas the pages wait for the next publishing [1]. For a short time an old surface can then meet a new database. During a disturbance, therefore, do not accept drafts that change tables.

## Does the code belong to you if Lovable is away? {#github}

Only if you have connected it beforehand. The connection to GitHub works in both directions and gives you a full copy outside Lovable [3]. With it you can read, change and even run the project elsewhere during an outage. Three things you should know:

- When you connect it, a new repository is created. An existing one cannot be attached.
- Only one branch at a time is kept in step.
- If both sides were changed at the same moment, Lovable puts its own version on a separate branch called `lovable-sync`, instead of overwriting something. After an outage look there, if something seems to be missing.

The sync can itself be the patient. On 21 October 2026 it lagged for a good two hours, because a provider had trouble. In the same hour our entry for [GitHub](/status/github) is worth a look.

Data is not code. Tables, accounts of users and files lie in the backend and not in the repository. Export the database from time to time. The region in which it lies is chosen at the beginning and cannot be changed later [2].

## Whose fault is it? {#blame}

| Observation | Probably |
|---|---|
| Your new feature fails, the old ones run | your project |
| Login with Apple or Google fails, with e-mail it works | the sign-in provider, or its connection to Lovable |
| Pictures cannot be generated, text can | a supplier of the AI |
| A `.shop` address is dead, a `.com` one lives | the registry of the ending; this really happened on 24 September 2026 |
| New projects cannot be created, old ones open | capacity at Lovable or a supplier |

Lovable stands on the shoulders of others, and it says so quite openly in its entries. "One of our providers" occurs there more than once.

## If your customers are waiting {#meanwhile}

Prepare one page that does not depend on Lovable: your logo, one sentence, a mail address. It can lie at any simple host. In an emergency you point your domain to it or send the link. For an app that earns money this is an hour well spent.

Tell your users what still works. "You can read your data, saving will be possible again later" calms people more than "We are working on it".

## Lovable outages: three months in the list {#history}

Lovable's feed gives us only the last 25 entries, and they reach back no further than 24 September 2026 [6]. That is one every four days, a lot, but most are small: 18 were rated as minor. Half were finished within an hour, and none took longer than five hours.

Setting up new databases and backends is a weak point; it is the subject of four entries. In December domains stood in the foreground, with two of four. The entries do not name parts, so the lamps above this text tell you more about the moment and the titles more about the reason.
