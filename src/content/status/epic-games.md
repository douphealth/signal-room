@read 2026-12-25
@1 Epic Games status page | https://status.epicgames.com/
@2 Epic Online Services | https://onlineservices.epicgames.com/en-US/services
@3 Nintendo Store: Fall Guys | https://www.nintendo.com/us/store/products/fall-guys-switch/
@4 Epic Games incident feed (JSON) | https://status.epicgames.com/api/v2/incidents.json

One account opens everything at Epic: Fortnite, Fall Guys, [Rocket League](/status/rocket-league), the store, and also many games of other studios that use Epic's online services. If that account system stumbles, a dozen games seem to break at once. If a single game stumbles, the others run on. This page keeps them apart. [Rocket League](/status/rocket-league) has a page of its own.

## One quick test for all games {#test}

1. Sign in at epicgames.com in the browser. If this fails, it is the account system, and no single game is to blame.
2. If it works, start the store on the computer. If the library is empty or the window stays white, it is the store program.
3. If the store works too, open the game. Now only its own servers or your console are left.

The three steps take less than two minutes, and they tell you which line on the status page concerns you. That page has 79 lines, most of them in 13 groups [1]; without the test you look in the wrong place.

## Fortnite: login, or finding a match? {#fortnite-help}

These are two faults with two lengths. In the last 50 entries matchmaking in Fortnite is named 16 times and its login 11 times, often together. Nearly always it was over in less than an hour and a half.

- **A queue before the login** is not an error message. It means that many people want in at once, for example at the start of a season. Stay in it; whoever cancels begins to wait anew.
- **"Unable to find a match"**: ask for the match once more. In June 2026 Epic itself wrote that players in some regions had to queue more than once.
- **Only PlayStation, or only Xbox?** That happens. On 28 August only players on PlayStation could not sign in, on 16 September only those on Xbox. On that day some had to download the game again after the repair. A friend on another system can therefore play while you cannot, and both of you are right.
- **V-Bucks or an outfit did not arrive:** Epic explained in May that purchases are saved and delivered later. Do not buy again.

Fortnite is played against other people over the network, so the only real plan B is a different game, best one that is stored on your own device.

## Fall Guys: thirty strangers are needed {#fallguys-help}

Fall Guys fills a round with more than thirty players [3]. That makes it more sensitive to a tired evening than to a broken server: with few people online the waiting time grows, although everything is green. Try the main show and not a special one.

Fall Guys has seven lines of its own. It is named twice in the list: on 22 March 2026 matchmaking was slow for over three hours, and on 8 May it was caught in the great login fault together with Fortnite and Rocket League. In August there was a curious case that no server caused: a mouse that reports its position more than 125 times a second confused the game. If your controls go mad and your friends' do not, look at your own devices first.

## The Epic Games Store {#store-help}

The store has eight lines, among them login, downloads, purchases and the wallet.

| Trouble | First step |
|---|---|
| The download stands at zero | Pause it, continue it; then check the free space on the drive |
| "Checking for updates" does not end | Close the program from the tray by the clock, not only the window |
| The library is empty | Wait if downloads are disturbed; the games are tied to the account, not to the list |
| The way of signing in is missing | Use another one. In June 2026 the login through Facebook was closed for almost four hours, others were open |
| The purchase hangs | Look for the receipt by e-mail before the second click |

Do not uninstall games to repair the store. A large game is quickly deleted and slowly loaded again, and loading is the thing that is disturbed. In August 2026 some people on Windows 10 could not install or update for three days, until a new version of the program came. Installed games were not what was broken.

Some single-player games start without a connection, others do not. Try yours on a quiet day with the network cable pulled, and you will know which ones are left to you in an emergency.

## If the game is not from Epic at all {#eos}

Studios can use Epic Online Services for logins, lobbies and achievements, free of charge and on every platform [2]. So an outage at Epic can close the online part of a game that you bought elsewhere and that never shows Epic's logo. Twenty-one lines of the status page belong to this. If a game from a small studio cannot open a lobby, look there before you write the studio an angry review.

## Between tournament and spring clean {#meanwhile}

- Turn off automatic retries and macros. Many failed logins in a short time look like an attack on your account.
- Leave two-factor sign-in on, even if the code is late. Codes that arrive late are still a smaller problem than a stolen account.
- Nobody at Epic needs your password in order to give you a skin back. During an outage such offers multiply.

## How often Epic Games reports an outage {#history}

We read the feed on 25 December 2026. It goes back to 21 March and mixes games with tools for developers [4]. The middle duration was 57 minutes. The three longest entries, all around a week, had nothing to do with playing: an extension of the marketplace Fab, the 3D site Sketchfab, and payouts through a partner.

Four entries were rated critical, two of them Fortnite matchmaking, one Rocket League. It has become calmer: seven entries in the last 90 days, against 15 in April and May alone. The newest one about a game was on 5 December, and it was finished after 11 minutes, hardly the time that a restart of the console takes.
