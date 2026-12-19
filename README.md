# Obsidian Intelligence (Calgary, AB)

Static website for **Obsidian Intelligence** — AI Automation & Managed IT for Calgary & Foothills trades (`index.html`) and Calgary Home Wi-Fi & Telecom Bill Savings (`home.html`).

## Live GitHub Pages URLs

- **B2B Flagship (Trades AI & Managed IT):** https://demonad112.github.io/Obsidian-Intelligence-yyc/
- **B2C Home Wi-Fi & Telecom Bill Savings:** https://demonad112.github.io/Obsidian-Intelligence-yyc/home.html

## Structure

- `index.html` — B2B flagship landing page
- `home.html` — B2C Calgary homeowner Wi-Fi & telecom savings page
- `assets/styles.css` — B2B stylesheet
- `assets/app.js` — B2B interactive simulator, stack inspector, ROI calculator, self-audit, and `OBSIDIAN_CONFIG`
- `assets/hero-crystal.svg` & `assets/shop-bay.svg` — Responsive custom visuals
- `.nojekyll` — Serves static files directly without Jekyll processing

## Live Form & Booking Configuration

Update `OBSIDIAN_CONFIG` at the top of `assets/app.js` (for `index.html`) and in the inline script of `home.html`:

```js
const OBSIDIAN_CONFIG = {
  FORM_ENDPOINT_URL: '',    // Formspree, Basin, Make, or n8n JSON POST endpoint
  BOOKING_CALENDAR_URL: ''  // Cal.com or Calendly booking link
};
```
