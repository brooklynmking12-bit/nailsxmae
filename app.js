/**
 * Nails x Mae — Private Nail Studio
 * Service Estimator, Portfolio Lightbox & Square Appointments Handoff
 * Supports 'appointments_redirect' and 'appointments_embed' via square-config.js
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
      description: 'Damage-free acetone soak-off of my own work only (no salon acrylics). $20 flat standalone (Mon–Fri via DM) or $15 add-on with a new set.'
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
      description: '', // populated dynamically with deposit amount
      fixedPrice: 20,
      duration: 45,
      extraDeposit: 5,
      variable: true
    }
  ];

  const PORTFOLIO_PHOTOS = [
    // Studio / client sets — signature palette sets first
    { src: './images/IMG_0678.jpeg', category: 'studio', label: 'Leopard, Black & Gold Chrome', alt: 'Black, gold chrome, and leopard print coffin nail set with gold heart accents by Nails x Mae' },
    { src: './images/IMG_0944.jpeg', category: 'studio', label: 'Burgundy Starburst & Glitter', alt: 'Deep burgundy square nail set with gold starburst art and silver glitter accent nails by Nails x Mae' },
    { src: './images/IMG_0968.jpeg', category: 'studio', label: 'Silver Chrome French', alt: 'Silver chrome French tip square nail set with textured bands by Nails x Mae' },
    { src: './images/IMG_0552.jpeg', category: 'studio', label: 'Burgundy Bow & Cross', alt: 'Glossy deep burgundy square nail set with silver bow and cross charms by Nails x Mae' },
    { src: './images/IMG_0288.jpeg', category: 'studio', label: 'Tortoise & Caramel Fall', alt: 'Tortoise shell, leopard, and warm caramel almond nail set by Nails x Mae' },
    { src: './images/IMG_0399.jpeg', category: 'studio', label: 'Tortoise & Polka Dot Stiletto', alt: 'Tortoise shell, leopard, and white polka dot stiletto nail set by Nails x Mae' },
    { src: './images/IMG_0416.jpeg', category: 'studio', label: 'Red & Black Gothic Hearts', alt: 'Deep red, black, and gold gothic heart stiletto nail set by Nails x Mae' },
    { src: './images/IMG_0976.jpeg', category: 'studio', label: 'Black, Silver & Leopard', alt: 'Black, silver, and leopard print detailed stiletto nail set by Nails x Mae' },
    { src: './images/IMG_0549.jpeg', category: 'studio', label: 'Burgundy & Cream Stars', alt: 'Deep burgundy and cream stiletto nail set with star accents by Nails x Mae' },
    { src: './images/IMG_0269.jpeg', category: 'studio', label: 'Burgundy Plaid & Stars', alt: 'Burgundy and cream plaid and star accent nail set by Nails x Mae' },
    { src: './images/IMG_0442.jpeg', category: 'studio', label: 'Leopard & Polka Dot Almond', alt: 'Tortoise shell, leopard print, and white polka dot almond nail set by Nails x Mae' },
    { src: './images/PXL_20261101_195418602.JPG', category: 'studio', label: 'Orange, Black & Cheetah', alt: 'Black, bright orange, and cheetah print accent nail set by Nails x Mae' },
    { src: './images/IMG_0964.jpeg', category: 'studio', label: 'Classic White French', alt: 'Clean classic white French tip square nail set by Nails x Mae' },
    { src: './images/IMG_0924.jpeg', category: 'studio', label: 'Sheer Pink French Almond', alt: 'Sheer pink and white French tip almond nail set by Nails x Mae' },
    { src: './images/PXL_20261029_191046538.JPG', category: 'studio', label: 'Bronze Chrome French', alt: 'Sheer nude nails with bronze chrome French tips by Nails x Mae' },
    { src: './images/PXL_20261029_222735436.JPG', category: 'studio', label: 'Sheer Pink & Gold Line', alt: 'Soft sheer pink natural nail set with fine gold accent line by Nails x Mae' },
    { src: './images/PXL_20261027_160007676.JPG', category: 'studio', label: 'Soft Mauve Solid Gel', alt: 'Soft mauve pink solid gel manicure by Nails x Mae' },
    { src: './images/IMG_0279.jpeg', category: 'studio', label: 'Neutral & Glitter Accent', alt: 'Warm neutral and gold glitter fall nail set by Nails x Mae' },
    { src: './images/IMG_0453.jpeg', category: 'studio', label: 'Sheer Red & Gold Accent', alt: 'Sheer red, burgundy, and gold accent short nail set by Nails x Mae' },
    { src: './images/IMG_0461.jpeg', category: 'studio', label: 'Autumn Mixed Print', alt: 'Burnt orange, cobalt blue, and black patterned fall nail set by Nails x Mae' },
    { src: './images/IMG_0464.jpeg', category: 'studio', label: 'Sage Green Floral', alt: 'Sage green and floral patterned short nail set by Nails x Mae' },
    { src: './images/IMG_0563.jpeg', category: 'studio', label: 'Black & Orange Plaid', alt: 'Black, orange, and plaid Halloween nail set by Nails x Mae' },
    { src: './images/IMG_0577.jpeg', category: 'studio', label: 'Mustard & Daisy Fall', alt: 'Warm mustard, cream, and daisy accent fall nail set by Nails x Mae' },
    { src: './images/PXL_20261101_182127325.JPG', category: 'studio', label: 'Autumn Plaid & Leaf', alt: 'Autumn plaid, mustard, and leaf art almond nail set by Nails x Mae' },
    { src: './images/PXL_20261020_194126763.JPG', category: 'studio', label: 'Purple Ghost & Cat', alt: 'Glossy purple gel nail set with ghost and black cat Halloween art by Nails x Mae' },
    { src: './images/IMG_0978.jpeg', category: 'studio', label: 'Cobalt Stripe & Cross', alt: 'Deep cobalt blue, white stripe, and silver cross almond nail set by Nails x Mae' },
    { src: './images/IMG_1009.jpeg', category: 'studio', label: 'Black, Glitter & Cross', alt: 'Black, silver glitter, and cross accent short square nail set by Nails x Mae' },
    { src: './images/IMG_0727.JPG', category: 'studio', label: 'French & Gold Glitter', alt: 'Sheer pink French tip nail set with gold glitter and white dot accents by Nails x Mae' },
    { src: './images/IMG_0590.jpeg', category: 'studio', label: 'Candy Cane Holiday', alt: 'Candy cane red and white striped holiday nail set by Nails x Mae' },
    { src: './images/IMG_0668.jpeg', category: 'studio', label: 'French & Wreath Holiday', alt: 'White French tips with gold glitter and holiday wreath accent nail set by Nails x Mae' },
    { src: './images/IMG_0671.jpeg', category: 'studio', label: 'Red Heart French', alt: 'White French tips with red heart and dot accents by Nails x Mae' },
    { src: './images/IMG_0883.jpeg', category: 'studio', label: 'Polka Dot & Tree', alt: 'Red polka dot and green Christmas tree accent nail set by Nails x Mae' },
    { src: './images/IMG_0888.jpeg', category: 'studio', label: 'Navy & Silver Holiday', alt: 'Navy blue, silver, and white striped holiday nail set by Nails x Mae' },
    { src: './images/IMG_0926.jpeg', category: 'studio', label: 'Festive Trio French', alt: 'Green, red, and white French tip holiday nail set by Nails x Mae' },

    // Custom press-on sets
    { src: './images/Screenshot_20261021-155956.PNG', category: 'press-on', label: 'Leopard & Tortoise Press-Ons', alt: 'Custom leopard, tortoise, and pink French press-on nail set by Nails x Mae' },
    { src: './images/Screenshot_20261021-161001.PNG', category: 'press-on', label: 'Blue Aura & Leopard Press-Ons', alt: 'Custom blue aura, leopard, and gold cross press-on nail set by Nails x Mae' },
    { src: './images/Screenshot_20261021-160954.PNG', category: 'press-on', label: 'Pink Star & Dot Press-Ons', alt: 'Custom pink, black polka dot, and star charm press-on nail set by Nails x Mae' },
    { src: './images/Screenshot_20261021-161006.PNG', category: 'press-on', label: 'Teal Chrome & Aura Press-Ons', alt: 'Custom teal chrome, blue aura, and French press-on nail set by Nails x Mae' },
    { src: './images/Screenshot_20261021-160002.PNG', category: 'press-on', label: 'Holiday Press-On Set', alt: 'Custom festive red, green, and striped holiday press-on nail set by Nails x Mae' }
  ];

  const state = {
    selectedServiceId: 'gel-manicure',
    selectedAddonId: 'solid',
    portfolioFilter: 'all',
    lightboxIndex: -1,
    lastFocusedEl: null,
    embedMounted: false
  };

  const money = (n) => `$${Number(n).toFixed(2)}`;
  const shortMoney = (n) => {
    const num = Number(n);
    return Number.isInteger(num) ? `$${num}` : `$${num.toFixed(2)}`;
  };
  const roundCents = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

  function getTier3Deposit() {
    const tier3 = DESIGN_ADDONS.find((a) => a.id === 'tier-3');
    return SQ.depositAmount + (tier3 ? tier3.extraDeposit : 0);
  }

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

  function renderWordmark(el) {
    if (!el) return;
    const parts = (CFG.brandWordmark || 'NAILS × MAE').split('×');
    el.textContent = '';
    if (parts.length === 2) {
      el.appendChild(document.createTextNode(parts[0].trim() + ' '));
      const sep = document.createElement('span');
      sep.className = 'wordmark-x';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '×';
      el.appendChild(sep);
      el.appendChild(document.createTextNode(' ' + parts[1].trim()));
    } else {
      el.textContent = CFG.brandWordmark;
    }
  }

  function hydrateBrand() {
    const baseDeposit = shortMoney(SQ.depositAmount);
    const tier3Deposit = shortMoney(getTier3Deposit());
    const tier3Extra = shortMoney(getTier3Deposit() - SQ.depositAmount);
    const removalService = SERVICES.find((s) => s.id === 'gel-x-removal');
    const removalPrice = removalService ? shortMoney(removalService.price) : '$20';

    // Update Tier 3 dynamic description so no deposit figure is hardcoded
    const tier3 = DESIGN_ADDONS.find((a) => a.id === 'tier-3');
    if (tier3) {
      tier3.description = `Heavy 3D art, layered designs, or heavy charms/bling. +${tier3Extra} deposit (${tier3Deposit} total) to hold extended time.`;
    }

    renderWordmark(document.getElementById('brandWordmark'));
    renderWordmark(document.getElementById('footerWordmark'));

    document.getElementById('brandDescriptor').textContent = CFG.brandDescriptor;
    document.getElementById('heroCityLine').textContent = CFG.cityLine;
    document.getElementById('heroIntro').textContent = CFG.studioIntro;
    document.getElementById('heroHours').textContent = CFG.hoursDetail;
    document.getElementById('studioLocation').textContent = CFG.locationDetail;
    document.getElementById('studioLocationHelper').textContent = CFG.locationHelper;
    document.getElementById('studioHours').textContent = CFG.hoursDetail;

    const igLink = document.getElementById('studioInstagramLink');
    igLink.textContent = CFG.instagramHandle;
    igLink.href = CFG.instagramUrl;

    document.getElementById('footerDescriptor').textContent = CFG.brandDescriptor;
    document.getElementById('footerCopyName').textContent = CFG.brandName;
    document.getElementById('yearSpan').textContent = String(new Date().getFullYear());

    document.getElementById('topBannerText').textContent =
      `Now Booking · ${baseDeposit} Base Deposit (${tier3Deposit} Tier 3) · ${CFG.cityLine}`;
    document.getElementById('heroDeposit').textContent =
      `${baseDeposit} ${SQ.depositMethod} · Applied`;
    document.getElementById('introPricingNote').textContent =
      `Introductory Pricing · Non-refundable ${baseDeposit} deposit (${tier3Deposit} for Tier 3) applied toward total.`;
    document.getElementById('servicesDepositCopy').textContent =
      `${baseDeposit} non-refundable base deposit (${tier3Deposit} for Tier 3 sets)`;
    document.getElementById('stepDepositCopy').textContent =
      `${baseDeposit} base / ${tier3Deposit} for Tier 3`;
    document.getElementById('designBlockNote').textContent =
      `Select the tier that best matches your inspo pic to see your estimated price, duration, and deposit. Tier 3 sets add +${tier3Extra} to the base deposit (${tier3Deposit} total) to hold extended time.`;

    document.getElementById('policyDepositText').textContent =
      `Introductory Pricing: A ${baseDeposit} non-refundable deposit (${tier3Deposit} for Tier 3 sets) secures every appointment via ${SQ.depositMethod} and is applied toward your total. Standalone Gel-X removals (${removalPrice} flat, own work only) are booked Mon–Fri via DM.`;

    document.getElementById('footerModeNote').textContent = CFG.acceptedPaymentsShort;

    const statusTag = document.getElementById('sqStatusTag');
    const drawer = document.getElementById('checkoutDrawer');
    const embedView = document.getElementById('sqEmbedView');
    const redirectView = document.getElementById('sqRedirectView');
    const redirectLink = document.getElementById('sqRedirectLink');
    const fallbackLink = document.getElementById('sqEmbedFallbackLink');
    const missingUrlNote = document.getElementById('sqMissingUrlNote');

    drawer.classList.toggle('is-embed', SQ.mode === 'appointments_embed');
    statusTag.textContent = 'Square Live';

    if (SQ.mode === 'appointments_embed') {
      embedView.hidden = false;
      redirectView.hidden = true;
      if (SQ.bookingUrl) {
        fallbackLink.href = SQ.bookingUrl;
        fallbackLink.hidden = false;
      } else {
        fallbackLink.hidden = true;
      }
    } else {
      embedView.hidden = true;
      redirectView.hidden = false;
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

    const ctaText = t.canDeposit
      ? `Book & Pay ${shortMoney(t.requiredDeposit)} Deposit via Square`
      : `Book ${t.service.name} — ${shortMoney(t.serviceTotal)} Flat via Square`;

    document.getElementById('inlineSummaryText').textContent =
      `Selected: ${t.service.name}${addonSuffix} · ~${t.totalDuration} min · ${priceLabel}`;
    document.getElementById('inlineBookBtn').textContent = ctaText;

    document.getElementById('barTitle').textContent = `${t.service.name}${addonSuffix}`;
    document.getElementById('barMeta').textContent = `~${t.totalDuration} min · ${priceLabel}`;
    document.getElementById('barBookBtn').textContent = t.canDeposit
      ? `Book & Pay ${shortMoney(t.requiredDeposit)} Deposit via Square`
      : `Book (${shortMoney(t.serviceTotal)} Flat)`;

    document.getElementById('sqRedirectLink').textContent = ctaText;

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
        ? `Deposit due via ${SQ.depositMethod} (base + ${shortMoney(t.extraDeposit)} Tier 3)`
        : `Deposit due via ${SQ.depositMethod}`;
    } else {
      depositNote.textContent = `Full flat total due via ${SQ.depositMethod}`;
    }

    document.getElementById('dueNowAmount').textContent = money(t.chargeToday);
    document.getElementById('dueLaterAmount').textContent =
      t.dueLater > 0 ? `${money(t.dueLater)}${t.hasVariable ? '+' : ''}` : '$0.00';
  }

  function getFilteredPhotos() {
    if (state.portfolioFilter === 'all') return PORTFOLIO_PHOTOS;
    return PORTFOLIO_PHOTOS.filter((p) => p.category === state.portfolioFilter);
  }

  function renderPortfolio() {
    const grid = document.getElementById('portfolioGrid');
    const countEl = document.getElementById('portfolioCount');
    const items = getFilteredPhotos();
    countEl.textContent = `${items.length} ${items.length === 1 ? 'set' : 'sets'}`;

    grid.innerHTML = items.map((photo, idx) => `
      <figure class="portfolio-card">
        <button type="button" class="portfolio-btn" data-photo-index="${idx}" aria-label="Expand photo: ${photo.label}">
          <div class="portfolio-thumb">
            <img src="${photo.src}" alt="${photo.alt}" loading="lazy" decoding="async" />
          </div>
          <span class="portfolio-meta">
            <span class="portfolio-label">${photo.label}</span>
            <span class="portfolio-tag">${photo.category === 'press-on' ? 'Press-On' : 'Studio'}</span>
          </span>
        </button>
      </figure>
    `).join('');

    grid.querySelectorAll('.portfolio-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.dataset.photoIndex), btn);
      });
    });
  }

  function updateLightboxContent() {
    const items = getFilteredPhotos();
    if (!items.length || state.lightboxIndex < 0) return;
    const item = items[state.lightboxIndex];
    const img = document.getElementById('lightboxImg');
    img.src = item.src;
    img.alt = item.alt;
    document.getElementById('lightboxCaptionText').textContent = item.label;
    document.getElementById('lightboxCounter').textContent = `${state.lightboxIndex + 1} / ${items.length}`;
  }

  function openLightbox(index, triggerEl) {
    state.lastFocusedEl = triggerEl || document.activeElement;
    state.lightboxIndex = index;
    updateLightboxContent();
    document.getElementById('lightboxBackdrop').hidden = false;
    document.getElementById('lightboxDialog').hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('lightboxCloseBtn').focus();
  }

  function closeLightbox() {
    const dialog = document.getElementById('lightboxDialog');
    if (dialog.hidden) return;
    document.getElementById('lightboxBackdrop').hidden = true;
    dialog.hidden = true;
    state.lightboxIndex = -1;
    if (document.getElementById('checkoutDrawer').hidden) {
      document.body.style.overflow = '';
    }
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  function stepLightbox(delta) {
    const items = getFilteredPhotos();
    if (!items.length) return;
    state.lightboxIndex = (state.lightboxIndex + delta + items.length) % items.length;
    updateLightboxContent();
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
    document.getElementById('drawerBackdrop').hidden = false;
    document.getElementById('checkoutDrawer').hidden = false;
    document.body.style.overflow = 'hidden';
    updateSummaryUI();
    mountSquareEmbedOnce();
  }

  function closeDrawer() {
    document.getElementById('drawerBackdrop').hidden = true;
    document.getElementById('checkoutDrawer').hidden = true;
    if (document.getElementById('lightboxDialog').hidden) {
      document.body.style.overflow = '';
    }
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
      if (SQ.mode === 'appointments_redirect' && !SQ.bookingUrl) {
        e.preventDefault();
        document.getElementById('sqMissingUrlNote').hidden = false;
      }
    });

    // Portfolio filter buttons
    document.querySelectorAll('.portfolio-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.portfolioFilter = btn.dataset.filter;
        document.querySelectorAll('.portfolio-filter-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderPortfolio();
      });
    });

    // Lightbox events
    document.getElementById('lightboxCloseBtn').addEventListener('click', closeLightbox);
    document.getElementById('lightboxBackdrop').addEventListener('click', closeLightbox);
    document.getElementById('lightboxDialog').addEventListener('click', (e) => {
      if (e.target.id === 'lightboxDialog') closeLightbox();
    });
    document.getElementById('lightboxPrevBtn').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lightboxNextBtn').addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!document.getElementById('lightboxDialog').hidden) {
          closeLightbox();
        } else if (!document.getElementById('checkoutDrawer').hidden) {
          closeDrawer();
        }
      } else if (!document.getElementById('lightboxDialog').hidden) {
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
      }
    });
  }

  hydrateBrand();
  renderServices();
  renderDesignAddons();
  renderPortfolio();
  updateSummaryUI();
  bindEvents();
  setupStickyBarVisibility();
})();
