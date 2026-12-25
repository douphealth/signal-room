@read 2026-12-25
@1 LastPass: Password managers without an internet connection | https://perspectives.lastpass.com/which-password-managers-still-work-offline-when-there-s-no-internet-connection
@2 LastPass: Security model | https://www.lastpass.com/security/zero-knowledge-security
@3 LastPass status feed: all parts (JSON) | https://status.lastpass.com/api/v2/summary.json
@4 LastPass incident feed (JSON) | https://status.lastpass.com/api/v2/incidents.json

If LastPass does not answer, your passwords are most probably not gone, and you may not even need the internet to reach them. The first thing to do is therefore to do nothing: do not sign out, do not remove the extension, do not clear the browser. Each of these steps can throw away the one copy that helps you now.

## The copy on your own device {#offline}

LastPass can keep an encrypted copy of the vault from your last sign-in, both in the browser extension and in the app on the phone [1]. Three conditions decide whether it helps:

- **It must be allowed.** Offline access is a setting. In a company, the administrator may have switched it off.
- **You must have signed in on this device before.** On a new laptop there is nothing to fall back on.
- **It is a copy to read from.** You can look up and fill in what is there. New entries, changed passwords and sharing need the connection [1].

How to use it: leave the browser as it is, cut the connection for a moment, for example with flight mode, and open the vault with your master password. If it opens, copy the two or three passwords you need today onto paper, and destroy the paper tomorrow.

One obstacle remains. Some ways of confirming a sign-in with a second factor need a connection as well [1]. A code from an app on the phone is made on the phone. A notification that you have to approve comes over the network.

## Extension, website or server? {#which}

1. Open the vault on lastpass.com in a private window. If it works there, the service is fine and the extension has a problem.
2. The extension: close the browser completely, not only the window, and start it again. In April 2026 a new version of Chrome and Edge broke opening pages and filling in; LastPass recommended exactly this step until the corrected extension was in the store.
3. Only the *autofill* fails on one website? Then the website has changed its form. Copy the password by hand.
4. Signed out again and again? That happened in August 2025 because of a faulty release of the extension and had nothing to do with your account.
5. Do you sign in through your employer, with Microsoft, Okta or Google? Those ways are listed on the status page one by one [3]. If the company's sign-in fails, your administrator is quicker than any website.

There are regions too: the United States, Europe and Australia stand in the list separately. A notice for one is not a notice for all.

## Locked out, and the bank wants a password {#urgent}

Use "forgot password" on the website you need, not on LastPass. For a single account this is the shortest way, as long as you can read your e-mail. Give it a new, long password, write it down, and enter it into the vault later.

This shows a weak point that you can repair on a quiet evening: if the password for your e-mail is *only* in the vault, the emergency exit is locked with the same key. Know that one password by heart, or keep it on paper in a safe place. Do the same with the recovery codes of the second factor.

> No one can open your vault for you. LastPass explains that it never stores the master password and cannot read the contents [2]. So somebody who calls or writes during an outage and asks for the master password, a code or a "check" of your device is not helping you. Reach support only by signing in at lastpass.com or from inside the app. We print no telephone number, because false support numbers for password managers are a well-known trap.

## Do not change everything now {#not-now}

An outage is not a break-in. If the page says that a service is disturbed, there is no reason to change a hundred passwords tonight, and half-saved changes are the surest way to lock yourself out. If you have a reason for real doubt, for example a sign-in that was not you, wait until the vault can save again and begin with e-mail and bank.

A copy outside the vault is reasonable for a few accounts. A full export is a file with all passwords in plain text. If you make one, know where it lies, and delete it when you are done.

## LastPass outages over two and a half years {#history}

The 50 newest entries go back to 10 May 2024 [4]. The middle duration was 2 hours and 8 minutes; 13 were over within the hour. That sounds worse than it is, because many entries do not touch the vault: shop and invoices, the help pages, the download page, new users in companies.

What concerned signing in stands out in spring 2026: five entries between 24 March and 8 April about sign-in, sudden sign-outs or access to the vault. The longest of all, 17 days in April, was the extension after the browser update.

One warning about the ratings: 44 of 50 carry none. LastPass usually leaves the field empty, so "no severity" does not mean harmless. On 22 September 2026 lastpass.com could not be reached for two hours, and that one was marked as major. In the last 90 days there were four entries, the newest about delays in the console for administrators.

Read an entry to its last line. In February 2025 the useful advice stood there: clear the browser's cache and try again. It came *after* the repair, and that order matters.
