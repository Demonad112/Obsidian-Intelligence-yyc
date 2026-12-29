// Shared by index.html and home.html: form sending, contact options, carried notes and tab keys.
window.ObsidianSite = (() => {
  const config = window.OBSIDIAN_CONFIG || {};
  const SEND_TIMEOUT_MS = 15000;

  // Only https links count as set up. Plain http is allowed on this computer for testing.
  function safeUrl(value) {
    try {
      const url = new URL(String(value || '').trim());
      const isLocal = ['localhost', '127.0.0.1'].includes(url.hostname);
      return url.protocol === 'https:' || (url.protocol === 'http:' && isLocal) ? url.href : '';
    } catch (err) {
      return '';
    }
  }

  const endpoint = safeUrl(config.FORM_ENDPOINT_URL);
  const bookingUrl = safeUrl(config.BOOKING_CALENDAR_URL);
  const email = String(config.CONTACT_EMAIL || '').trim();
  const phone = String(config.CONTACT_PHONE || '').trim();

  function setUpContactOptions() {
    if (bookingUrl) {
      ['bookingLink', 'confirmBookingLink'].forEach((id) => {
        const link = document.getElementById(id);
        link.href = bookingUrl;
        link.hidden = false;
      });
      document.getElementById('bookingSlot').hidden = false;
    }

    const direct = document.getElementById('directContact');
    const addLink = (href, text) => {
      const link = document.createElement('a');
      link.className = 'direct-link';
      link.href = href;
      link.textContent = text;
      direct.append(link);
      direct.hidden = false;
    };
    if (email) addLink(`mailto:${email}`, email);
    if (phone) addLink(`tel:${phone.replace(/[^\d+]/g, '')}`, phone);
  }

  function otherWays() {
    if (email || phone) return ` You can also reach us at ${[email, phone].filter(Boolean).join(' or ')}.`;
    if (bookingUrl) return ' You can also book a time using the link on this page.';
    return '';
  }

  function looksReachable(value) {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    const digits = value.replace(/\D/g, '');
    return isEmail || (!value.includes('@') && digits.length >= 10 && digits.length <= 15);
  }

  // A form only says "sent" after the endpoint answers with a success status.
  function setUpForm({ form, status, submitBtn, submitLabel, openLabel, closedNote, confirmation,
    confirmationTitle, confirmationText, resetBtn, required, reach, buildPayload, successText }) {
    const firstField = required[0];

    if (!endpoint) {
      if (config.FORM_ENDPOINT_URL) console.warn('FORM_ENDPOINT_URL is not a valid https:// address, so the form stays closed.');
      closedNote.append(otherWays());
      form.addEventListener('submit', (e) => e.preventDefault());
      return;
    }

    closedNote.hidden = true;
    submitBtn.disabled = false;
    submitLabel.textContent = openLabel;

    const say = (text, isProblem) => {
      status.textContent = text;
      status.classList.toggle('is-progress', !isProblem);
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitBtn.disabled) return;

      let firstInvalid = null;
      required.forEach((el) => {
        const bad = !el.value.trim();
        el.setAttribute('aria-invalid', String(bad));
        if (bad && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) {
        say('Not sent yet. Please fill in the highlighted fields.', true);
        firstInvalid.focus();
        return;
      }
      if (!looksReachable(reach.value.trim())) {
        reach.setAttribute('aria-invalid', 'true');
        say('Not sent yet. Please check your email, or include the area code in your phone number.', true);
        reach.focus();
        return;
      }

      // Spam trap: people never see this field. Autofill can still fill it, so clear it and allow a retry.
      const trap = form.elements.hp_field;
      if (trap.value) {
        trap.value = '';
        say('Not sent. Something filled in a hidden spam check. Please press send again.', true);
        return;
      }

      const payload = { ...buildPayload(), submittedAt: new Date().toISOString() };
      if (payload.reach.includes('@')) payload.email = payload.reach;

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
      submitBtn.disabled = true;
      submitLabel.textContent = 'Sending…';
      say('Sending your request…', false);

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        say('', false);
        form.hidden = true;
        confirmationText.textContent = successText(payload);
        confirmation.classList.add('is-visible');
        confirmationTitle.focus();
      } catch (err) {
        say(err.name === 'AbortError'
          ? `This is taking too long, and we can't tell if your request arrived. What you typed is still here, so you can try again.${otherWays()}`
          : `Your request was not sent. What you typed is still here, so you can try again.${otherWays()}`, true);
      } finally {
        clearTimeout(timer);
        submitBtn.disabled = false;
        submitLabel.textContent = openLabel;
      }
    });

    resetBtn.addEventListener('click', () => {
      form.reset();
      form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
      confirmation.classList.remove('is-visible');
      form.hidden = false;
      firstField.focus();
    });
  }

  // Puts a calculator or checklist result in the notes box without wiping what the visitor typed.
  const carried = {};
  function carryNote(field, key, text) {
    if (carried[key] && field.value.includes(carried[key])) {
      field.value = field.value.replace(carried[key], () => text);
    } else {
      field.value = [field.value.trim(), text].filter(Boolean).join('\n');
    }
    carried[key] = text;
  }

  // Arrow, Home and End keys for tab lists.
  function setUpTabs(tabs, select) {
    const activate = (tab) => {
      tabs.forEach((t) => {
        t.setAttribute('aria-selected', String(t === tab));
        t.tabIndex = t === tab ? 0 : -1;
      });
      select(tab);
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', (e) => {
        const next = {
          ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1
        }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        const target = tabs[(next + tabs.length) % tabs.length];
        activate(target);
        target.focus();
      });
    });
    activate(tabs[0]);
    return activate;
  }

  function setUpNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    const setOpen = (open) => {
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      toggle.innerHTML = `<i class="fa-solid ${open ? 'fa-xmark' : 'fa-bars'}" aria-hidden="true"></i>`;
    };
    toggle.addEventListener('click', () => setOpen(!links.classList.contains('is-open')));
    links.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  setUpNav();
  setUpContactOptions();

  return { setUpForm, carryNote, setUpTabs };
})();
