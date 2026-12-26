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
      id: 'builder-gel-manicure',
      num: '03',
      name: 'Builder Gel Manicure',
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
      id: 'gel-x-pedicure',
      num: '05',
      name: 'Gel-X Pedicure',
      price: 40,
      priceType: 'starting',
      duration: 120,
      description: 'Soft gel full-cover toe extensions shaped to fit with solid gel color for a sleek, uniform finish. Price varies by design.'
    },
    {
      id: 'gel-x-removal',
      num: '06',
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

  // ---------------------------------------------------------------------------
  // Portfolio Photos & Tier Example Previews
  // Set `tier` to:
  //   1    -> Tier 1 · Simple Art (shows as preview inside Tier 1 card)
  //   2    -> Tier 2 · Detailed Art / Chrome (shows inside Tier 2 card)
  //   3    -> Tier 3 · Intricate / 3D / Junk (shows inside Tier 3 card)
  //   null -> Portfolio gallery only (not pinned as a tier example yet)
  // ---------------------------------------------------------------------------
  const PORTFOLIO_PHOTOS = [
    // Studio / client sets (34)
    { src: './images/IMG_0678.jpeg?v=2', category: 'studio', label: 'Leopard, Black & Gold Chrome', alt: 'Leopard, black and gold chrome nail set by Nails x Mae', tier: 2 },
    { src: './images/IMG_0944.jpeg', category: 'studio', label: 'Burgundy, Starburst & Glitter', alt: 'Burgundy, starburst and glitter nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0968.jpeg', category: 'studio', label: 'Silver Chrome French', alt: 'Silver chrome French tip nail set by Nails x Mae', tier: 2 },
    { src: './images/IMG_0552.jpeg?v=2', category: 'studio', label: 'Burgundy, Bow & Cross', alt: 'Burgundy, bow and cross nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0288.jpeg', category: 'studio', label: 'Tortoise & Caramel Fall', alt: 'Tortoise and caramel fall nail set by Nails x Mae', tier: 2 },
    { src: './images/IMG_0399.jpeg', category: 'studio', label: 'Tortoise & Polka Dot Stiletto', alt: 'Tortoise and polka dot stiletto nail set by Nails x Mae', tier: 3 },
    { src: './images/IMG_0416.jpeg', category: 'studio', label: 'Red & Black Gothic Hearts', alt: 'Red and black gothic hearts nail set by Nails x Mae', tier: 3 },
    { src: './images/IMG_0976.jpeg', category: 'studio', label: 'Green Christmas Plaid, Bows & Gold Liner', alt: 'Green Christmas Plaid, green bows, and gold liner nail set by Nails x Mae', tier: 2 },
    { src: './images/IMG_0549.jpeg', category: 'studio', label: 'Burgundy, Nude & Glitter', alt: 'Burgundy, nude and glitter nail set by Nails x Mae', tier: null },
    { src: './images/IMG_0269.jpeg', category: 'studio', label: 'Burgundy Plaid', alt: 'Burgundy plaid nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0442.jpeg', category: 'studio', label: 'Leopard & Polka Dot Almond', alt: 'Leopard and polka dot almond nail set by Nails x Mae', tier: 3 },
    { src: './images/PXL_20261101_195418602.JPG', category: 'studio', label: 'Halloween Cat & Polka Dots', alt: 'Halloween cat and polka dots nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0964.jpeg', category: 'studio', label: 'Classic White French', alt: 'Classic white French tip nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0924.jpeg', category: 'studio', label: 'Sheer Pink French', alt: 'Sheer pink French tip nail set by Nails x Mae', tier: 1 },
    { src: './images/PXL_20261029_191046538.JPG', category: 'studio', label: 'Fall Cheetah & Butterfly Charm', alt: 'Fall cheetah and butterfly charm nail set by Nails x Mae', tier: 2 },
    { src: './images/PXL_20261029_222735436.JPG', category: 'studio', label: 'Soft Nude', alt: 'Soft nude nail set by Nails x Mae', tier: null },
    { src: './images/PXL_20261027_160007676.JPG', category: 'studio', label: 'Soft Mauve', alt: 'Soft mauve solid gel nail set by Nails x Mae', tier: null },
    { src: './images/IMG_0279.jpeg?v=2', category: 'studio', label: 'Neutral & Glitter Accent', alt: 'Neutral and glitter accent nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0453.jpeg?v=2', category: 'studio', label: 'Burnt Orange & Gold Chrome Splatter', alt: 'Burnt orange and gold chrome splatter nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0461.jpeg?v=2', category: 'studio', label: 'Orange, Blue & Turkey Cat', alt: 'Orange, blue and turkey cat nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0464.jpeg?v=2', category: 'studio', label: 'Sage Green Frog, Duck & Mushroom', alt: 'Sage green frog, duck and mushroom nail set by Nails x Mae', tier: 3 },
    { src: './images/IMG_0563.jpeg', category: 'studio', label: 'Army Black French Tips', alt: 'Army black French tip nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0577.jpeg?v=2', category: 'studio', label: 'Brown Plaid & White Star', alt: 'Brown plaid and white star nail set by Nails x Mae', tier: 1 },
    { src: './images/PXL_20261101_182127325.JPG', category: 'studio', label: 'Yellow Apple & Mixed Art', alt: 'Yellow apple and mixed art nail set by Nails x Mae', tier: 3 },
    { src: './images/PXL_20261020_194126763.JPG', category: 'studio', label: 'Purple & Cat', alt: 'Purple and cat nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0978.jpeg', category: 'studio', label: 'Purple Holiday & Chrome Cross', alt: 'Purple holiday and chrome cross nail set by Nails x Mae', tier: 3 },
    { src: './images/IMG_1009.jpeg', category: 'studio', label: 'Black Glitter & Cross', alt: 'Black glitter and cross nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0727.JPG', category: 'studio', label: 'Polka Dot & Mistletoe White French', alt: 'Polka dot and mistletoe white French tip nail set by Nails x Mae', tier: 2 },
    { src: './images/IMG_0590.jpeg?v=2', category: 'studio', label: 'Candy Cane Holiday', alt: 'Candy cane holiday nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0668.jpeg?v=2', category: 'studio', label: 'French & Mistletoe Holiday', alt: 'French and mistletoe holiday nail set by Nails x Mae', tier: 3 },
    { src: './images/IMG_0671.jpeg?v=2', category: 'studio', label: 'Red Gem French', alt: 'Red gem French tip nail set by Nails x Mae', tier: 3 },
    { src: './images/IMG_0883.jpeg', category: 'studio', label: 'Red & Green Holiday Chrome & Gems', alt: 'Red and green holiday chrome and gems nail set by Nails x Mae', tier: 3 },
    { src: './images/IMG_0926.jpeg', category: 'studio', label: 'Festive Trio French', alt: 'Festive trio French tip nail set by Nails x Mae', tier: 3 },
    { src: './images/solid-black-stiletto.png', category: 'studio', label: 'Solid Black Stiletto', alt: 'Solid black stiletto nail set by Nails x Mae', tier: null },

    // Custom press-on sets (5)
    { src: './images/Screenshot_20261021-155956.PNG', category: 'press-on', label: 'Leopard & Tortoise Press-Ons', alt: 'Leopard and tortoise custom press-on nail set by Nails x Mae', tier: null },
    { src: './images/Screenshot_20261021-161001.PNG', category: 'press-on', label: 'Blue Aura & Leopard Press-Ons', alt: 'Blue aura and leopard custom press-on nail set by Nails x Mae', tier: null },
    { src: './images/Screenshot_20261021-160954.PNG', category: 'press-on', label: 'Pink Star & Dot Press-Ons', alt: 'Pink star and dot custom press-on nail set by Nails x Mae', tier: null },
    { src: './images/Screenshot_20261021-161006.PNG', category: 'press-on', label: 'Teal Chrome & Aura Press-Ons', alt: 'Teal chrome and aura custom press-on nail set by Nails x Mae', tier: null },
    { src: './images/Screenshot_20261021-160002.PNG', category: 'press-on', label: 'Holiday Press-Ons', alt: 'Holiday custom press-on nail set by Nails x Mae', tier: null }
  ];

  const state = {
    selectedServiceId: 'gel-manicure',
    selectedAddonId: 'solid',
    portfolioFilter: 'all',
    carouselIndex: 0,
    lightboxItems: PORTFOLIO_PHOTOS,
    lightboxIndex: -1,
    lastFocusedEl: null,
    embedMounted: false
  };

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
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

    setText('brandDescriptor', CFG.brandDescriptor);
    setText('heroCityLine', CFG.cityLine);
    setText('heroIntro', CFG.studioIntro);
    setText('heroHours', CFG.hoursDetail);
    setText('studioLocation', CFG.locationDetail);
    setText('studioLocationHelper', CFG.locationHelper);
    setText('studioHours', CFG.hoursDetail);

    const igLink = document.getElementById('studioInstagramLink');
    if (igLink) {
      igLink.textContent = CFG.instagramHandle;
      igLink.href = CFG.instagramUrl;
    }

    setText('footerDescriptor', CFG.brandDescriptor);
    setText('footerCopyName', CFG.brandName);
    setText('yearSpan', String(new Date().getFullYear()));

    setText('topBannerText', `Now Booking · ${baseDeposit} Base Deposit (${tier3Deposit} Tier 3) · ${CFG.cityLine}`);
    setText('heroDeposit', `${baseDeposit} ${SQ.depositMethod} · Applied`);
    setText('introPricingNote', `Introductory Pricing · Non-refundable ${baseDeposit} deposit (${tier3Deposit} for Tier 3) applied toward total.`);
    setText('servicesDepositCopy', `${baseDeposit} non-refundable base deposit (${tier3Deposit} for Tier 3 sets)`);
    setText('stepDepositCopy', `${baseDeposit} base / ${tier3Deposit} for Tier 3`);
    setText('designBlockNote', `Select the tier that best matches your inspo pic to see your estimated price, duration, and deposit. Tier 3 sets add +${tier3Extra} to the base deposit (${tier3Deposit} total) to hold extended time.`);

    setText('policyDepositText', `Introductory Pricing: A ${baseDeposit} non-refundable deposit (${tier3Deposit} for Tier 3 sets) secures every appointment via ${SQ.depositMethod} and is applied toward your total. Standalone Gel-X removals (${removalPrice} flat, own work only) are booked Mon–Fri via DM.`);

    setText('footerModeNote', CFG.acceptedPaymentsShort);

    const statusTag = document.getElementById('sqStatusTag');
    const drawer = document.getElementById('checkoutDrawer');
    const embedView = document.getElementById('sqEmbedView');
    const redirectView = document.getElementById('sqRedirectView');
    const redirectLink = document.getElementById('sqRedirectLink');
    const fallbackLink = document.getElementById('sqEmbedFallbackLink');
    const missingUrlNote = document.getElementById('sqMissingUrlNote');

    if (drawer) drawer.classList.toggle('is-embed', SQ.mode === 'appointments_embed');
    if (statusTag) statusTag.textContent = 'Square Live';

    if (SQ.mode === 'appointments_embed') {
      if (embedView) embedView.hidden = false;
      if (redirectView) redirectView.hidden = true;
      if (fallbackLink) {
        if (SQ.bookingUrl) {
          fallbackLink.href = SQ.bookingUrl;
          fallbackLink.hidden = false;
        } else {
          fallbackLink.hidden = true;
        }
      }
    } else {
      if (embedView) embedView.hidden = true;
      if (redirectView) redirectView.hidden = false;
      if (redirectLink) {
        if (SQ.bookingUrl) {
          redirectLink.href = SQ.bookingUrl;
          redirectLink.removeAttribute('aria-disabled');
          redirectLink.classList.remove('is-disabled');
          if (missingUrlNote) missingUrlNote.hidden = true;
        } else {
          redirectLink.href = '#';
          redirectLink.setAttribute('aria-disabled', 'true');
          redirectLink.classList.add('is-disabled');
          if (missingUrlNote) missingUrlNote.hidden = false;
        }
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

  function getTierNumber(addonId) {
    if (addonId === 'tier-1') return 1;
    if (addonId === 'tier-2') return 2;
    if (addonId === 'tier-3') return 3;
    return null;
  }

  function renderDesignAddons() {
    const container = document.getElementById('designTierList');
    if (!container) return;
    container.innerHTML = DESIGN_ADDONS.map((d) => {
      const active = d.id === state.selectedAddonId;
      const tierNum = getTierNumber(d.id);
      const examples = tierNum ? PORTFOLIO_PHOTOS.filter((p) => p.tier === tierNum).slice(0, 3) : [];
      const previewsHtml = examples.length
        ? `<div class="tier-previews" aria-label="Tier ${tierNum} example sets">
            ${examples.map((p, i) => `
              <span class="tier-preview-thumb" role="button" tabindex="0" data-tier-num="${tierNum}" data-example-idx="${i}" title="View ${p.label}">
                <img src="${p.src}" alt="${p.alt}" loading="lazy" />
              </span>
            `).join('')}
          </div>
          <span class="tier-see-all" role="button" tabindex="0" data-see-tier="${tierNum}">See all Tier ${tierNum} →</span>`
        : '';
      return `
        <div class="tier-btn ${active ? 'selected' : ''}" data-addon-id="${d.id}" role="radio" tabindex="0" aria-checked="${active}">
          <div class="tier-top">
            <span class="tier-label">${d.label}</span>
            <span class="tier-price">${d.priceText}</span>
          </div>
          <span class="tier-desc">${d.description}</span>
          ${previewsHtml}
          <span class="tier-time">${d.durationText}</span>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.tier-btn').forEach((card) => {
      const selectCard = () => {
        state.selectedAddonId = card.dataset.addonId;
        renderDesignAddons();
        updateSummaryUI();
      };
      card.addEventListener('click', selectCard);
      card.addEventListener('keydown', (e) => {
        if (e.target === card && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          selectCard();
        }
      });
    });

    container.querySelectorAll('.tier-preview-thumb').forEach((thumb) => {
      const openPreview = (e) => {
        e.stopPropagation();
        const tierNum = Number(thumb.dataset.tierNum);
        const idx = Number(thumb.dataset.exampleIdx);
        const tierPhotos = PORTFOLIO_PHOTOS.filter((p) => p.tier === tierNum);
        if (tierPhotos.length) {
          openLightboxFromList(tierPhotos, idx, thumb);
        }
      };
      thumb.addEventListener('click', openPreview);
      thumb.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPreview(e);
        }
      });
    });

    container.querySelectorAll('.tier-see-all').forEach((link) => {
      const goToTier = (e) => {
        e.stopPropagation();
        const filterKey = `tier-${link.dataset.seeTier}`;
        setPortfolioFilter(filterKey);
        const lookbook = document.getElementById('lookbook');
        if (lookbook) {
          lookbook.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      link.addEventListener('click', goToTier);
      link.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          goToTier(e);
        }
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
    if (state.portfolioFilter === 'tier-1') return PORTFOLIO_PHOTOS.filter((p) => p.tier === 1);
    if (state.portfolioFilter === 'tier-2') return PORTFOLIO_PHOTOS.filter((p) => p.tier === 2);
    if (state.portfolioFilter === 'tier-3') return PORTFOLIO_PHOTOS.filter((p) => p.tier === 3);
    return PORTFOLIO_PHOTOS.filter((p) => p.category === state.portfolioFilter);
  }

  function setPortfolioFilter(filterKey) {
    state.portfolioFilter = filterKey;
    document.querySelectorAll('.portfolio-filter-btn').forEach((b) => {
      const active = b.dataset.filter === filterKey;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderPortfolio();
  }

  // Exact 6 Featured Carousel Slides (1 -> 2 -> 3 -> 1 -> 2 -> 3 order, pulled from PORTFOLIO_PHOTOS so counts stay 39)
  const FEATURED_CAROUSEL_SPECS = [
    { src: './images/IMG_0924.jpeg', pos: 'center 58%', priceLabel: '+$5' },  // Tier 1 #6 of 14
    { src: './images/IMG_0968.jpeg', pos: 'center 50%', priceLabel: '+$10' }, // Tier 2 #2 of 6
    { src: './images/IMG_0416.jpeg', pos: 'center 64%', priceLabel: '+$20' }, // Tier 3 #2 of 10
    { src: './images/IMG_0964.jpeg', pos: 'center 58%', priceLabel: '+$5' },  // Tier 1 #5 of 14
    { src: './images/IMG_0288.jpeg', pos: 'center 56%', priceLabel: '+$10' }, // Tier 2 #3 of 6
    { src: './images/IMG_0883.jpeg', pos: 'center 50%', priceLabel: '+$20' }  // Tier 3 #9 of 10
  ];

  function getFeaturedSlides() {
    return FEATURED_CAROUSEL_SPECS
      .map((spec) => {
        const photo = PORTFOLIO_PHOTOS.find((p) => p.src === spec.src);
        return photo ? { ...photo, pos: spec.pos, priceLabel: spec.priceLabel } : null;
      })
      .filter(Boolean);
  }

  function updateCarouselSlide() {
    const slides = getFeaturedSlides();
    if (!slides.length) return;
    const idx = ((state.carouselIndex % slides.length) + slides.length) % slides.length;
    state.carouselIndex = idx;
    const slide = slides[idx];

    const img = document.getElementById('carouselImg');
    if (img) {
      img.src = slide.src;
      img.alt = slide.alt;
      img.style.objectPosition = slide.pos || 'center';
    }

    const pill = document.getElementById('carouselTierPill');
    if (pill) {
      pill.textContent = `Tier ${slide.tier} · ${slide.priceLabel}`;
      pill.className = `carousel-tier-pill is-t${slide.tier}`;
    }

    const btn = document.getElementById('carouselSlideBtn');
    if (btn) {
      btn.setAttribute('aria-label', `Expand featured set: ${slide.label} (Tier ${slide.tier})`);
    }

    setText('carouselCounter', `${idx + 1} / ${slides.length}`);
    setText('carouselCaptionTitle', slide.label);

    document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      const active = i === idx;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function stepCarousel(delta) {
    const slides = getFeaturedSlides();
    if (!slides.length) return;
    state.carouselIndex = (state.carouselIndex + delta + slides.length) % slides.length;
    updateCarouselSlide();
  }

  function initFeaturedCarousel() {
    const carousel = document.getElementById('featuredCarousel');
    const dotsWrap = document.getElementById('carouselDots');
    const frame = document.getElementById('carouselFrame');
    const slideBtn = document.getElementById('carouselSlideBtn');
    const prevBtn = document.getElementById('carouselPrevBtn');
    const nextBtn = document.getElementById('carouselNextBtn');
    if (!carousel || !dotsWrap || !frame || !slideBtn) return;

    const slides = getFeaturedSlides();
    if (!slides.length) return;

    // Preload other slides cleanly without adding extra DOM <img> nodes
    slides.forEach((s, i) => {
      if (i > 0) {
        const pre = new Image();
        pre.src = s.src;
      }
    });

    dotsWrap.innerHTML = slides.map((s, i) => `
      <button
        type="button"
        class="carousel-dot ${i === 0 ? 'active' : ''}"
        data-slide-index="${i}"
        role="tab"
        aria-selected="${i === 0}"
        aria-label="Show slide ${i + 1}: ${s.label}"
      ></button>
    `).join('');

    dotsWrap.querySelectorAll('.carousel-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        state.carouselIndex = Number(dot.dataset.slideIndex);
        updateCarouselSlide();
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); stepCarousel(-1); });
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); stepCarousel(1); });

    // Touch swipe left/right with click-vs-swipe guard (no auto-play)
    let startX = 0;
    let startY = 0;
    let tracking = false;
    let suppressClickUntil = 0;

    frame.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) { tracking = false; return; }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    }, { passive: true });

    frame.addEventListener('touchend', (e) => {
      if (!tracking || e.changedTouches.length !== 1) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dy) > Math.abs(dx)) return;
      if (Math.abs(dx) < 42) return;
      suppressClickUntil = Date.now() + 450;
      if (dx < 0) {
        stepCarousel(1);
      } else {
        stepCarousel(-1);
      }
    }, { passive: true });

    frame.addEventListener('touchcancel', () => { tracking = false; }, { passive: true });

    slideBtn.addEventListener('click', (e) => {
      if (Date.now() < suppressClickUntil) {
        e.preventDefault();
        return;
      }
      openLightboxFromList(slides, state.carouselIndex, slideBtn);
    });

    updateCarouselSlide();
  }

  function renderPortfolio() {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;
    const countEl = document.getElementById('portfolioCount');
    const items = getFilteredPhotos();
    if (countEl) countEl.textContent = `${items.length} ${items.length === 1 ? 'set' : 'sets'}`;

    grid.innerHTML = items.map((photo, idx) => {
      const badgeLabel = photo.tier ? `Tier ${photo.tier}` : (photo.category === 'press-on' ? 'Press-On' : 'Studio');
      const badgeClass = photo.tier ? 'portfolio-tag is-tier' : 'portfolio-tag';
      return `
        <figure class="portfolio-card">
          <button type="button" class="portfolio-btn" data-photo-index="${idx}" aria-label="Expand photo: ${photo.label}">
            <div class="portfolio-thumb">
              <img src="${photo.src}" alt="${photo.alt}" loading="lazy" decoding="async" />
            </div>
            <span class="portfolio-meta">
              <span class="portfolio-label">${photo.label}</span>
              <span class="${badgeClass}">${badgeLabel}</span>
            </span>
          </button>
        </figure>
      `;
    }).join('');

    grid.querySelectorAll('.portfolio-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightboxFromList(items, Number(btn.dataset.photoIndex), btn);
      });
    });
  }

  function updateLightboxContent() {
    const items = state.lightboxItems;
    if (!items || !items.length || state.lightboxIndex < 0) return;
    const item = items[state.lightboxIndex];
    const img = document.getElementById('lightboxImg');
    if (img) {
      img.src = item.src;
      img.alt = item.alt;
    }
    const tierSuffix = item.tier ? ` · Tier ${item.tier}` : '';
    setText('lightboxCaptionText', `${item.label}${tierSuffix}`);
    setText('lightboxCounter', `${state.lightboxIndex + 1} / ${items.length}`);
  }

  function openLightboxFromList(items, index, triggerEl) {
    state.lightboxItems = items;
    state.lastFocusedEl = triggerEl || document.activeElement;
    state.lightboxIndex = index;
    updateLightboxContent();
    const backdrop = document.getElementById('lightboxBackdrop');
    const dialog = document.getElementById('lightboxDialog');
    if (backdrop) backdrop.hidden = false;
    if (dialog) dialog.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = document.getElementById('lightboxCloseBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const dialog = document.getElementById('lightboxDialog');
    if (!dialog || dialog.hidden) return;
    const backdrop = document.getElementById('lightboxBackdrop');
    if (backdrop) backdrop.hidden = true;
    dialog.hidden = true;
    state.lightboxIndex = -1;
    const drawer = document.getElementById('checkoutDrawer');
    if (!drawer || drawer.hidden) {
      document.body.style.overflow = '';
    }
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  function stepLightbox(delta) {
    const items = state.lightboxItems;
    if (!items || !items.length) return;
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
        setPortfolioFilter(btn.dataset.filter);
      });
    });

    // Lightbox events (buttons + touch swipe)
    document.getElementById('lightboxCloseBtn').addEventListener('click', closeLightbox);
    document.getElementById('lightboxBackdrop').addEventListener('click', closeLightbox);
    const lightboxDialog = document.getElementById('lightboxDialog');
    lightboxDialog.addEventListener('click', (e) => {
      if (e.target.id === 'lightboxDialog') closeLightbox();
    });
    document.getElementById('lightboxPrevBtn').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lightboxNextBtn').addEventListener('click', () => stepLightbox(1));

    let swipeStartX = 0;
    let swipeStartY = 0;
    let swipeActive = false;

    lightboxDialog.addEventListener('touchstart', (e) => {
      if (lightboxDialog.hidden || e.touches.length !== 1) {
        swipeActive = false;
        return;
      }
      swipeStartX = e.touches[0].clientX;
      swipeStartY = e.touches[0].clientY;
      swipeActive = true;
    }, { passive: true });

    lightboxDialog.addEventListener('touchend', (e) => {
      if (!swipeActive || lightboxDialog.hidden || e.changedTouches.length !== 1) return;
      swipeActive = false;
      const dx = e.changedTouches[0].clientX - swipeStartX;
      const dy = e.changedTouches[0].clientY - swipeStartY;
      if (Math.abs(dy) > Math.abs(dx)) return;
      if (Math.abs(dx) < 45) return;
      if (dx < 0) {
        stepLightbox(1);
      } else {
        stepLightbox(-1);
      }
    }, { passive: true });

    lightboxDialog.addEventListener('touchcancel', () => {
      swipeActive = false;
    }, { passive: true });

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
  initFeaturedCarousel();
  renderServices();
  renderDesignAddons();
  renderPortfolio();
  updateSummaryUI();
  bindEvents();
  setupStickyBarVisibility();
})();
