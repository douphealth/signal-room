@read 2026-12-25
@1 Network, proxy, and remote connections (docs) | https://docs.grok.com/build/agents-window/help/troubleshooting/network
@2 cursor.com, front page with the news of 14 August 2026 | https://cursor.com/
@3 Cursor status page | https://status.cursor.com/
@4 Cursor incident feed (JSON) | https://status.cursor.com/api/v2/incidents.json

Cursor is an editor with several online services attached. The editor on your disk nearly always runs. What fails are the answers of the models, the completion while you type, or the agents that work on a server. So your code is safe, and you can go on typing.

## A word about the names {#names}

Cursor is now a part of SpaceX, as the company announced on 14 August 2026 [2], and its documentation now calls the product Grok Build. The status page mixes both: "IDE" is the editor, "Grok Build: Cloud Agents" are the agents on a server, "Grok Bot" is a separate assistant. If you use the editor only, an incident of Grok Bot is not your concern, even if it colours the whole page.

## Which part is it? {#symptoms}

| What fails | Part | What still works |
|---|---|---|
| Grey suggestions while typing | IDE (Tab) | Chat and agent, often |
| Chat answers with an error for **one** model | Third-party Model Providers | All other models |
| Chat fails for **every** model | IDE | Editing, terminal, Git |
| Agents on the web stay on "Loading…" | Cloud Agents, or your network | The desktop app |
| Reviews of pull requests do not come | Review Agents | The pull request itself |

Row two is the cheapest repair there is: choose another model. The makers of the models have outages of their own, and the pages for the [OpenAI API](/status/openai-api) and [Claude](/status/claude) show them.

Not sure which row is yours? Three attempts settle it within a minute. Write half a line and see whether a suggestion appears. Ask the chat for a single word with your usual model, then for the same word with one from another maker. Finally do both again over the hotspot of your phone. Whatever changes between two attempts is the culprit, and if nothing changes, close the panel and go on by hand.

## Office network, VPN, remote server {#network}

If it works at home and not in the office, you do not need the status page. The documentation describes these cases [1]:

- **A built-in test.** In the settings under "Network" there is "Run Diagnostic". It checks the connection to all servers and names the one that fails.
- **HTTP/2 is blocked.** Answers are streamed over HTTP/2, and some company proxies, Zscaler for example, do not let it through. Set "HTTP Compatibility Mode" to HTTP/1.1 and restart.
- **Agents hang on "Loading…" in the browser**, but open in the desktop app: a security gateway inspects the stream like a download and holds it until the end. The administrator has to exempt `cursor.com` and `*.cursor.com`.
- **Over SSH:** requests to the models leave from your own computer, not from the remote one. So the internet connection of the server does not matter; its memory does. If the connection drops often, set `ServerAliveInterval 60` and `ServerAliveCountMax 3` in the SSH settings.

## Coding on during an outage {#meanwhile}

- **Commit before every large agent run.** If the service stops in the middle, you have half a change in ten files. With a clean starting point you see exactly what is new, and one command takes it back.
- Let the agent write its plan into a file in the project first. A plan in the chat is gone with the chat; a plan in a file can be continued by any other tool, or by you.
- Keep a second way ready, such as a tool in the terminal that talks to another provider. It has to be installed and signed in *before*.
- Do not reinstall the editor. That deletes settings and does not repair a server.

## 74 days, 50 incidents {#history}

Cursor reports a lot and quickly. On 25 December 2026 the 50 newest entries covered the time since 13 October [4]. In all but three, the first note was "Investigating", so the page [3] is worth a look even in the first minutes.

You have to read the parts, though. The assistant Grok Bot alone was named in 26 of the 50. Cloud Agents had 16, the editor 14, automations 12, the makers of the models six. For somebody who only writes code in the editor, less than a third of the list matters.

The middle duration was 1 hour and 10 minutes, 22 of 48 were over within the hour. Three were "critical": 33 minutes on 27 November, when chat and agents failed, 1 hour and 21 minutes on 4 December, when the models could not be reached, and 21 minutes on 17 December, which only concerned Grok Bot. The Tab completion was gone for 24 minutes on 5 December.

So the usual fault here lasts about as long as a lunch break. A good moment to review what the agent wrote this morning.
