@read 2026-12-25
@1 OpenAI Help: Troubleshooting ChatGPT error messages | https://help.openai.com/en/articles/7996703-troubleshooting-chatgpt-error-messages
@2 OpenAI Help: Network recommendations for ChatGPT | https://help.openai.com/en/articles/9247338-network-recommendations-for-chatgpt-errors-on-web-and-apps
@3 OpenAI status page | https://status.openai.com/
@4 OpenAI incident feed (JSON) | https://status.openai.com/api/v2/incidents.json

When ChatGPT stops answering, the message on the screen usually says which side to look at. Below is every common message, sorted by cause, and a test of two minutes that separates an outage from a browser add-on or a company network.

## The message on your screen {#messages}

| Message | Most likely cause | First thing to try |
|---|---|---|
| "Something went wrong" | A short server fault or your own setup; the text alone does not say which | Reload, start a new chat, then compare with the status above |
| "A network error occurred" or a websocket error | Your device cannot hold the connection | Switch off VPN and web filter, change the network |
| "Unusual activity detected" | Your traffic looks automated, often because of a shared VPN address | Leave the VPN, open a private window |
| "There was a problem preparing your chat" | A browser extension blocks part of the page | Private window without extensions |
| "There was an error generating a response" | A single failed answer | Press Regenerate once |
| "You've reached the maximum length for this conversation" | A limit of this one chat, also on paid plans | Branch from an earlier reply or start a new chat |
| "Download failed" | The file has expired or is over 512 MB | Ask for the file again |

The causes in this table are OpenAI's own [1]. Notice how few of the lines are outages: only the first and the fifth can be a fault at OpenAI at all.

## Two minutes to find the side {#test}

1. Open a private window, sign in and ask something short in a **new** chat. An old, very long chat can hang while the service is fine.
2. Still broken? Take the phone off Wi-Fi and try the mobile connection. If it works there, the problem sits in your network.
3. Broken on both? Now an outage is likely. Look at the parts above: conversations, search, voice, file uploads and image generation fail separately, and OpenAI lists them separately [3].

If the answer only spins, OpenAI suggests waiting 30 to 60 seconds before you stop and regenerate [1]. Sending the same prompt five times makes nothing faster.

## In an office or a school {#network}

A whole team that cannot use ChatGPT while the status is green almost always has a filter in between. OpenAI's list for administrators is long, but four points explain most cases [2]:

- The names `*.chatgpt.com`, `*.openai.com`, `*.oaistatic.com` and `*.oaiusercontent.com` must be open. If only uploads fail, it is usually the last one.
- `challenges.cloudflare.com` must be open too, otherwise the check before the login never ends.
- Conversation updates travel over a websocket to `wss://ws.chatgpt.com` on port 443. A proxy that cuts long connections produces chats that start and then stall.
- Voice uses UDP on port 3478 and falls back to TCP 443. If voice stutters and text is fine, look here.

Security software that opens encrypted traffic to inspect it can break the desktop app with a certificate error. OpenAI's advice is to exempt its domains from inspection.

## While you wait {#meanwhile}

- Copy a long prompt out of the box before you reload the page, so that you do not have to write it twice.
- Can you still read the chat? Paste the last draft and the two or three decisions that matter into a new chat or into another tool. That is quicker than waiting for the old one.
- Do not delete the app, change the password or cancel the plan because of an error. None of this repairs a server, and signing in again is one more thing that can fail.
- API and ChatGPT are different products on one status page. A tool built on the [OpenAI API](/status/openai-api) may still work.

## How often this happens {#history}

OpenAI does not mark in its feed which incidents hit ChatGPT, so we read the titles by hand on 25 December 2026 [4]. In the last week with entries, three of the four newest were about ChatGPT: errors across the Plus, Pro, Business and Team plans on 18 December (2 hours and 7 minutes), errors in ChatGPT Work conversations the same day (11 minutes), and a mixed one that slowed Automations and took 50 minutes. On 14 December, opening and sharing files was slow for more than a day.

The pattern is useful: it is rarely all of ChatGPT. One feature or one group of accounts is affected, and the rest goes on. If yours is the feature that is down, switch the feature, not the tool: write instead of speaking, paste text instead of uploading a file.
