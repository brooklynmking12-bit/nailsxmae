/**
 * MAREN Private Nail Studio — Service Estimator & Square Appointments Handoff
 * Supports 'demo', 'appointments_redirect', and 'appointments_embed' via square-config.js
 */

(function () {
  const CFG = window.STUDIO_CONFIG;
  const SQ = CFG.square;

  const SERVICES = [
    {
      id: 'gel-manicure',
      num: '01',
      name: 'Gel Manicure',
      price: 30,
      priceType: 'starting',
      duration: 60,
      description: 'Natural nail shaping, dry cuticle care, balanced base coat, solid gel color cured under LED, and cuticle oil. Price varies by design.'
    },
    {
      id: 'gel-pedicure',
      num: '02',
      name: 'Gel Pedicure',
      price: 35,
      priceType: 'starting',
      duration: 60,
      description: 'Warm mineral soak, callus smoothing, precise cuticle work and shaping, high-gloss gel color, and lotion finish. Price varies by design.'
    },
    {
      id: 'builder-gel-overlay',
      num: '03',
      name: 'Builder Gel Overlay',
      price: 40,
      priceType: 'starting',
      duration: 75,
      description: 'Structured builder gel applied over natural nails for durable strength and clean shape retention. Price varies depending on design.'
    },
    {
      id: 'gel-x-full-set',
      num: '04',
      name: 'Gel-X Full Set',
      price: 40,
      priceType: 'starting',
      duration: 120,
      description: 'Full-cover soft gel extensions fitted in your preferred length and shape with solid gel color. Price varies depending on design.'
    },
    {
      id: 'gel-x-removal',
      num: '05',
      name: 'Gel-X Removal',
      price: 20,
      priceType: 'flat',
      allowDeposit: false,
      duration: 45,
      description: 'Damage-free acetone soak-off with zero prying or over-filing. $20 standalone (Mon–Fri only — DM to book) or $15 when booked as an add-on with a new set.'
    }
  ];

  const DESIGN_ADDONS = [
    {
      id: 'solid',
      label: 'Solid Color',
      priceText: 'Included',
      durationText: 'No extra time',
      description: 'Single solid gel polish included with every base service.',
      fixedPrice: 0,
      duration: 0,
      extraDeposit: 0,
      exclusive: true
    },
    {
      id: 'tier-1',
      label: 'Tier 1 · Simple Art',
      priceText: '+$5.00',
      durationText: '~+15 min',
      description: 'Minimalist line art, dots, or light gems on 2 accent nails.',
      fixedPrice: 5,
      duration: 15,
      extraDeposit: 0
    },
    {
      id: 'tier-2',
      label: 'Tier 2 · Detailed Art / Chrome',
      priceText: '+$10.00',
      durationText: '~+30 min',
      description: 'French tips, aura look, full-set chrome, or light charms (up to 4 nails).',
      fixedPrice: 10,
      duration: 30,
      extraDeposit: 0
    },
    {
      id: 'tier-3',
      label: 'Tier 3 · Intricate / 3D / Junk',
      priceText: '+$20.00+',
      durationText: '~+45 min',
      description: 'Heavy 3D art, layered designs, or heavy charms/bling. +$5 deposit ($15 total) to hold extended time.',
      fixedPrice: 20,
      duration: 45,
      extraDeposit: 5,
      variable: true
    }
  ];

  const state = {
    selectedServiceId: 'gel-manicure',
    selectedAddonId: 'solid',
    embedMounted: false
  };

  const money = (n) => `$${Number(n).toFixed(2)}`;
  const shortMoney = (n) => {
    const num = Number(n);
    return Number.isInteger(num) ? `$${num}` : `$${num.toFixed(2)}`;
  };
  const roundCents = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

  function getTotals() {
    const service = SERVICES.find((s) => s.id === state.selectedServiceId) || SERVICES[0];
    const addon = DESIGN_ADDONS.find((a) => a.id === state.selectedAddonId) || DESIGN_ADDONS[0];
    const hasVariable = service.priceType === 'starting' || Boolean(addon.variable);
    const serviceTotal = service.price + addon.fixedPrice;
    const totalDuration = service.duration + addon.duration;
    const isFlatExact = service.priceType === 'flat' && !addon.variable;
    const priceSuffix = isFlatExact ? ' flat' : '+';
    const extraDeposit = addon.extraDeposit || 0;
    const requiredDeposit = SQ.depositAmount + extraDeposit;
    const canDeposit = service.allowDeposit !== false && serviceTotal > requiredDeposit;
    const chargeToday = canDeposit ? requiredDeposit : serviceTotal;
    const dueLater = Math.max(0, roundCents(serviceTotal - chargeToday));

    return {
      service,
      addon,
      hasVariable,
      isFlatExact,
      serviceTotal,
      totalDuration,
      priceSuffix,
      extraDeposit,
      requiredDeposit,
      canDeposit,
      chargeToday,
      dueLater
    };
  }

  function getTier3Deposit() {
    const tier3 = DESIGN_ADDONS.find((a) => a.id === 'tier-3');
    return SQ.depositAmount + (tier3 ? tier3.extraDeposit : 0);
  }

  function hydrateBrand() {
    const baseDeposit = shortMoney(SQ.depositAmount);
    const tier3Deposit = shortMoney(getTier3Deposit());

    document.getElementById('brandWordmark').textContent = CFG.brandWordmark;
    document.getElementById('brandDescriptor').textContent = CFG.brandDescriptor;
    document.getElementById('heroCityLine').textContent = CFG.cityLine;
    document.getElementById('heroIntro').textContent = CFG.studioIntro;
    document.getElementById('heroHours').textContent = CFG.hoursDetail;
    document.getElementById('studioLocation').textContent = CFG.locationDetail;
    document.getElementById('studioHours').textContent = CFG.hoursDetail;
    document.getElementById('studioInstagram').textContent = CFG.instagramHandle;
    document.getElementById('studioEmail').textContent = CFG.contactEmail;
    document.getElementById('footerWordmark').textContent = CFG.brandWordmark;
    document.getElementById('footerDescriptor').textContent = `${CFG.brandDescriptor} · By Appointment`;
    document.getElementById('footerCopyName').textContent = CFG.brandWordmark;
    document.getElementById('yearSpan').textContent = String(new Date().getFullYear());

    document.getElementById('topBannerText').textContent =
      `Now Booking · ${baseDeposit} Base Deposit (${tier3Deposit} Tier 3) · By Appointment Only`;
    document.getElementById('heroDeposit').textContent =
      `${baseDeposit} ${SQ.depositMethod} · Applied`;
    document.getElementById('servicesDepositCopy').textContent =
      `${baseDeposit} non-refundable base deposit (${tier3Deposit} for Tier 3 sets)`;
    document.getElementById('stepDepositCopy').textContent =
      `${baseDeposit} base / ${tier3Deposit} for Tier 3 sets`;
    document.getElementById('studioCheckoutNote').textContent =
      `${baseDeposit} base deposit (${tier3Deposit} for Tier 3 sets) via ${SQ.depositMethod} through Square Appointments. Remaining balance is due at the studio.`;
    const removalService = SERVICES.find((s) => s.id === 'gel-x-removal');
    const removalPrice = removalService ? money(removalService.price) : '$20.00';
    document.getElementById('policyDepositText').textContent =
      `A ${money(SQ.depositAmount)} non-refundable deposit (${money(getTier3Deposit())} for Tier 3 sets) secures every appointment via Square Appointments (except ${removalPrice} standalone Gel-X removals, Mon–Fri only — DM to book, paid in full) and is deducted from your service total. Rescheduling or cancelling is complimentary with at least 24 hours notice.`;

    const statusTag = document.getElementById('sqStatusTag');
    const footerNote = document.getElementById('footerModeNote');
    const drawer = document.getElementById('checkoutDrawer');
    const embedView = document.getElementById('sqEmbedView');
    const redirectView = document.getElementById('sqRedirectView');
    const demoNotice = document.getElementById('sqDemoNotice');
    const redirectLink = document.getElementById('sqRedirectLink');
    const fallbackLink = document.getElementById('sqEmbedFallbackLink');
    const missingUrlNote = document.getElementById('sqMissingUrlNote');

    drawer.classList.toggle('is-embed', SQ.mode === 'appointments_embed');

    if (SQ.mode === 'appointments_embed') {
      statusTag.textContent = 'Square Live';
      footerNote.textContent = `${baseDeposit} Deposit · Square Appointments`;
      embedView.hidden = false;
      redirectView.hidden = true;
      demoNotice.hidden = true;

      if (SQ.bookingUrl) {
        fallbackLink.href = SQ.bookingUrl;
        fallbackLink.hidden = false;
      } else {
        fallbackLink.hidden = true;
      }
    } else if (SQ.mode === 'appointments_redirect') {
      statusTag.textContent = 'Square Live';
      footerNote.textContent = `${baseDeposit} Deposit · Square Appointments`;
      embedView.hidden = true;
      redirectView.hidden = false;
      demoNotice.hidden = true;

      if (SQ.bookingUrl) {
        redirectLink.href = SQ.bookingUrl;
        redirectLink.removeAttribute('aria-disabled');
        redirectLink.classList.remove('is-disabled');
        missingUrlNote.hidden = true;
      } else {
        redirectLink.href = '#';
        redirectLink.setAttribute('aria-disabled', 'true');
        redirectLink.classList.add('is-disabled');
        missingUrlNote.hidden = false;
      }
    } else {
      statusTag.textContent = 'Preview Mode';
      footerNote.textContent = `Square Appointments (Preview)`;
      embedView.hidden = true;
      redirectView.hidden = false;
      demoNotice.hidden = false;
      missingUrlNote.hidden = true;
      redirectLink.href = '#';
      redirectLink.removeAttribute('aria-disabled');
      redirectLink.classList.remove('is-disabled');
    }
  }

  function renderServices() {
    const list = document.getElementById('serviceList');
    list.innerHTML = SERVICES.map((s) => {
      const active = s.id === state.selectedServiceId;
      const priceLabel = s.priceType === 'flat' ? `${money(s.price)}` : `${money(s.price)}+`;
      const priceSub = s.priceType === 'flat' ? 'Flat Rate' : 'Starting at';
      return `
        <div class="service-row ${active ? 'selected' : ''}" data-service-id="${s.id}" role="listitem">
          <span class="row-num">${s.num}</span>
          <div class="row-title"><h3>${s.name}</h3></div>
          <p class="row-desc">${s.description}</p>
          <span class="row-duration">~${s.duration} min</span>
          <span class="row-price"><span class="row-price-sub">${priceSub}</span>${priceLabel}</span>
          <button type="button" class="row-select-btn" aria-pressed="${active}">
            ${active ? 'Selected' : 'Select'}
          </button>
        </div>
      `;
    }).join('');

    list.querySelectorAll('.service-row').forEach((row) => {
      row.addEventListener('click', () => {
        state.selectedServiceId = row.dataset.serviceId;
        renderServices();
        updateSummaryUI();
      });
    });
  }

  function renderDesignAddons() {
    const container = document.getElementById('designTierList');
    container.innerHTML = DESIGN_ADDONS.map((d) => {
      const active = d.id === state.selectedAddonId;
      return `
        <button type="button" class="tier-btn ${active ? 'selected' : ''}" data-addon-id="${d.id}" role="radio" aria-checked="${active}">
          <div class="tier-top">
            <span class="tier-label">${d.label}</span>
            <span class="tier-price">${d.priceText}</span>
          </div>
          <span class="tier-desc">${d.description}</span>
          <span class="tier-time">${d.durationText}</span>
        </button>
      `;
    }).join('');

    container.querySelectorAll('.tier-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedAddonId = btn.dataset.addonId;
        renderDesignAddons();
        updateSummaryUI();
      });
    });
  }

  function updateSummaryUI() {
    const t = getTotals();
    const hasDesignTier = !t.addon.exclusive;
    const addonSuffix = hasDesignTier ? ` + ${t.addon.label}` : '';
    const priceLabel = t.isFlatExact
      ? `${money(t.serviceTotal)} flat`
      : `Starting at ${money(t.serviceTotal)}`;

    document.getElementById('inlineSummaryText').textContent =
      `Selected: ${t.service.name}${addonSuffix} · ~${t.totalDuration} min · ${priceLabel}`;
    document.getElementById('inlineBookBtn').textContent = t.canDeposit
      ? `Book on Square — ${money(t.requiredDeposit)} Deposit`
      : `Book on Square — ${money(t.serviceTotal)}`;

    document.getElementById('barTitle').textContent = `${t.service.name}${addonSuffix}`;
    document.getElementById('barMeta').textContent = `~${t.totalDuration} min · ${priceLabel}`;
    document.getElementById('barBookBtn').textContent = t.canDeposit
      ? `Book (${money(t.requiredDeposit)} Deposit)`
      : `Book (${money(t.serviceTotal)})`;

    const lines = [
      `<div class="summary-line"><span>${t.service.name}${t.service.priceType === 'starting' ? ' (starting)' : ' (flat)'}</span><span>${money(t.service.price)}${t.service.priceType === 'starting' ? '+' : ''}</span></div>`
    ];
    if (hasDesignTier) {
      lines.push(`<div class="summary-line"><span>${t.addon.label}</span><span>${t.addon.priceText}</span></div>`);
    } else {
      lines.push(`<div class="summary-line"><span>Design: ${t.addon.label}</span><span>${t.addon.priceText}</span></div>`);
    }
    document.getElementById('summaryLines').innerHTML = lines.join('');
    document.getElementById('summaryTotal').textContent = `${money(t.serviceTotal)}${t.priceSuffix}`;
    document.getElementById('summaryDuration').textContent = `~${t.totalDuration} min`;

    const depositNote = document.getElementById('dueNowLabel');
    if (t.canDeposit) {
      depositNote.textContent = t.extraDeposit > 0
        ? `Deposit due on Square (base + ${shortMoney(t.extraDeposit)} Tier 3)`
        : 'Deposit due on Square';
    } else {
      depositNote.textContent = 'Full flat total due on Square';
    }

    document.getElementById('dueNowAmount').textContent = money(t.chargeToday);
    document.getElementById('dueLaterAmount').textContent =
      t.dueLater > 0 ? `${money(t.dueLater)}${t.hasVariable ? '+' : ''}` : '$0.00';
  }

  function mountSquareEmbedOnce() {
    if (SQ.mode !== 'appointments_embed' || state.embedMounted) return;
    const mount = document.getElementById('squareWidgetMount');
    if (!mount) return;

    if (!SQ.embedScriptUrl) {
      mount.innerHTML =
        '<p class="sq-copy sq-empty-msg">Add your Square Appointments <code>embedScriptUrl</code> in <code>square-config.js</code> to display the live booking calendar here.</p>';
      state.embedMounted = true;
      return;
    }

    mount.innerHTML = '';
    const script = document.createElement('script');
    script.src = SQ.embedScriptUrl;
    script.async = true;
    mount.appendChild(script);
    state.embedMounted = true;
  }

  function openDrawer() {
    const feedback = document.getElementById('sqDemoFeedback');
    if (feedback) feedback.hidden = true;
    document.getElementById('drawerBackdrop').hidden = false;
    document.getElementById('checkoutDrawer').hidden = false;
    document.body.style.overflow = 'hidden';
    updateSummaryUI();
    mountSquareEmbedOnce();
  }

  function closeDrawer() {
    document.getElementById('drawerBackdrop').hidden = true;
    document.getElementById('checkoutDrawer').hidden = true;
    document.body.style.overflow = '';
  }

  function setupStickyBarVisibility() {
    const bar = document.getElementById('bookingBar');
    const hero = document.querySelector('.hero');
    const observer = new IntersectionObserver(
      (entries) => {
        bar.hidden = entries[0].isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(hero);
  }

  function bindEvents() {
    ['headerBookBtn', 'heroBookBtn', 'inlineBookBtn', 'footerBookBtn', 'barBookBtn'].forEach((id) => {
      document.getElementById(id).addEventListener('click', openDrawer);
    });

    document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
    document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);
    document.getElementById('editSelectionBtn').addEventListener('click', () => {
      closeDrawer();
      document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('sqRedirectLink').addEventListener('click', (e) => {
      if (SQ.mode === 'demo') {
        e.preventDefault();
        const feedback = document.getElementById('sqDemoFeedback');
        feedback.hidden = false;
      } else if (SQ.mode === 'appointments_redirect' && !SQ.bookingUrl) {
        e.preventDefault();
        document.getElementById('sqMissingUrlNote').hidden = false;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !document.getElementById('checkoutDrawer').hidden) {
        closeDrawer();
      }
    });
  }

  hydrateBrand();
  renderServices();
  renderDesignAddons();
  updateSummaryUI();
  bindEvents();
  setupStickyBarVisibility();
})();
