@read 2026-12-25
@1 Figma Help: What can I do offline in Figma? | https://help.figma.com/hc/en-us/articles/360040328553-What-can-I-do-offline-in-Figma
@2 Figma Help: Export a local copy of Figma files | https://help.figma.com/hc/en-us/articles/8403626871063-Export-a-local-copy-of-Figma-files
@3 Figma Developers: REST API errors | https://developers.figma.com/docs/rest-api/errors/
@4 Figma Developers: REST API rate limits | https://developers.figma.com/docs/rest-api/rate-limits/
@5 Figma incident feed (JSON) | https://status.figma.com/api/v2/incidents.json

If Figma loses the connection while a file is open, the most important rule is: **leave the tab open**. Your unsaved work lives in that browser, and closing the wrong thing can delete it.

## Your file is open and Figma is offline {#open-file}

Figma stores changes in the browser when it cannot reach its servers and sends them later. You can go on drawing on pages that are already loaded [1]. What you cannot do is open other files, load further pages or see the changes of your colleagues.

How long the browser keeps such changes depends on the browser [1]:

| Browser | Unsent changes are kept for |
|---|---|
| Chrome, Firefox, Edge, Opera | Up to 30 days |
| Safari | Up to 7 days |
| Private window, or a shared guest account | Lost when you close it |

They are also lost if you clear the browser data, if its storage is full, or if an extension prevents saving. So no "let me quickly empty the cache" while Figma is away. To get them back, open the same file in the **same browser** on the same computer.

Do you need certainty now? Save a local copy as a `.fig` file. It contains the current state, but no comments, no version history, and only the pages that were loaded [2]. Figma treats it as a new file when you bring it in again and calls this a last resort. It is still better than nothing before you restart the computer.

## The file does not open at all {#wont-open}

1. Try a second file. If that one opens, the first is very large or damaged, and the rest of Figma is fine.
2. Try another browser. Drawing needs the graphics card; a browser update or an extension can block it, and then the canvas stays empty while the menu works.
3. See everything except your colleagues' cursors? That is the part "Real-time collaboration server". You can work, but settle who edits what, otherwise you overwrite each other.
4. A plug-in fails: try a different one before you suspect Figma.

## Handing over designs without Figma {#handoff}

Developers often need just three things: sizes, colours and the exported pictures. If Dev Mode is down on the day of a release, a PDF or a few screenshots with the most important numbers are enough to go on.

For the longer term, export the icons and pictures into the code repository instead of loading them from Figma while building. Figma's interface has narrow limits that surprise teams: on the Starter plan the content of a file may be fetched six times a **month** [4]. A build that asks Figma on every run stops for that reason alone.

If you do use the interface:

- **429**: too many requests. Figma suggests waiting, "typically a minute" [3].
- **500**: often a very large picture export that took too long. Ask for fewer or smaller pictures [3].
- **403**: no access, or you called `http` instead of `https` [3].

## Three years in fifty entries {#history}

Figma publishes seldom. The 50 newest incidents we read on 25 December 2026 reach back to 15 November 2023 [5]. That is about one in three weeks, while others on this board write one every day.

Two things follow from this. The good one: a full disturbance of Figma is rare. On 27 September 2026 there was one, rated "critical", of 1 hour and 28 minutes. Before that, only three carried the word "major": two disruptions of the service in July and September 2024, and one of the link to AI tools (MCP) in August 2026.

The other one: Figma's page leaves a lot out or rates it low. Thirty-nine of the 50 carry no impact at all, and 39 name no part. Several of these lasted for hours, for example a problem with variants of components in March that took most of a day. So a missing entry does not prove that it is your computer.

This year the newer products lead the list: Figma Make, Sites and the AI functions had one entry after another, some of them for days. The drawing itself, the thing most people come for, was seldom the topic.
