# STATE

The one status file for this repo. Update it when something changes.

**Last updated:** 2026-12-26

## What's live

`main` at `32e614e`, on GitHub Pages: a business page (`index.html`) and a home page (`home.html`). On that version neither form sends anything, yet both thank the visitor.

## What the `finish-site` pull request changes

- **Forms:** closed, and they say so, until an address is set. "Request sent" shows only after the form service confirms it. A failed send keeps what was typed. Hidden spam trap added.
- **Settings:** one file, `assets/config.js`, for both pages.
- **Wording:** sample calls are labelled as scripted. Made-up speed and success figures are gone. The cited statistics now say what their sources say. "Placeholder" is off the pricing section. No price changed.
- **Basics:** link previews, favicon, 404 page, keyboard support for tabs and menu, phone layout fixes, README.

Tested on 2026-12-26 in Chromium at 390 px (phone emulation) and 1440 px: both forms closed, empty, bad contact, spam trap, sending, failed and sent, against a local mock. Timeout was tested on the business form. An automated accessibility scan (axe) found nothing. Not tested: a real form service, Safari, Firefox, a physical phone.

## Needed from the owner

1. **Go-ahead to publish.** Merging changes the live site.
2. **Form webhook:** paste into `FORM_ENDPOINT_URL` in `assets/config.js`, then send one test from each page.
3. **Prices:** confirm every figure. Business page: $249 to $599 a month, $135 to $195 per user a month, $1,250 to $2,400 a month. Home page: $149, $39, $79.
4. **Contact email or phone:** `CONTACT_EMAIL` and `CONTACT_PHONE` in the same file.
5. **Booking link (optional):** `BOOKING_CALENDAR_URL` in the same file.
6. **Privacy note:** review `docs/privacy-note-draft.md`. It should be live before the form collects anything.

## Pricing conflict to settle

The bundle includes everything in Managed IT, which is sold for up to 45 users. At $135 a user, 45 users is $6,075 a month, well over the bundle's $2,400 top. At the lowest rates ($249 plus $135 a user), the bundle's top price is passed at 16 users. Cap the bundle's user count or price it per user.

## Claims check (2026-12-26)

**Match their source:** 38%, 84% and 72% missed calls (Clockwork, US data), 82% call a competitor (CallRail, US data), 55%, 44% and 15% cyber incidents (Statistics Canada), 99.9% without MFA (Microsoft).

**No source found or not confirmed, still on the site:**

- 15% to 35% telecom savings, and the 25% target rate behind it
- Calculator defaults per trade, and the 70% capture rate (both now labelled as assumptions)
- Separate guest Wi-Fi through the Rogers Xfinity app
- "Under 45 minutes" for a full lockdown, and $100 to $180 for a new router

**Promises only the owner can stand behind:**

- Reply within one business day; 24/7 answering "with zero voicemail drop"; summaries "within seconds"
- Same-hour access removal; quarterly restore drills; Canadian data storage options
- "Local security specialist"; "local Calgary support"; no long-term lock-in
- Huntress is named as part of the service, so an account or agreement with them is needed to deliver it
- Camera monitoring: check whether Alberta requires a security licence for it

## Known risks

- Everything in this repo is public, and GitHub Pages also serves these `.md` files.
- Icons and fonts load from Cloudflare and Google. If those are blocked, icons disappear but the text and forms still work.
- Moving to a custom domain means updating the share tags and `404.html`.

## Resume prompt

```
Repo: Demonad112/Obsidian-Intelligence-yyc. Read STATE.md and README.md first.
Goal: finish the items under "Needed from the owner" using the values I paste below.
Form webhook:
Contact email / phone:
Booking link (optional):
Confirmed prices, and a user cap for the bundle:
Put the first three in assets/config.js. Update prices on both pages, including the home form's options, meta description and home.js text.
Test both forms at 390 px and desktop against a local mock, then tell me how to send one real test.
Update STATE.md. End at a draft PR. Don't merge: main publishes the live site. No session links in commits or the PR.
```
