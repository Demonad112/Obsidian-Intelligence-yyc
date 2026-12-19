const OBSIDIAN_CONFIG = {
  FORM_ENDPOINT_URL: '', // Drop in a Formspree, Make, or n8n webhook URL to enable live JSON POST
  BOOKING_CALENDAR_URL: '' // Optional Cal.com or Calendly URL for direct slot booking
};

(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header scroll separation + subtle hero parallax
  const header = document.getElementById('siteHeader');
  const heroStage = document.getElementById('heroStage');
  let ticking = false;

  function updateScroll() {
    const y = window.scrollY || 0;
    header.classList.toggle('is-scrolled', y > 24);
    if (!prefersReduced && heroStage && y < 900) {
      const offset = Math.min(y * 0.08, 44);
      const scale = 1 + Math.min(y * 0.00018, 0.045);
      heroStage.style.setProperty('--hero-parallax', `${offset.toFixed(1)}px`);
      heroStage.style.setProperty('--hero-scale', scale.toFixed(3));
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }, { passive: true });
  updateScroll();

  // Lightweight Hero Neural Mesh Canvas (disabled on reduced motion)
  const canvas = document.getElementById('neuralCanvas');
  if (canvas && !prefersReduced && window.innerWidth >= 640) {
    const ctx = canvas.getContext('2d');
    const heroEl = document.getElementById('top');
    let nodes = [];
    let w = 0;
    let h = 0;
    const mouse = { x: -9999, y: -9999 };
    let rafId = null;

    function resizeCanvas() {
      const rect = heroEl.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(34, Math.max(18, Math.floor(w / 42)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.24,
        r: Math.random() * 1.4 + 0.8
      }));
    }

    function drawFrame() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        const mdx = mouse.x - a.x;
        const mdy = mouse.y - a.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 180) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(120, 198, 255, ${(1 - mdist / 180) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 155) {
            const alpha = (1 - d / 155) * 0.14;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(200, 174, 118, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(120, 198, 255, 0.45)' : 'rgba(200, 174, 118, 0.35)';
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(drawFrame);
    }

    heroEl.addEventListener('pointermove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }, { passive: true });

    heroEl.addEventListener('pointerleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    }, { passive: true });

    window.addEventListener('resize', resizeCanvas);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        drawFrame();
      }
    });

    resizeCanvas();
    drawFrame();
  }

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    navToggle.innerHTML = open
      ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation menu');
      navToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });
  });

  // Scroll reveal
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('is-pending');
      observer.observe(el);
    });
  }

  // 1. Live AI Receptionist Simulator
  const scenarios = {
    noheat: {
      title: 'HVAC after-hours dispatch',
      latency: 'Turn speed: 340 ms',
      turns: [
        { role: 'Caller', text: '“It is minus 24 in Lake Bonavista and our furnace just shut off.”' },
        { role: 'AI Agent', text: '“I can get an on-call technician scheduled tonight. Is the thermostat screen blank, or is the blower still running?”' },
        { role: 'Caller', text: '“Screen is on, just blowing cold air.”' },
        { role: 'AI Agent', text: '“Got it. I have booked the 7:30 pm emergency slot at your address and texted the on-call tech now.”' }
      ],
      actions: [
        { icon: 'fa-bolt', title: 'Emergency priority flagged', detail: 'Severity: Critical no-heat (AB winter)' },
        { icon: 'fa-location-dot', title: 'Service zone verified', detail: 'Calgary SE, 18 min from shop bay' },
        { icon: 'fa-calendar-check', title: 'Dispatch slot booked', detail: 'Tonight at 7:30 pm MST' },
        { icon: 'fa-comment-sms', title: 'On-call technician alerted', detail: 'SMS summary sent with fault notes' }
      ]
    },
    leak: {
      title: 'Plumbing emergency intake',
      latency: 'Turn speed: 310 ms',
      turns: [
        { role: 'Caller', text: '“There is water pooling under our main shutoff valve in Okotoks.”' },
        { role: 'AI Agent', text: '“Turn the valve clockwise gently only if it feels safe, and I will hold our next urgent arrival window for you.”' },
        { role: 'Caller', text: '“Okay, drip slowed down. How soon can someone come?”' },
        { role: 'AI Agent', text: '“Our truck in the Foothills corridor can arrive by 8:15 am. I just sent a text confirmation link for photos.”' }
      ],
      actions: [
        { icon: 'fa-droplet', title: 'Active leak triage complete', detail: 'Safety shutoff guidance logged' },
        { icon: 'fa-location-dot', title: 'Corridor routing matched', detail: 'Okotoks zone assigned to truck #2' },
        { icon: 'fa-camera', title: 'Photo intake link sent', detail: 'SMS upload attached to job ticket' },
        { icon: 'fa-file-invoice', title: 'Estimate record opened', detail: 'CRM synced before 8:00 am standup' }
      ]
    },
    panel: {
      title: 'Commercial electrical quote',
      latency: 'Turn speed: 365 ms',
      turns: [
        { role: 'Caller', text: '“We need a 200-amp sub-panel quote for a bay off Barlow Trail.”' },
        { role: 'AI Agent', text: '“Happy to set up a walkthrough. Do you have existing load calculations or preferred walkthrough days?”' },
        { role: 'Caller', text: '“No load calc yet. Tuesday morning works best.”' },
        { role: 'AI Agent', text: '“Booked for Tuesday at 9:00 am with the estimator. Your company details and bay address are confirmed.”' }
      ],
      actions: [
        { icon: 'fa-building', title: 'Commercial lead qualified', detail: 'Scope: 200A sub-panel upgrade' },
        { icon: 'fa-calendar-check', title: 'Estimator walkthrough booked', detail: 'Tuesday 9:00 am MST calendar invite' },
        { icon: 'fa-envelope', title: 'Pre-visit checklist sent', detail: 'Requests panel photo & utility bill' },
        { icon: 'fa-database', title: 'Pipeline deal created', detail: 'Est. ticket logged in sales board' }
      ]
    }
  };

  let activeScenario = 'noheat';
  let simTimers = [];
  const feedEl = document.getElementById('transcriptFeed');
  const actionListEl = document.getElementById('actionList');
  const simTitleEl = document.getElementById('simScenarioTitle');
  const simLatencyEl = document.getElementById('simLatency');
  const simProgressBar = document.getElementById('simProgressBar');
  const simPlayBtn = document.getElementById('simPlayBtn');

  function clearSimTimers() {
    simTimers.forEach((id) => clearTimeout(id));
    simTimers = [];
  }

  function renderScenario(key, instant = false) {
    clearSimTimers();
    activeScenario = key;
    const data = scenarios[key];
    simTitleEl.textContent = data.title;
    simLatencyEl.textContent = data.latency;
    simProgressBar.style.width = '0%';

    feedEl.innerHTML = data.turns.map((t, idx) => `
      <div class="turn-row" data-turn="${idx}">
        <span class="turn-speaker ${t.role === 'AI Agent' ? 'is-ai' : ''}">${t.role}</span>
        <p class="turn-text">${t.text}</p>
      </div>
    `).join('');

    actionListEl.innerHTML = data.actions.map((a, idx) => `
      <li class="action-item" data-act="${idx}">
        <span class="action-icon"><i class="fa-solid ${a.icon}" aria-hidden="true"></i></span>
        <div>
          <p class="action-title">${a.title}</p>
          <p class="action-detail">${a.detail}</p>
        </div>
      </li>
    `).join('');

    if (instant || prefersReduced) {
      feedEl.querySelectorAll('.turn-row').forEach((el) => el.classList.add('is-active'));
      actionListEl.querySelectorAll('.action-item').forEach((el) => el.classList.add('is-done'));
      simProgressBar.style.width = '100%';
      return;
    }

    const totalSteps = data.turns.length;
    data.turns.forEach((_, idx) => {
      const id = setTimeout(() => {
        const turn = feedEl.querySelector(`[data-turn="${idx}"]`);
        const act = actionListEl.querySelector(`[data-act="${idx}"]`);
        if (turn) turn.classList.add('is-active');
        if (act) act.classList.add('is-done');
        simProgressBar.style.width = `${((idx + 1) / totalSteps) * 100}%`;
      }, 260 + idx * 780);
      simTimers.push(id);
    });
  }

  document.querySelectorAll('.sim-scenario-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sim-scenario-btn').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderScenario(btn.dataset.scenario, false);
    });
  });

  simPlayBtn.addEventListener('click', () => renderScenario(activeScenario, false));
  renderScenario('noheat', true);

  // 2. Interactive Architecture Blueprint
  const layers = {
    voice: {
      icon: 'fa-phone-volume',
      title: 'Voice and intake',
      desc: 'Dedicated local Calgary numbers route overflow and after-hours calls through an AI receptionist trained on your services, pricing guardrails, and dispatch zones before handing clean summaries to your crew.',
      flow: ['Incoming call (403 / 587)', 'Intent & zone routing', 'Calendar + SMS + CRM'],
      specs: [
        ['Overflow failover', 'Warm transfer to on-call tech for critical emergencies'],
        ['Transcript logging', 'Full summary synced within seconds of hang-up'],
        ['Calendar integration', 'Microsoft 365, Google Calendar, and field service tools'],
        ['After-hours coverage', '24/7 intake with zero voicemail drop']
      ]
    },
    identity: {
      icon: 'fa-id-badge',
      title: 'Identity and Microsoft 365',
      desc: 'Every user receives an individual account secured with multi-factor authentication, role-scoped SharePoint folders for active jobs, and clean device policies across shop desktops and truck tablets.',
      flow: ['User sign-in + MFA', 'Conditional access policy', 'Role-scoped job files'],
      specs: [
        ['Account hygiene', 'Zero shared logins across office or field crews'],
        ['Offboarding SLA', 'Same-hour access revocation when staff leave'],
        ['Email protection', 'SPF, DKIM, and DMARC configured to block spoofing'],
        ['Licensing audit', 'Eliminates unused Microsoft 365 seats monthly']
      ]
    },
    security: {
      icon: 'fa-shield-halved',
      title: 'Huntress endpoint defense',
      desc: 'Combines automated endpoint monitoring with human threat analysts who detect ransomware staging, malicious macros, and persistence mechanisms before they spread across your office network.',
      flow: ['Laptop / server agent', '24/7 threat analysis', 'Automated host isolation'],
      specs: [
        ['EDR coverage', 'Managed Windows & macOS endpoint detection'],
        ['Containment action', 'Isolates compromised machines automatically'],
        ['Phishing defense', 'Monitors inbox rules and suspicious login locations'],
        ['Patch visibility', 'Automated OS and browser update compliance']
      ]
    },
    backup: {
      icon: 'fa-cloud-arrow-up',
      title: 'Immutable 3-2-1 backup',
      desc: 'Protects accounting records, estimating spreadsheets, SharePoint libraries, and mailboxes with versioned offsite snapshots that attackers cannot encrypt or delete.',
      flow: ['M365 & server files', 'Encrypted immutable vault', 'Quarterly restore drill'],
      specs: [
        ['Retention policy', 'Daily point-in-time recovery across active data'],
        ['Ransomware defense', 'Immutable copies locked against deletion'],
        ['Verification cadence', 'Quarterly test restores documented in writing'],
        ['Data residency', 'Canadian cloud storage options available']
      ]
    },
    cctv: {
      icon: 'fa-video',
      title: 'Shop CCTV and yard access',
      desc: 'Commercial-grade cameras tuned for harsh Alberta winters, clear license-plate capture at yard gates, encrypted local NVR retention, and instant mobile alerts after closing hours.',
      flow: ['Weather-rated cameras', 'Encrypted NVR storage', 'Owner mobile alerts'],
      specs: [
        ['Night performance', 'Low-light optics for winter dusk and unlit bays'],
        ['Alert rules', 'Line-crossing & yard motion windows after hours'],
        ['Retention sizing', '30 to 90 days continuous local recording'],
        ['Remote viewing', 'Encrypted mobile access without open router ports']
      ]
    }
  };

  const layerIcon = document.getElementById('layerIcon');
  const layerTitle = document.getElementById('layerTitle');
  const layerDesc = document.getElementById('layerDesc');
  const flowNode1 = document.getElementById('flowNode1');
  const flowNode2 = document.getElementById('flowNode2');
  const flowNode3 = document.getElementById('flowNode3');
  const layerSpecs = document.getElementById('layerSpecs');

  function selectLayer(key) {
    const d = layers[key];
    layerIcon.className = `fa-solid ${d.icon}`;
    layerTitle.textContent = d.title;
    layerDesc.textContent = d.desc;
    flowNode1.textContent = d.flow[0];
    flowNode2.textContent = d.flow[1];
    flowNode3.textContent = d.flow[2];
    layerSpecs.innerHTML = d.specs.map(([k, v]) => `
      <li><span class="spec-key">${k}</span><span class="spec-val">${v}</span></li>
    `).join('');
  }

  document.querySelectorAll('.stack-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.stack-tab').forEach((t) => {
        t.setAttribute('aria-selected', String(t === tab));
      });
      selectLayer(tab.dataset.layer);
    });
  });
  selectLayer('voice');

  // 3. ROI Calculator
  const tradeDefaults = {
    HVAC: { missed: 8, value: 1400, close: 35, hours: 7 },
    Plumbing: { missed: 10, value: 750, close: 40, hours: 6 },
    Electrical: { missed: 7, value: 1850, close: 30, hours: 8 },
    Roofing: { missed: 5, value: 8500, close: 25, hours: 9 },
    General: { missed: 6, value: 3200, close: 30, hours: 8 }
  };

  let activeTrade = 'HVAC';
  const missedEl = document.getElementById('missedCalls');
  const valueEl = document.getElementById('jobValue');
  const closeEl = document.getElementById('closeRate');
  const hoursEl = document.getElementById('adminHours');
  const missedVal = document.getElementById('missedCallsVal');
  const valueVal = document.getElementById('jobValueVal');
  const closeVal = document.getElementById('closeRateVal');
  const hoursVal = document.getElementById('adminHoursVal');
  const annualRecoveryEl = document.getElementById('annualRecovery');
  const monthlyRecoveryEl = document.getElementById('monthlyRecovery');
  const annualHoursEl = document.getElementById('annualHours');
  const recoveryBar = document.getElementById('recoveryBar');
  const applyCalcLabel = document.getElementById('applyCalcLabel');

  const fmtCAD = (n) => new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0
  }).format(n);

  function syncSliderFill(input) {
    const min = Number(input.min);
    const max = Number(input.max);
    const pct = ((Number(input.value) - min) / (max - min)) * 100;
    input.style.setProperty('--pct', `${pct}%`);
  }

  function computeROI() {
    const missed = Number(missedEl.value);
    const avgVal = Number(valueEl.value);
    const closePct = Number(closeEl.value) / 100;
    const hrsWk = Number(hoursEl.value);

    missedVal.textContent = `${missed} ${missed === 1 ? 'call' : 'calls'}`;
    valueVal.textContent = fmtCAD(avgVal);
    closeVal.textContent = `${Math.round(closePct * 100)}%`;
    hoursVal.textContent = `${hrsWk} hrs`;

    const recoveredAnnual = missed * 52 * avgVal * closePct * 0.70;
    const recoveredMonthly = recoveredAnnual / 12;
    const annualHrs = hrsWk * 52;

    annualRecoveryEl.textContent = fmtCAD(recoveredAnnual);
    monthlyRecoveryEl.textContent = fmtCAD(recoveredMonthly);
    annualHoursEl.textContent = `${annualHrs.toLocaleString('en-CA')} hrs`;
    applyCalcLabel.textContent = `Carry ${fmtCAD(recoveredAnnual)} estimate to audit`;

    const barPct = Math.max(12, Math.min(100, (recoveredAnnual / 400000) * 100));
    recoveryBar.style.width = `${barPct.toFixed(1)}%`;

    [missedEl, valueEl, closeEl, hoursEl].forEach(syncSliderFill);
    return { recoveredAnnual, annualHrs, missed, avgVal };
  }

  document.querySelectorAll('.trade-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTrade = btn.dataset.trade;
      document.querySelectorAll('.trade-btn').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      const preset = tradeDefaults[activeTrade];
      if (preset) {
        missedEl.value = preset.missed;
        valueEl.value = preset.value;
        closeEl.value = preset.close;
        hoursEl.value = preset.hours;
        computeROI();
      }
    });
  });

  [missedEl, valueEl, closeEl, hoursEl].forEach((input) => {
    input.addEventListener('input', computeROI);
  });
  computeROI();

  document.getElementById('applyCalcBtn').addEventListener('click', () => {
    const result = computeROI();
    document.getElementById('contactTrade').value = activeTrade;
    const note = document.getElementById('contactBottleneck');
    note.value = `We miss roughly ${result.missed} calls/week (avg job ${fmtCAD(result.avgVal)}). Calculator estimates ${fmtCAD(result.recoveredAnnual)} recovered/year and ${result.annualHrs} admin hrs returned.`;
    document.getElementById('contact').scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    setTimeout(() => document.getElementById('contactName').focus({ preventScroll: true }), 450);
  });

  // 4. Readiness Self-Audit
  const gaugeArc = document.getElementById('gaugeArc');
  const auditScoreNum = document.getElementById('auditScoreNum');
  const auditScoreStatus = document.getElementById('auditScoreStatus');
  const auditSummary = document.getElementById('auditSummary');
  const circumference = 263.89;
  const checkboxes = Array.from(document.querySelectorAll('#audit input[type="checkbox"]'));

  function updateAudit() {
    const checked = checkboxes.filter((c) => c.checked);
    const risk = checked.reduce((acc, c) => acc + Number(c.dataset.weight || 0), 0);
    const score = Math.max(0, 100 - risk);
    const offset = circumference - (score / 100) * circumference;

    auditScoreNum.textContent = `${score}/100`;
    gaugeArc.style.strokeDashoffset = offset.toFixed(2);

    if (score >= 85) {
      gaugeArc.style.stroke = '#68D3A1';
      auditScoreStatus.textContent = 'Strong baseline';
      auditScoreStatus.style.color = '#68D3A1';
      auditSummary.textContent = checked.length
        ? `Only ${checked.length} minor gap remains. Worth tightening before peak season.`
        : 'All five core checks look covered. Focus next on workflow automation to save more office hours.';
    } else if (score >= 55) {
      gaugeArc.style.stroke = '#F0B663';
      auditScoreStatus.textContent = 'Moderate exposure';
      auditScoreStatus.style.color = '#F0B663';
      auditSummary.textContent = `${checked.length} checked ${checked.length === 1 ? 'gap leaves' : 'gaps leave'} leads or shop systems exposed. Closing intake and identity gaps removes the fastest risk.`;
    } else {
      gaugeArc.style.stroke = '#F28B82';
      auditScoreStatus.textContent = 'High priority gaps';
      auditScoreStatus.style.color = '#F28B82';
      auditSummary.textContent = `${checked.length} active gaps put revenue and business continuity at risk. Start with MFA, verified backups, and after-hours call capture.`;
    }
    return { score, gaps: checked.map((c) => c.dataset.label) };
  }

  checkboxes.forEach((c) => c.addEventListener('change', updateAudit));
  updateAudit();

  document.getElementById('applyAuditBtn').addEventListener('click', () => {
    const { score, gaps } = updateAudit();
    const note = document.getElementById('contactBottleneck');
    const gapText = gaps.length ? gaps.join('; ') : 'Looking to automate scheduling and verify backups';
    note.value = `Self-audit readiness score: ${score}/100. Priorities flagged: ${gapText}.`;
    document.getElementById('contact').scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    setTimeout(() => document.getElementById('contactName').focus({ preventScroll: true }), 450);
  });

  // 5. Optional Booking Calendar Wiring + Contact Form with Webhook Support
  const bookingUrl = (OBSIDIAN_CONFIG.BOOKING_CALENDAR_URL || '').trim();
  const bookingSlot = document.getElementById('bookingSlot');
  const bookingLink = document.getElementById('bookingLink');
  const confirmBookingLink = document.getElementById('confirmBookingLink');

  if (bookingUrl) {
    bookingLink.href = bookingUrl;
    bookingSlot.hidden = false;
    confirmBookingLink.href = bookingUrl;
    confirmBookingLink.hidden = false;
  }

  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  const submitBtnLabel = document.getElementById('submitBtnLabel');
  const confirmation = document.getElementById('formConfirmation');
  const confirmationText = document.getElementById('confirmationText');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const requiredFields = ['contactName', 'businessName', 'contactReach', 'contactBottleneck']
      .map((id) => document.getElementById(id));

    let firstInvalid = null;
    requiredFields.forEach((el) => {
      const empty = !el.value.trim();
      el.setAttribute('aria-invalid', String(empty));
      if (empty && !firstInvalid) firstInvalid = el;
    });

    if (firstInvalid) {
      statusEl.textContent = 'Complete all required fields highlighted above before sending.';
      firstInvalid.focus();
      return;
    }

    const payload = {
      name: document.getElementById('contactName').value.trim(),
      company: document.getElementById('businessName').value.trim(),
      reach: document.getElementById('contactReach').value.trim(),
      trade: document.getElementById('contactTrade').value,
      bottleneck: document.getElementById('contactBottleneck').value.trim(),
      source: 'obsidian-b2b-site',
      submittedAt: new Date().toISOString()
    };

    const endpoint = (OBSIDIAN_CONFIG.FORM_ENDPOINT_URL || '').trim();

    if (!endpoint) {
      statusEl.textContent = '';
      form.style.display = 'none';
      confirmationText.textContent = `Thanks, ${payload.name}. Your note for ${payload.company} (${payload.trade}) is captured locally in preview mode. Set OBSIDIAN_CONFIG.FORM_ENDPOINT_URL to your Formspree, Make, or n8n webhook to dispatch submissions live.`;
      confirmation.classList.add('is-visible');
      return;
    }

    submitBtn.disabled = true;
    submitBtnLabel.textContent = 'Sending…';
    statusEl.textContent = 'Submitting your review request…';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      statusEl.textContent = '';
      form.style.display = 'none';
      confirmationText.textContent = `Thanks, ${payload.name}. Your brief for ${payload.company} (${payload.trade}) has been sent. We will follow up via ${payload.reach} within one business day.`;
      confirmation.classList.add('is-visible');
    } catch (err) {
      statusEl.textContent = 'Could not reach the submission endpoint. Check your connection and try again, or book a slot directly.';
    } finally {
      submitBtn.disabled = false;
      submitBtnLabel.textContent = 'Request your review';
    }
  });

  document.getElementById('resetFormBtn').addEventListener('click', () => {
    form.reset();
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    confirmation.classList.remove('is-visible');
    form.style.display = 'grid';
    document.getElementById('contactName').focus();
  });
})();
