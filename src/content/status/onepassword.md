@read 2026-12-25
@1 1Password: Sync your data | https://support.1password.com/sync/
@2 1Password: Unlock with SSO, security | https://support.1password.com/sso-security/
@3 1Password: Regions | https://support.1password.com/regions/
@4 1Password: Emergency Kit | https://support.1password.com/emergency-kit/
@5 1Password: Secret Key | https://support.1password.com/secret-key/
@6 1Password blog: Service disruption of April 2023 | https://1password.com/blog/april-2023-service-disruption-update
@7 1Password incident feed (JSON) | https://status.1password.com/api/v2/incidents.json

Is 1Password down? Breathe out first: in most cases you can still get at your passwords. The app keeps an encrypted copy of your vaults on each of your devices, and it opens this copy without a connection too [1]. An outage therefore takes away the *newest* changes, not the whole safe.

## Get to your passwords now {#now}

1. Use the **installed app** on the phone or computer, not the website 1password.com. The website needs the server, the app only for syncing.
2. Unlock it as usual with your account password, your finger or your face.
3. The item is there but old? Then the change was made on another device and has not arrived. Look on that device.
4. The extension in the browser hangs? Open the app beside it and copy the password by hand.

Do not sign out, do not delete the app, and do not "set it up afresh". All three throw away the local copy, and for a new sign-in you need precisely the server that is missing.

## One group has a harder time {#sso}

Many companies let their people unlock 1Password with the company login, for example through Okta or Microsoft. For them the comforting rule above does **not** hold automatically. 1Password writes: unless the administrator has allowed unlocking by fingerprint or face, there is no access without a connection. A fault at 1Password, a fault at the login provider or a dead internet line is then enough to lock them out [2]. In the browser there is no offline unlocking at all for this kind of account.

If you are an administrator, look at this setting before the next outage. If you are an employee, ask.

In April 2026 this was a real nuisance for nine days: signing in through a company login failed on some attempts, because of a supplier, and 1Password's advice was simply to try again.

## A message that frightens, and need not {#message}

In 2023, during an outage of 23 minutes, the apps suddenly reported that the Secret Key or the password had been changed. Nothing had been changed. The servers had returned a wrong code, and the apps misunderstood it [6].

Remember this story when you see something similar:

- Do not type your password into a page that you reached by a link in an e-mail about it.
- Do not change anything while the status page shows a fault.
- Look at the app on a second device. If it is open there and shows your items, your account is unharmed.

## Which 1Password is yours? {#regions}

Your account lies in one of three regions: 1password.com, .ca for Canada, or .eu for Europe. Data never moves from one to another by itself [3]. The status page shows the regions as separate blocks, plus one for "Enterprise", 84 lines in all. The address at which you sign in tells you the block.

Within it these lines are the important ones:

| Line | Means for you |
|---|---|
| Sign in | A new device or the website will not let you in |
| Syncing items between your devices | Changes stay where they were made |
| Access to passwords and other items | The serious one |
| Multi-factor Authentication | The second factor is not accepted |
| Command Line Interface, Connect | Scripts and servers get no secrets |

A good part of the list in 2026 is about products beside the password manager, such as Device Trust and SaaS Manager. If one of those is red and you only use passwords, it does not concern you.

## Servers and scripts {#scripts}

If a program fetches its secrets while it starts, a fault at 1Password is a fault of *your* program. So do not restart running services during a disruption: what is in memory still works, and a fresh start would have to ask. A build that broke because it could not load the command-line tool, as in July 2026, can simply be started again later.

## Prepare in ten minutes {#prepare}

Print the **Emergency Kit**. It is a sheet with the sign-in address, your e-mail, the Secret Key and a place for the password [4]. Without the Secret Key nobody can set up a new device, not even you, and 1Password does not have it either [5]. Put the sheet where your passport lies.

Install the app on a second device and open it once a week, so that its copy stays fresh.

Never read the Secret Key, the password, a recovery code or a one-time code to anyone. 1Password's staff do not need them. If you want help, go through the app or the official website, and ignore numbers and chats that turn up in a search during an outage. False "support" for password managers wants just one thing.

## 1Password outages: the numbers behind it {#history}

Fifty entries lie between 29 July 2025 and 2 December 2026 [7]. The middle one was open for a little over two hours, but the entry is usually longer than the damage: on 27 April 2026 it stood for more than a day, while 1Password's own report names 86 minutes in which the American region was hardly or not at all reachable.

That was one of two critical failures of the password service within a fortnight. The other one, on 14 April, lasted about 35 minutes. Late on 16 October (UTC) syncing and the administration pages were impaired for an hour and ten minutes.

Twelve of the entries come with a full report. In the last 30 days there was only one, and it concerned the interface for event logs.
