(() => {
  const site = window.ObsidianSite;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', (window.scrollY || 0) > 24);
  }, { passive: true });
  header.classList.toggle('is-scrolled', (window.scrollY || 0) > 24);

  // Before / After Network Tabs
  const tabBefore = document.getElementById('tabBefore');
  const tabAfter = document.getElementById('tabAfter');
  const panelBefore = document.getElementById('panelBefore');
  const panelAfter = document.getElementById('panelAfter');

  const selectNetworkTab = site.setUpTabs([tabBefore, tabAfter], (tab) => {
    panelBefore.hidden = tab !== tabBefore;
    panelAfter.hidden = tab !== tabAfter;
  });

  document.getElementById('switchToAfterBtn').addEventListener('click', () => {
    selectNetworkTab(tabAfter);
    tabAfter.focus();
  });

  document.getElementById('chooseLockdownBtn').addEventListener('click', () => {
    document.getElementById('b2cOffer').value = 'LOCKDOWN';
    const notes = document.getElementById('b2cNotes');
    if (!notes.value.trim()) {
      notes.value = 'LOCKDOWN: Looking to book the $149 flat-rate Calgary Home Wi-Fi & Scam Lockdown.';
    }
    document.getElementById('contact').scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    setTimeout(() => document.getElementById('b2cName').focus({ preventScroll: true }), 400);
  });

  // Router Qualification Checker
  const routerData = {
    customer: {
      title: 'Ideal fit (Tier A): Full network-level lockdown in under 45 minutes.',
      desc: 'Customer-owned routers (TP-Link Deco/Archer, Asus, Eero, Ubiquiti) support native Guest/IoT isolation and encrypted DNS directly on the router.'
    },
    rogers: {
      title: 'Qualifies (Tier B): Guided Rogers Xfinity setup plus device encrypted DNS.',
      desc: 'We configure separate guest and primary SSIDs via the Rogers Xfinity app, harden wireless settings, and deploy encrypted DNS profiles on your key devices.'
    },
    telus: {
      title: 'Qualifies (Tier B): Guest Wi-Fi isolation plus endpoint DNS protection.',
      desc: 'We harden your Telus Wi-Fi Hub or Boost 6, enable Guest Wi-Fi for smart devices, and add encrypted DNS on phones and laptops (or configure bridge mode).'
    },
    legacy: {
      title: 'Upgrade recommended first: Pre-2019 ISP rental gateways are restricted.',
      desc: 'Older ISP rentals often lack stable Guest isolation and modern encryption. We recommend picking up a $100 to $180 modern router first so your lockdown lasts.'
    }
  };

  const routerSelect = document.getElementById('routerSelect');
  const routerVerdictTitle = document.getElementById('routerVerdictTitle');
  const routerVerdictDesc = document.getElementById('routerVerdictDesc');

  function updateRouterVerdict() {
    const info = routerData[routerSelect.value] || routerData.customer;
    routerVerdictTitle.textContent = info.title;
    routerVerdictDesc.textContent = info.desc;
  }

  routerSelect.addEventListener('change', updateRouterVerdict);
  updateRouterVerdict();

  document.getElementById('applyRouterBtn').addEventListener('click', () => {
    const label = routerSelect.options[routerSelect.selectedIndex].text;
    document.getElementById('b2cOffer').value = 'LOCKDOWN';
    site.carryNote(document.getElementById('b2cNotes'), 'router', `LOCKDOWN router check: ${label}. Please confirm availability for a 60-minute session.`);
    document.getElementById('contact').scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    setTimeout(() => document.getElementById('b2cName').focus({ preventScroll: true }), 400);
  });

  // Carrier Savings Calculator & Dynamic Script Preview
  const carrierSelect = document.getElementById('carrierSelect');
  const serviceSelect = document.getElementById('serviceSelect');
  const billRange = document.getElementById('billRange');
  const billVal = document.getElementById('billVal');
  const savingsRange = document.getElementById('savingsRange');
  const savingsTarget = document.getElementById('savingsTarget');
  const scriptPreviewText = document.getElementById('scriptPreviewText');
  const applySavingsLabel = document.getElementById('applySavingsLabel');

  const fmtCAD = (n) => new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0
  }).format(n);

  function updateSavings() {
    const bill = Number(billRange.value);
    const carrier = carrierSelect.value;
    const service = serviceSelect.value;
    const pct = ((bill - Number(billRange.min)) / (Number(billRange.max) - Number(billRange.min))) * 100;
    billRange.style.setProperty('--pct', `${pct}%`);

    const lowAnnual = Math.round(bill * 0.15 * 12);
    const highAnnual = Math.round(bill * 0.35 * 12);
    const targetMonthly = Math.round(bill * 0.75);

    billVal.textContent = `${fmtCAD(bill)} / month`;
    savingsRange.textContent = `${fmtCAD(lowAnnual)} to ${fmtCAD(highAnnual)} / year`;
    savingsTarget.textContent = `Example range of 15% to 35% off an out-of-contract plan (target rate around ${fmtCAD(targetMonthly)}/month). Actual savings depend on carrier account status.`;
    scriptPreviewText.textContent = `“Hi, I have been a ${carrier} customer reviewing my household budget this week. I am calling to check my cancellation billing date, and I am comparing Calgary ${service} plans with a target of around ${fmtCAD(targetMonthly)}/month. Could you transfer me to Loyalty or Retentions so I can review options before switching?”`;
    applySavingsLabel.textContent = `Request playbook for ${carrier} (SAVINGS)`;

    return { bill, carrier, service, lowAnnual, highAnnual, targetMonthly };
  }

  [carrierSelect, serviceSelect, billRange].forEach((el) => {
    el.addEventListener('input', updateSavings);
    el.addEventListener('change', updateSavings);
  });
  updateSavings();

  document.getElementById('applySavingsBtn').addEventListener('click', () => {
    const s = updateSavings();
    document.getElementById('b2cOffer').value = 'SAVINGS-DIY';
    site.carryNote(document.getElementById('b2cNotes'), 'savings', `SAVINGS: Currently paying ${fmtCAD(s.bill)}/month with ${s.carrier} (${s.service}). Target rate around ${fmtCAD(s.targetMonthly)}/month.`);
    document.getElementById('contact').scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    setTimeout(() => document.getElementById('b2cName').focus({ preventScroll: true }), 400);
  });

  // Contact form (settings are in config.js, sending is in shared.js)
  const byId = (id) => document.getElementById(id);
  site.setUpForm({
    form: byId('b2cForm'),
    status: byId('b2cStatus'),
    submitBtn: byId('b2cSubmitBtn'),
    submitLabel: byId('b2cSubmitLabel'),
    openLabel: 'Send request',
    closedNote: byId('formClosed'),
    confirmation: byId('b2cConfirmation'),
    confirmationTitle: byId('b2cConfirmTitle'),
    confirmationText: byId('b2cConfirmText'),
    resetBtn: byId('b2cResetBtn'),
    required: ['b2cName', 'b2cReach', 'b2cNotes'].map(byId),
    reach: byId('b2cReach'),
    buildPayload: () => ({
      name: byId('b2cName').value.trim(),
      reach: byId('b2cReach').value.trim(),
      offer: byId('b2cOffer').value,
      area: byId('b2cArea').value.trim(),
      notes: byId('b2cNotes').value.trim(),
      source: 'obsidian-b2c-home'
    }),
    successText: (p) => `Thanks, ${p.name}. Your ${p.offer} request was sent. We will follow up at ${p.reach} within one business day.`
  });
})();
