# Obsidian Intelligence (Calgary, AB)

Static website for **Obsidian Intelligence**, published via GitHub Pages at:
`https://demonad112.github.io/Obsidian-Intelligence-yyc/`

## Pages

- **`index.html`** - B2B Flagship for Calgary & Foothills trades and SMBs (5 to 45 seats): Live AI Receptionist Simulator, 5-Layer Architecture Blueprint, Missed-Call ROI Calculator, Shop Readiness Self-Audit, Sourced Proof & Market Highlights, Competitive Starting Ranges (CAD), 3-Step Delivery Process, and Contact Form.
- **`home.html`** - Calgary Home Wi-Fi & Telecom Bill Savings (B2C): Interactive Before vs. After Home Network Toggle, Calgary Router Qualification Checker, Carrier Savings Calculator & Live Retention Script Preview, B2C-to-B2B Bridge, FAQ Accordion, and Intake Form.

## Wiring Live Form & Booking Links

Both `assets/app.js` (for `index.html`) and `home.html` expose `OBSIDIAN_CONFIG` at the top of the script:

```js
const OBSIDIAN_CONFIG = {
  FORM_ENDPOINT_URL: '', // Drop in a Formspree, Make, or n8n webhook URL
  BOOKING_CALENDAR_URL: '' // Optional Cal.com or Calendly URL
};
```

- When `FORM_ENDPOINT_URL` is blank, forms run in local preview mode.
- When populated, submissions dispatch JSON via `fetch` with accessible loading (`Sending…`) and error states.
- When `BOOKING_CALENDAR_URL` is populated, direct booking buttons appear automatically in the contact section and confirmation panel.
