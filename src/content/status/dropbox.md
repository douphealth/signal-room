@read 2026-12-25
@1 Dropbox Help: Files not syncing | https://help.dropbox.com/sync/files-not-syncing
@2 Dropbox Help: Files available offline | https://help.dropbox.com/sync/access-files-offline
@3 Dropbox Help: Check the sync status | https://help.dropbox.com/sync/check-sync-status
@4 Dropbox Developers: Error handling guide | https://developers.dropbox.com/error-handling-guide
@5 Dropbox incident feed (JSON) | https://status.dropbox.com/api/v2/incidents.json

If Dropbox stops syncing, the files on your computer stay where they are. The danger begins with impatience: two people change the same file in two places, or somebody deletes a folder to "start fresh". This page helps you find the cause without making it worse.

## Website or app? That is half the answer {#which}

Sign in at dropbox.com in a private window.

- **The website works, the computer does not sync:** it is the app, the network or a file. Go on with the list below.
- **The website fails, the local folder is there:** that is probably Dropbox. Keep working in the folder; the app sends the changes when the service is back.
- **Both work, but a colleague does not see your file:** look at whether your app has finished. The icon in the task bar or menu bar tells you [3].

## Why one file does not sync {#files}

Dropbox names these causes itself [1]. Together they explain more than any outage:

| Cause | How to recognise it |
|---|---|
| The storage is full | Dropbox stops syncing completely, not only the new file |
| The file is too large | Over 2 TB in the app or 50 GB on the website |
| A forbidden character in the name | An asterisk or a slash, for example; often in files from another system |
| The file is still open in a program | It syncs when you close it |
| The folder is excluded | "Selective sync" is switched on for it |
| The app is not running | No icon at all. Very common after an update |

"Can't establish secure connection" points to the network: a proxy, a filter, or a clock on the computer that is wrong [1]. In a hotel or a company it is nearly always this and not Dropbox.

## Online-only files are not there {#offline}

Here is the trap that shows itself only in an outage. Files marked "online-only" are visible in the folder with name and size, but the content lies on the server. Without Dropbox you cannot open them.

Pick the folders you need every day and set them to be available offline [2]. On the phone you must do this separately, because the app stores nothing unless you ask it to. Check it once by switching the connection off. That takes one minute and shows you what would really be left.

## Working on during a fault {#meanwhile}

1. Agree who edits which file. Without syncing nobody warns you, and afterwards there are two versions of the same file.
2. Send urgent files another way, and write the time into the file name.
3. Do not sign out and do not remove the app. When you link a computer again, it has to compare everything, and with many files this takes hours.
4. Do not move large folders. Wait until the icon says that everything is up to date.

A backup is something else. Dropbox copies mistakes just as reliably as good work: what you delete on one device disappears on all. Keep the files you cannot do without in a second place.

## If your program talks to Dropbox {#api}

- **409** is not an outage. It means a conflict of this one call, for instance a path that does not exist.
- **429**: too many calls, or too many writes at the same time in one place. Pause longer after each failure, or use the functions that handle many files at once.
- **500**: a fault at Dropbox, expected to be brief [4].

Note the value of `X-Dropbox-Request-Id` in the answer. With it, support can find your call [4].

## 920 days, and what broke {#history}

On 25 December 2026 the 50 newest entries went back to 18 June 2024 [5]. The website was named in 25, the desktop app in 16, the search product Dash in 13, the mobile app in 11. The interface for programs had six.

The middle duration was 1 hour and 55 minutes, 21 of 49 were over within the hour. The longest entry, two weeks in spring 2025, concerned online-only files on some Windows computers: the same trap as above, this time caused by Dropbox.

Lately it has become livelier: six of the 50 fall into the last 30 days. The two "critical" ones were 45 minutes on 20 November, with Dropbox as a whole, and 54 minutes on 3 December, with the video tool Replay. For most people, both were over before they had finished asking whether it was their fault.
