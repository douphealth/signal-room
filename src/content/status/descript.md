@read 2026-12-25
@1 Descript Help: Network connection issues | https://help.descript.com/hc/en-us/articles/10502368648205-How-to-resolve-network-connection-issues
@2 Descript Help: Transcription issues | https://help.descript.com/hc/en-us/articles/10626312188685-Troubleshooting-transcription-issues
@3 Descript Help: Slow imports and uploads | https://help.descript.com/hc/en-us/articles/34610427613325-Why-Is-My-Import-or-Upload-Taking-So-Long
@4 Descript Help: Exporting | https://help.descript.com/export-and-share/troubleshooting
@5 Descript status page | https://status.descript.com/
@6 Descript incident feed (JSON) | https://status.descript.com/api/v2/incidents.json

Descript looks like a program on your computer, but a good part of it happens somewhere else. Cutting text is one thing; writing down what was said, cleaning up the voice or inventing a sentence is another. That is why "Descript is down" nearly always means one tool, and seldom all of them.

## What needs their computers {#cloud}

| You want to | Where the work is done | If it fails |
|---|---|---|
| have speech written down | servers, with models from other companies [2] | wait, nothing is lost |
| AI voice, avatars, Underlord | servers | leave a gap and go on editing |
| record in Rooms or SquadCast | live connection between all guests | switch to another recorder at once |
| export to a file | your computer, in the desktop app | usually a file is missing, see below |
| publish a web link | servers | export a file instead |

The status page has 44 lines [5] and is unusually fine: green screen, eye contact and multicam each have their own. Below them stand companies that Descript itself depends on, such as Stripe, Stytch and Google.

## The transcript does not appear {#transcript}

Transcription starts only after a file has been processed *and* completely uploaded [2]. So the first question is not whether the service is down but whether your upload is through. A long video on hotel Wi-Fi can take most of the evening.

1. Look at the state of the files in the project panel.
2. Descript recommends at least 10 Mbit/s for the upload [3]. Measure yours. Many home lines are fast in one direction only.
3. Length: anything above 15 hours is not transcribed by itself [2].
4. Songs are not transcribed; only speech is.
5. Still stuck? Use *Replace file* and choose the same file again. According to the help pages your edits stay as they are.

Only when a short test recording of ten seconds is not written down either is it likely that the fault lies with Descript. On 29 September 2026 this was the case for three and a half hours, and jobs hung or broke off.

## "Export failed" with everything green {#export}

This is rarely an outage. The button stays grey as long as one file is not finished; hold the mouse over it and it names the culprit [4]. Three messages and what is behind them:

- *Could not get local path for requested asset*: a file is not on your computer yet. Let it finish loading or replace it.
- *Cannot create a word with endTime ≤ startTime*: the timing of the transcript is damaged. In the menu under Help, Debug there is an entry that repairs it.
- *Invalid keyframe*: publish as a web link and download the film from there.

The last trick also works the other way round. If web links are down, as in August, export to your disk and send the file by any other route.

## Edits that vanish {#sync}

Synchronising deserves special respect. On 15 September a change on Descript's side could turn edits back, visible as "merge error" in the version history. It took three hours until this was settled.

If the page reports trouble with *Project Sync*, then do this: one person works, and the others stay out. Write important decisions in a text file next to it. Do not close the program while it is still uploading, and do not "reset app data", although the help pages name this for connection problems, because in that moment your computer may hold the only new version.

Afterwards open the version history before you go on, and compare the end of the script with your memory.

## A recording is about to start {#recording}

An interview cannot be repeated like an export. So prepare:

- Let every guest also run a simple recorder on their own phone. It sounds worse than a studio and better than nothing.
- Have a second room ready in any video-conference service. Agree on it in the invitation and not during the outage.
- Company networks are difficult. Rooms and SquadCast need direct connections that firewalls like to block, and Descript itself advises against managed networks [1].

Rooms failed twice in the months that we read: on 5 August for 28 minutes and on 14 September for 36. That is short, unless it is your half hour.

## Your computer or theirs? {#mine}

Change the platform. If the desktop app does not load, open web.descript.com, and the reverse [1]. If both fail, try the hotspot of your phone. If it works there, the network is to blame and not Descript. The help page also asks for 20 GB of free space on the disk; with less than that a video program becomes strange in many ways.

## Five months of Descript outages {#history}

The list is young: 25 entries since 27 July 2026 [6]. December has eight of them already, as many as September.

What fails? Nearly always the clever tools. The AI voice for 43 minutes on 1 December, Underlord for four hours on the 3rd, avatars for nearly four hours in September and over five in November. No title speaks of plain cutting.

Only one entry of December stopped everybody: on the evening of the 3rd nobody could sign in for an hour. So do not sign out when something is wrong.

The length says less than it seems. An import from SquadCast stood open for almost four days in December, but it was marked as minor. If you can still download the tracks from there, drag them into the project by hand.
