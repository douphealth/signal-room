@read 2026-12-25
@1 Duolingo blog: Protecting streaks from site issues | https://blog.duolingo.com/protecting-streaks-from-site-issues/
@2 Duolingo blog: Tips for a streak | https://blog.duolingo.com/tips-for-maintaining-streak/
@3 Duolingo status page | https://status.duolingo.com/
@4 Duolingo incident feed (JSON) | https://status.duolingo.com/api/v2/incidents.json

It is a quarter to twelve at night, the owl does not load, and 412 days are at stake. That is the real question behind "Is Duolingo down?". So here is the part about the streak first, and only then the technology.

## Will my streak survive? {#streak}

There is a good chance. Duolingo has described in its engineering blog how it handles this [1]. The company has a switch that it calls the *Big Red Button*. If the service is in trouble, it can pause the requests, and the app shows a notice instead of endless loading. At the same time it is recorded who tried to practise and when. Later the missed day is filled in for exactly these people, technically in the same way as with a streak freeze. By the time of that article, in November 2021, more than two million streaks had been saved.

Three things follow from this:

- **Open the app and try it once.** According to the description, those who were seen trying are the ones who are helped. Whoever only reads about the outage elsewhere leaves no trace.
- **Do not hammer.** Duolingo writes in the same article that worried learners who repeat their lesson over and over make the load heavier.
- **Look again the next day.** The repair comes after the service is healthy, not at the same time.

It is a description and not a promise, and it is five years old. During the great cloud failure of October 2025, though, the status page said expressly that the streak would be protected. In the entries of this December there was no such sentence.

## Insurance that you can take out yourself {#freeze}

A *streak freeze* fills a missed day. It must be in place before the day is missed [1]. Put one on now, while everything works, and the next outage at midnight is no longer a drama.

The other half of the insurance is the time of day. If you always practise in the last ten minutes, every hiccup becomes an emergency. Most of the faults in the list were over in half an hour. A lesson at breakfast survives practically all of them. Duolingo's own collection of tips suggests tying the lesson to something you do every day anyway [2].

## Is it Duolingo or my phone? {#check}

Do these in order, and stop as soon as one of them helps:

1. Another app that needs the internet. If it does not load either, the matter is settled.
2. duolingo.com in the browser. If the lesson runs there and not in the app, close the app completely and open it again. On 9 June 2026 there was a fault that concerned only the Android app; the website is the best detour on such a day.
3. Wi-Fi off, mobile data on. School and hotel networks like to block games, and to a filter the owl is a game.
4. The update in the app store.
5. Only then sign out and in, and only if you know your password. Whoever began without an account must **not** sign out and not delete the app, because the progress may hang on this one device.

## When only a part is broken {#only-part}

| Missing | What to think of it |
|---|---|
| Video calls with Lily, role play | Named five times in the list; the ordinary lessons went on |
| The leaderboard | Points usually turn up later. Do not start a lesson just for the ranking |
| The streak shows the wrong number | In September 2025 some streaks looked as if they had been reset. It was the display, and Duolingo worked on restoring them |
| A purchase | Look for the receipt from the app store before you buy again |

The status page itself is no help with such details. It knows only three lines: Duolingo, the English Test, and Duolingo for Schools [3].

## You have an English Test today {#test}

The test has its own line. If it is green and your test does not start, look at the camera, the microphone and the browser first. If it is red, do not begin. Take a picture of the message with the time on it. Then write to the support of the test from its official website, before your deadline with the school or office runs out, and tell that office too. Do not pay anyone who offers to "rescue" a result.

## Teachers with thirty waiting children {#school}

Do not wait for the page. Say a word aloud, let the class repeat it, and have it written down: five words, five sentences, swap notebooks. After ten minutes look at the screen again. Set the homework by the end of the week and not by tonight; then a fault in the evening hurts nobody.

## How often Duolingo has an outage {#history}

The list contains 50 entries from the beginning of September 2025 to 4 December 2026 [4]. Two things about it are unusual.

*They are short.* 35 of them did not last an hour, and the middle one took 34 minutes.

*They are severe by name.* 37 carry the highest level. Duolingo's page seems to know hardly any middle: the standard title "Duolingo is experiencing increased errors" is almost always marked as critical, even when it was over after four minutes. So do not let the red colour frighten you; look at the clock.

There were two long days. On 20 October 2025 a failure at a cloud provider dragged Duolingo along for over 13 hours. And on 21 October 2026 it was close to seven, straight after a first disturbance of two and a half hours.

After a quiet late summer without a single entry in August and September, there were three in October and three more since the end of November, the last of them between one and three hours long.
