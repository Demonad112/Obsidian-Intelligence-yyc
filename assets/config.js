// The one settings file for both pages (index.html and home.html).
// Leave a value as '' to keep that feature off. Everything here is public.
window.OBSIDIAN_CONFIG = {
  // Form webhook (Formspree, Make or n8n). Must start with https:// and accept a JSON POST from a browser.
  // While this is empty, both forms say they are closed and cannot be submitted.
  FORM_ENDPOINT_URL: '',

  // Booking page (Cal.com or Calendly), https:// only. Shows a "pick a time" button when set.
  BOOKING_CALENDAR_URL: '',

  // Shown beside both forms when set.
  CONTACT_EMAIL: '',
  CONTACT_PHONE: ''
};
