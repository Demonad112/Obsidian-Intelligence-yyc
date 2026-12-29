# Obsidian Intelligence (Calgary, AB)

Static website with two pages and no build step. GitHub Pages publishes `main`, so merging to `main` changes the live site.

- **Business and trades:** https://demonad112.github.io/Obsidian-Intelligence-yyc/ (`index.html`)
- **Home Wi-Fi and bill savings:** https://demonad112.github.io/Obsidian-Intelligence-yyc/home.html (`home.html`)

Where the project stands and what comes next is in [STATE.md](STATE.md).

## Settings

Everything you turn on is in **`assets/config.js`**, and both pages read it:

| Setting | What it does | While empty |
|---|---|---|
| `FORM_ENDPOINT_URL` | Where both forms send requests (Formspree, Make or n8n) | Forms say they are closed and can't be submitted |
| `BOOKING_CALENDAR_URL` | Shows a "pick a time" button (Cal.com or Calendly) | Button hidden |
| `CONTACT_EMAIL`, `CONTACT_PHONE` | Shown beside both forms and in error messages | Hidden |

The file is public, so never put a password or private key in it. Links must start with `https://`.

## Turning the forms on

1. Create the webhook in Formspree, Make or n8n. It must accept a JSON `POST` from a browser on another site (CORS) and answer with a 2xx status only once it has stored the request.
2. Paste its address into `FORM_ENDPOINT_URL`.
3. Send one test from each page and check that both arrive.

Both forms send `name`, `reach`, `source` and `submittedAt`, plus `email` when the visitor gave an email address. The business form adds `company`, `trade` and `bottleneck`. The home form adds `offer`, `area` and `notes`. `source` is `obsidian-b2b-site` or `obsidian-b2c-home`.

"Request sent" shows only after a 2xx answer. On any failure the visitor is told, and what they typed stays in the form.

## Files

- `assets/shared.js`: form sending, contact options, menu and tab keys for both pages
- `assets/app.js`, `assets/styles.css`: business page
- `assets/home.js`: home page (its styles are inside `home.html`)
- `assets/share-*.png`: link preview pictures
- `404.html`: missing-page message. Its links and the share tags hold the full site address, so update them if the site moves to its own domain.
- `docs/privacy-note-draft.md`: draft for review, not linked from the site

## Running it locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. A `http://localhost` form address is accepted for testing.
