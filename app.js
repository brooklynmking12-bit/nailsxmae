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
      depositOverride: 5,
      lockDesignTier: true,
      duration: 45,
      description: 'Damage-free acetone soak-off of my own work only (no salon acrylics). $20 flat standalone ($5 deposit via Square, Mon–Fri — DM to book) or $15 add-on with a new set.'
    }
  ];

  const DESIGN_ADDONS = [
    {
      id: 'solid',
      label: 'Solid Color',
      priceText: 'Included',
      durationText: 'No extra time',
      description: 'Solid color only (included in base service).',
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
      description: 'Basic line art, dots, light gems, small accents, or French tips on roughly 2 accent nails only.',
      fixedPrice: 5,
      duration: 15,
      extraDeposit: 0
    },
    {
      id: 'tier-2',
      label: 'Tier 2 · Detailed Art / Chrome',
      priceText: '+$10.00',
      durationText: '~+30 min',
      description: 'Any full-set French tips (all 10 nails — classic white or colored), full chrome, blooming gel, aura, ombre/sparkle fades, small/flat charms (mini bows, pearls, tiny decals — up to ~4 nails), or complex patterns.',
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

  // Explicit 3-thumbnail inline previews per tier (referenced from PORTFOLIO_PHOTOS)
  const TIER_PREVIEW_SRCS = {
    1: [
      './images/IMG_0279.jpeg?v=2', // Neutral & Glitter Accent
      './images/IMG_0552.jpeg?v=2', // Burgundy, Bow & Cross
      './images/IMG_0944.jpeg'      // Burgundy, Starburst & Glitter
    ],
    2: [
      './images/IMG_0964.jpeg',     // Classic White French (full set)
      './images/IMG_0968.jpeg',     // Silver Chrome French (full set)
      './images/IMG_0288.jpeg'      // Tortoise & Caramel Fall
    ],
    3: [
      './images/IMG_0399.jpeg',     // Tortoise & Polka Dot Stiletto
      './images/IMG_0416.jpeg',     // Red & Black Gothic Hearts
      './images/IMG_0442.jpeg'      // Leopard & Polka Dot Almond
    ]
  };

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
    { src: './images/IMG_0964.jpeg', category: 'studio', label: 'Classic White French', alt: 'Classic white French tip nail set by Nails x Mae', tier: 2 },
    { src: './images/IMG_0924.jpeg', category: 'studio', label: 'White French & Silver Sparkle', alt: 'White French and silver sparkle nail set by Nails x Mae', tier: 2 },
    { src: './images/PXL_20261029_191046538.JPG', category: 'studio', label: 'Fall Cheetah & Butterfly Charm', alt: 'Fall cheetah and butterfly charm nail set by Nails x Mae', tier: 2 },
    { src: './images/PXL_20261029_222735436.JPG', category: 'studio', label: 'Soft Nude', alt: 'Soft nude nail set by Nails x Mae', tier: null },
    { src: './images/PXL_20261027_160007676.JPG', category: 'studio', label: 'Soft Mauve', alt: 'Soft mauve solid gel nail set by Nails x Mae', tier: null },
    { src: './images/IMG_0279.jpeg?v=2', category: 'studio', label: 'Neutral & Glitter Accent', alt: 'Neutral and glitter accent nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0453.jpeg?v=2', category: 'studio', label: 'Burnt Orange & Gold Chrome Splatter', alt: 'Burnt orange and gold chrome splatter nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0461.jpeg?v=2', category: 'studio', label: 'Orange, Blue & Turkey Cat', alt: 'Orange, blue and turkey cat nail set by Nails x Mae', tier: 1 },
    { src: './images/IMG_0464.jpeg?v=2', category: 'studio', label: 'Sage Green Frog, Duck & Mushroom', alt: 'Sage green frog, duck and mushroom nail set by Nails x Mae', tier: 3 },
    { src: './images/IMG_0563.jpeg', category: 'studio', label: 'Army Black French Tips', alt: 'Army black French tip nail set by Nails x Mae', tier: 2 },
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

  const REMOVAL_ADDON = {
    label: 'Gel-X Removal (Add-on)',
    price: 15,
    duration: 45
  };

  const state = {
    selectedServiceId: 'gel-manicure',
    selectedAddonId: 'solid',
    includeRemovalAddon: false,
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
    const effectiveAddonId = service.lockDesignTier ? 'solid' : state.selectedAddonId;
    const addon = DESIGN_ADDONS.find((a) => a.id === effectiveAddonId) || DESIGN_ADDONS[0];
    const removalAddonActive = !service.lockDesignTier && Boolean(state.includeRemovalAddon);
    const removalAddonPrice = removalAddonActive ? REMOVAL_ADDON.price : 0;
    const removalAddonDuration = removalAddonActive ? REMOVAL_ADDON.duration : 0;
    const hasVariable = service.priceType === 'starting' || Boolean(addon.variable);
    const serviceTotal = service.price + addon.fixedPrice + removalAddonPrice;
    const totalDuration = service.duration + addon.duration + removalAddonDuration;
    const isFlatExact = service.priceType === 'flat' && !addon.variable;
    const priceSuffix = isFlatExact ? ' flat' : '+';
    const hasDepositOverride = typeof service.depositOverride === 'number';
    const extraDeposit = hasDepositOverride ? 0 : (addon.extraDeposit || 0);
    const requiredDeposit = hasDepositOverride ? service.depositOverride : (SQ.depositAmount + extraDeposit);
    const canDeposit = service.allowDeposit !== false && serviceTotal > requiredDeposit;
    const chargeToday = canDeposit ? requiredDeposit : serviceTotal;
    const dueLater = Math.max(0, roundCents(serviceTotal - chargeToday));

    return {
      service,
      addon,
      removalAddonActive,
      removalAddonPrice,
      removalAddonDuration,
      hasVariable,
      isFlatExact,
      serviceTotal,
      totalDuration,
      priceSuffix,
      extraDeposit,
      requiredDeposit,
      canDeposit,
      chargeToday,
      dueLater,
      designLocked: Boolean(service.lockDesignTier)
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
      tier3.description = `Intricate 3D art, heavy layering, large or chunky charms, junk sets, heavy mixed media, or layered combos (e.g., isolated chrome + French or velvet cat-eye). +${tier3Extra} deposit (${tier3Deposit} total) to hold extended time.`;
    }

    const studioHoursText = CFG.hoursDetail || 'Daily (Mon–Sun) · 11:00 AM – 7:00 PM';
    const studioHoursHelper = 'By appointment · Standalone Gel-X removals Mon–Fri via DM';

    const renderHours = (id, text) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = '';
      const sep = ' · ';
      const idx = text.indexOf(sep);
      if (idx === -1) {
        el.textContent = text;
        return;
      }
      const range = document.createElement('span');
      range.className = 'hours-range';
      range.textContent = text.slice(idx + sep.length);
      el.append(document.createTextNode(text.slice(0, idx + sep.length)), range);
    };

    renderWordmark(document.getElementById('brandWordmark'));
    renderWordmark(document.getElementById('footerWordmark'));

    setText('brandDescriptor', CFG.brandDescriptor);
    setText('heroCityLine', CFG.cityLine);
    setText('heroIntro', CFG.studioIntro);
    renderHours('heroHours', studioHoursText);
    setText('studioLocation', CFG.locationDetail);
    setText('studioLocationHelper', CFG.locationHelper);
    renderHours('studioHours', studioHoursText);
    setText('studioHoursHelper', studioHoursHelper);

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
    setText('introPricingNote', `Introductory Pricing · ${baseDeposit} non-refundable deposit for base sets (+${tier3Extra} for Tier 3), $5 deposit for standalone Gel-X Removal.`);
    setText('servicesDepositCopy', `${baseDeposit} non-refundable deposit for base sets (+${tier3Extra} for Tier 3), $5 deposit for standalone Gel-X Removal`);
    setText('stepDepositCopy', `${baseDeposit} for base sets, +${tier3Extra} for Tier 3, $5 for standalone Gel-X Removal`);
    setText('designBlockNote', "Clean solid shade with no extra time or cost. Not sure which tier your inspo fits? Book your closest guess and send the pic after — I'll bump it up or down once I see it. (Tiers don't stack.)");

    setText('policyDepositText', `Introductory Pricing: ${baseDeposit} non-refundable deposit for base sets (+${tier3Extra} for Tier 3), $5 deposit for standalone Gel-X Removal — paid via ${SQ.depositMethod} and applied toward your total. Own-work removals are ${removalPrice} flat (Mon–Fri — DM to book).`);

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
        const selected = SERVICES.find((s) => s.id === state.selectedServiceId);
        if (selected && selected.lockDesignTier) {
          state.selectedAddonId = 'solid';
          state.includeRemovalAddon = false;
        }
        renderServices();
        renderDesignAddons();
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

  function getTierPreviewPhotos(tierNum) {
    const tierPhotos = PORTFOLIO_PHOTOS.filter((p) => p.tier === tierNum);
    const preferredSrcs = TIER_PREVIEW_SRCS[tierNum];
    if (preferredSrcs && preferredSrcs.length) {
      const picked = preferredSrcs
        .map((src) => tierPhotos.find((p) => p.src === src))
        .filter(Boolean);
      if (picked.length === 3) return picked;
    }
    return tierPhotos.slice(0, 3);
  }

  function renderDesignAddons() {
    const container = document.getElementById('designTierList');
    if (!container) return;
    const service = SERVICES.find((s) => s.id === state.selectedServiceId) || SERVICES[0];
    const isLocked = Boolean(service.lockDesignTier);
    const effectiveAddonId = isLocked ? 'solid' : state.selectedAddonId;

    const noteEl = document.getElementById('designBlockNote');
    if (noteEl) {
      const tier3Deposit = shortMoney(getTier3Deposit());
      const tier3Extra = shortMoney(getTier3Deposit() - SQ.depositAmount);
      if (isLocked) {
        const dep = typeof service.depositOverride === 'number' ? shortMoney(service.depositOverride) : '$5';
        noteEl.textContent = `Design tier selection is locked for standalone ${service.name} (${dep} deposit via Square, Mon–Fri — DM to book; remaining balance at studio). Switch to a base service to add nail art.`;
      } else {
        const tierNotes = {
          solid: "Clean solid shade with no extra time or cost. Not sure which tier your inspo fits? Book your closest guess and send the pic after — I'll bump it up or down once I see it. (Tiers don't stack.)",
          'tier-1': "Simple & cute — accents, light gems, or French tips on ~2 nails. Want French on all 10? That bumps to Tier 2. Unsure on your inspo? Book first, send it after, and I'll adjust it up or down.",
          'tier-2': "Full-set French (all 10 — glitter outlines, sheer pink, and fades too), chrome, aura, blooming gel, or small/flat charms live here — no stacking. Layering chrome + French or large/chunky 3D charms bumps to Tier 3. Book your best guess first and send inspo after.",
          'tier-3': `Statement-set territory — 3D art, heavy layering, chunky charms, junk sets, and mixed combos. Adds +${tier3Extra} to your deposit (${tier3Deposit} total) to hold extra chair time. Send inspo after booking if you're unsure. Actually reading this? Drop a 🐆 in your booking note.`
        };
        noteEl.textContent = tierNotes[effectiveAddonId] || tierNotes.solid;
      }
    }

    container.setAttribute('aria-disabled', String(isLocked));
    container.innerHTML = DESIGN_ADDONS.map((d) => {
      const active = d.id === effectiveAddonId;
      const lockedCard = isLocked;
      const tierNum = getTierNumber(d.id);
      const tierPhotos = tierNum ? PORTFOLIO_PHOTOS.filter((p) => p.tier === tierNum) : [];
      const examples = tierNum ? getTierPreviewPhotos(tierNum) : [];
      const previewsHtml = examples.length
        ? `<div class="tier-previews" aria-label="Tier ${tierNum} example sets">
            ${examples.map((p) => {
              const tierIdx = tierPhotos.indexOf(p);
              return `
              <span class="tier-preview-thumb" role="button" tabindex="${lockedCard ? '-1' : '0'}" data-tier-num="${tierNum}" data-example-idx="${tierIdx >= 0 ? tierIdx : 0}" title="View ${p.label}">
                <img src="${p.src}" alt="${p.alt}" loading="lazy" />
              </span>`;
            }).join('')}
          </div>
          <span class="tier-see-all" role="button" tabindex="${lockedCard ? '-1' : '0'}" data-see-tier="${tierNum}">See all Tier ${tierNum} (${tierPhotos.length}) →</span>`
        : '';
      return `
        <div class="tier-btn ${active ? 'selected' : ''} ${lockedCard ? 'is-locked' : ''}" data-addon-id="${d.id}" role="radio" tabindex="${lockedCard ? '-1' : '0'}" aria-checked="${active}" aria-disabled="${lockedCard}">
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
        if (isLocked) return;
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
        if (isLocked) return;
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
        if (isLocked) return;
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

    syncRemovalAddonUI();
  }

  function syncRemovalAddonUI() {
    const row = document.getElementById('removalAddonRow');
    const checkbox = document.getElementById('removalAddonCheckbox');
    if (!row || !checkbox) return;
    const service = SERVICES.find((s) => s.id === state.selectedServiceId) || SERVICES[0];
    const isLocked = Boolean(service.lockDesignTier);
    if (isLocked) {
      state.includeRemovalAddon = false;
    }
    const checked = !isLocked && Boolean(state.includeRemovalAddon);
    checkbox.checked = checked;
    checkbox.disabled = isLocked;
    row.classList.toggle('is-locked', isLocked);
    row.classList.toggle('is-checked', checked);
    row.setAttribute('aria-disabled', String(isLocked));
  }

  function updateSummaryUI() {
    const t = getTotals();
    const hasDesignTier = !t.addon.exclusive;
    const addonSuffix = hasDesignTier ? ` + ${t.addon.label}` : '';
    const removalSuffix = t.removalAddonActive ? ' + Removal' : '';
    const priceLabel = t.isFlatExact
      ? `${money(t.serviceTotal)} flat`
      : `Starting at ${money(t.serviceTotal)}`;

    const ctaText = t.canDeposit
      ? `Book & Pay ${shortMoney(t.requiredDeposit)} Deposit via Square`
      : `Book ${t.service.name} — ${shortMoney(t.serviceTotal)} Flat via Square`;

    document.getElementById('inlineSummaryText').textContent =
      `Selected: ${t.service.name}${addonSuffix}${removalSuffix} · ~${t.totalDuration} min · ${priceLabel}`;
    document.getElementById('inlineBookBtn').textContent = ctaText;

    document.getElementById('barTitle').textContent = `${t.service.name}${addonSuffix}${removalSuffix}`;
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
    if (t.removalAddonActive) {
      lines.push(`<div class="summary-line"><span>${REMOVAL_ADDON.label}</span><span>+${money(t.removalAddonPrice)}</span></div>`);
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

  function getPhotosForFilter(filterKey) {
    if (filterKey === 'all') return PORTFOLIO_PHOTOS;
    if (filterKey === 'tier-1') return PORTFOLIO_PHOTOS.filter((p) => p.tier === 1);
    if (filterKey === 'tier-2') return PORTFOLIO_PHOTOS.filter((p) => p.tier === 2);
    if (filterKey === 'tier-3') return PORTFOLIO_PHOTOS.filter((p) => p.tier === 3);
    if (filterKey === 'solid') return PORTFOLIO_PHOTOS.filter((p) => p.tier === null && p.category !== 'press-on');
    return PORTFOLIO_PHOTOS.filter((p) => p.category === filterKey);
  }

  function getFilteredPhotos() {
    return getPhotosForFilter(state.portfolioFilter);
  }

  function updatePortfolioFilterLabels() {
    const labels = {
      all: 'All Sets',
      'tier-1': 'Tier 1',
      'tier-2': 'Tier 2',
      'tier-3': 'Tier 3',
      solid: 'Solid / Base',
      'press-on': 'Press-Ons'
    };
    document.querySelectorAll('.portfolio-filter-btn').forEach((b) => {
      const key = b.dataset.filter;
      const base = labels[key] || b.textContent.trim();
      const count = getPhotosForFilter(key).length;
      b.textContent = `${base} (${count})`;
    });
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
    { src: './images/IMG_0944.jpeg', pos: 'center 58%' },     // Tier 1 (Burgundy, Starburst & Glitter)
    { src: './images/IMG_0968.jpeg', pos: 'center 50%' },     // Tier 2 (Silver Chrome French)
    { src: './images/IMG_0416.jpeg', pos: 'center 64%' },     // Tier 3 (Red & Black Gothic Hearts)
    { src: './images/IMG_0552.jpeg?v=2', pos: 'center 58%' }, // Tier 1 (Burgundy, Bow & Cross)
    { src: './images/IMG_0288.jpeg', pos: 'center 56%' },     // Tier 2 (Tortoise & Caramel Fall)
    { src: './images/IMG_0883.jpeg', pos: 'center 50%' }      // Tier 3 (Red & Green Holiday Chrome & Gems)
  ];

  function getTierPriceLabel(tier) {
    const addon = DESIGN_ADDONS.find((a) => a.id === `tier-${tier}`);
    return addon ? `+${shortMoney(addon.fixedPrice)}` : '';
  }

  function getFeaturedSlides() {
    return FEATURED_CAROUSEL_SPECS
      .map((spec) => {
        const photo = PORTFOLIO_PHOTOS.find((p) => p.src === spec.src);
        return photo ? { ...photo, pos: spec.pos, priceLabel: getTierPriceLabel(photo.tier) } : null;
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
    const expandBtn = document.getElementById('carouselExpandBtn');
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

    // Touch swipe left/right with click-vs-swipe & multi-touch pinch guards (no auto-play)
    let startX = 0;
    let startY = 0;
    let tracking = false;
    let hadMultiTouch = false;
    let suppressClickUntil = 0;

    frame.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length > 1) {
        tracking = false;
        hadMultiTouch = true;
        suppressClickUntil = Date.now() + 450;
        return;
      }
      if (!e.touches || e.touches.length !== 1 || hadMultiTouch) {
        tracking = false;
        return;
      }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    }, { passive: true });

    frame.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length > 1) {
        tracking = false;
        hadMultiTouch = true;
        suppressClickUntil = Date.now() + 450;
      }
    }, { passive: true });

    frame.addEventListener('touchend', (e) => {
      if (hadMultiTouch) {
        tracking = false;
        suppressClickUntil = Date.now() + 450;
        if (!e.touches || e.touches.length === 0) {
          hadMultiTouch = false;
        }
        return;
      }
      if (!tracking || !e.changedTouches || e.changedTouches.length !== 1) return;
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

    frame.addEventListener('touchcancel', (e) => {
      tracking = false;
      if (!e.touches || e.touches.length === 0) {
        hadMultiTouch = false;
      }
      suppressClickUntil = Date.now() + 450;
    }, { passive: true });

    const openCurrentSlide = (e, triggerEl) => {
      if (Date.now() < suppressClickUntil) {
        e.preventDefault();
        return;
      }
      openLightboxFromList(slides, state.carouselIndex, triggerEl);
    };

    slideBtn.addEventListener('click', (e) => openCurrentSlide(e, slideBtn));
    if (expandBtn) {
      expandBtn.addEventListener('click', (e) => openCurrentSlide(e, expandBtn));
    }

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

  // ---------------------------------------------------------------------------
  // Frozen-Frame, Instagram-Style Lightbox Zoom Viewer (Vanilla JS)
  // ---------------------------------------------------------------------------
  const LB_ZOOM = {
    MIN: 1,
    MAX: 4,
    ELASTIC_MIN: 0.85,
    ELASTIC_MAX: 4.5,
    SNAP_BACK: 1.05,
    DOUBLE_TAP_SCALE: 2.5,
    DOUBLE_TAP_MS: 350,
    DOUBLE_TAP_DIST: 35,
    TAP_MOVE_TOLERANCE: 22,
    TOUCH_DBLCLICK_GUARD_MS: 500,
    SWIPE_MIN_PX: 45,
    scale: 1,
    x: 0,
    y: 0,
    guardsAttached: false,
    suppressBackdropCloseUntil: 0,
    lastTouchTime: 0,
    isPinching: false,
    hadMultiTouch: false,
    isPanning: false,
    isSwiping: false,
    pinchStartDist: 0,
    pinchStartScale: 1,
    pinchAnchorIx: 0,
    pinchAnchorIy: 0,
    panStartClientX: 0,
    panStartClientY: 0,
    panStartX: 0,
    panStartY: 0,
    swipeStartX: 0,
    swipeStartY: 0,
    tapStartX: 0,
    tapStartY: 0,
    lastTapTime: 0,
    lastTapX: 0,
    lastTapY: 0,
    mouseDragging: false,
    mouseMoved: false
  };

  function getTouchDistance(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  }

  function getTouchMidpoint(t1, t2) {
    return {
      x: (t1.clientX + t2.clientX) / 2,
      y: (t1.clientY + t2.clientY) / 2
    };
  }

  function getStagePoint(clientX, clientY) {
    const stage = document.getElementById('lightboxStage');
    if (!stage) return { dx: 0, dy: 0 };
    const rect = stage.getBoundingClientRect();
    return {
      dx: clientX - (rect.left + rect.width / 2),
      dy: clientY - (rect.top + rect.height / 2)
    };
  }

  function clampLightboxPan(x, y, scale) {
    const img = document.getElementById('lightboxImg');
    if (!img || scale <= 1) return { x: 0, y: 0 };
    const baseW = img.offsetWidth || 0;
    const baseH = img.offsetHeight || 0;
    const maxX = Math.max(0, (baseW * (scale - 1)) / 2);
    const maxY = Math.max(0, (baseH * (scale - 1)) / 2);
    return {
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y))
    };
  }

  function applyLightboxTransform(animate) {
    const img = document.getElementById('lightboxImg');
    const stage = document.getElementById('lightboxStage');
    if (!img) return;
    img.classList.toggle('is-animating', Boolean(animate));
    img.style.transform = `translate3d(${LB_ZOOM.x}px, ${LB_ZOOM.y}px, 0) scale(${LB_ZOOM.scale})`;
    if (stage) {
      stage.classList.toggle('is-zoomed', LB_ZOOM.scale > LB_ZOOM.SNAP_BACK);
      stage.classList.toggle('is-grabbing', LB_ZOOM.mouseDragging || LB_ZOOM.isPanning);
    }
  }

  function resetLightboxTransform(animate) {
    LB_ZOOM.scale = 1;
    LB_ZOOM.x = 0;
    LB_ZOOM.y = 0;
    LB_ZOOM.isPinching = false;
    LB_ZOOM.isPanning = false;
    LB_ZOOM.isSwiping = false;
    LB_ZOOM.hadMultiTouch = false;
    LB_ZOOM.lastTapTime = 0;
    LB_ZOOM.mouseDragging = false;
    LB_ZOOM.mouseMoved = false;
    applyLightboxTransform(Boolean(animate));
  }

  function toggleLightboxZoomAt(clientX, clientY) {
    if (LB_ZOOM.scale > LB_ZOOM.SNAP_BACK) {
      resetLightboxTransform(true);
      return;
    }
    const targetScale = LB_ZOOM.DOUBLE_TAP_SCALE;
    const pt = getStagePoint(clientX, clientY);
    const ix = (pt.dx - LB_ZOOM.x) / LB_ZOOM.scale;
    const iy = (pt.dy - LB_ZOOM.y) / LB_ZOOM.scale;
    const rawX = pt.dx - ix * targetScale;
    const rawY = pt.dy - iy * targetScale;
    const clamped = clampLightboxPan(rawX, rawY, targetScale);
    LB_ZOOM.scale = targetScale;
    LB_ZOOM.x = clamped.x;
    LB_ZOOM.y = clamped.y;
    applyLightboxTransform(true);
  }

  function preventBrowserZoomGesture(e) {
    e.preventDefault();
  }

  function guardOverlayTouchMove(e) {
    const dialog = document.getElementById('lightboxDialog');
    if (!dialog || dialog.hidden) return;
    if (e.touches.length > 1) {
      e.preventDefault();
      return;
    }
    const stage = document.getElementById('lightboxStage');
    if (stage && stage.contains(e.target)) {
      e.preventDefault();
    }
  }

  function guardOverlayWheel(e) {
    if (e.ctrlKey) {
      e.preventDefault();
    }
  }

  function attachLightboxZoomGuards() {
    if (LB_ZOOM.guardsAttached) return;
    const dialog = document.getElementById('lightboxDialog');
    const stage = document.getElementById('lightboxStage');
    document.addEventListener('gesturestart', preventBrowserZoomGesture, { passive: false });
    document.addEventListener('gesturechange', preventBrowserZoomGesture, { passive: false });
    document.addEventListener('gestureend', preventBrowserZoomGesture, { passive: false });
    if (dialog) {
      dialog.addEventListener('touchmove', guardOverlayTouchMove, { passive: false });
    }
    if (stage) {
      stage.addEventListener('wheel', guardOverlayWheel, { passive: false });
    }
    LB_ZOOM.guardsAttached = true;
  }

  function detachLightboxZoomGuards() {
    if (!LB_ZOOM.guardsAttached) return;
    const dialog = document.getElementById('lightboxDialog');
    const stage = document.getElementById('lightboxStage');
    document.removeEventListener('gesturestart', preventBrowserZoomGesture, { passive: false });
    document.removeEventListener('gesturechange', preventBrowserZoomGesture, { passive: false });
    document.removeEventListener('gestureend', preventBrowserZoomGesture, { passive: false });
    if (dialog) {
      dialog.removeEventListener('touchmove', guardOverlayTouchMove, { passive: false });
    }
    if (stage) {
      stage.removeEventListener('wheel', guardOverlayWheel, { passive: false });
    }
    LB_ZOOM.guardsAttached = false;
  }

  function updateLightboxContent() {
    const items = state.lightboxItems;
    if (!items || !items.length || state.lightboxIndex < 0) return;
    resetLightboxTransform(false);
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
    resetLightboxTransform(false);
    updateLightboxContent();
    const backdrop = document.getElementById('lightboxBackdrop');
    const dialog = document.getElementById('lightboxDialog');
    if (backdrop) backdrop.hidden = false;
    if (dialog) dialog.hidden = false;
    document.body.style.overflow = 'hidden';
    attachLightboxZoomGuards();
    const closeBtn = document.getElementById('lightboxCloseBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const dialog = document.getElementById('lightboxDialog');
    if (!dialog || dialog.hidden) return;
    detachLightboxZoomGuards();
    resetLightboxTransform(false);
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

    const removalCheckbox = document.getElementById('removalAddonCheckbox');
    if (removalCheckbox) {
      removalCheckbox.addEventListener('change', () => {
        const service = SERVICES.find((s) => s.id === state.selectedServiceId) || SERVICES[0];
        if (service.lockDesignTier) {
          state.includeRemovalAddon = false;
          removalCheckbox.checked = false;
          syncRemovalAddonUI();
          return;
        }
        state.includeRemovalAddon = removalCheckbox.checked;
        syncRemovalAddonUI();
        updateSummaryUI();
      });
    }

    // Portfolio filter buttons
    document.querySelectorAll('.portfolio-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setPortfolioFilter(btn.dataset.filter);
      });
    });

    // Lightbox events (buttons + pinch/double-tap/pan/swipe)
    document.getElementById('lightboxCloseBtn').addEventListener('click', closeLightbox);
    document.getElementById('lightboxBackdrop').addEventListener('click', () => {
      if (Date.now() < LB_ZOOM.suppressBackdropCloseUntil) return;
      if (LB_ZOOM.scale <= LB_ZOOM.SNAP_BACK) closeLightbox();
    });
    const lightboxDialog = document.getElementById('lightboxDialog');
    const lightboxStage = document.getElementById('lightboxStage');
    const lightboxImg = document.getElementById('lightboxImg');

    lightboxDialog.addEventListener('click', (e) => {
      if (e.target.id !== 'lightboxDialog') return;
      if (Date.now() < LB_ZOOM.suppressBackdropCloseUntil) return;
      if (LB_ZOOM.scale <= LB_ZOOM.SNAP_BACK) closeLightbox();
    });
    document.getElementById('lightboxPrevBtn').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lightboxNextBtn').addEventListener('click', () => stepLightbox(1));

    // Touch gestures on the lightbox stage (pinch 1x-4x, double-tap 1x<->2.5x, clamped pan, 1x swipe)
    lightboxStage.addEventListener('touchstart', (e) => {
      if (lightboxDialog.hidden) return;
      LB_ZOOM.lastTouchTime = Date.now();
      if (e.touches.length === 2) {
        LB_ZOOM.isPinching = true;
        LB_ZOOM.hadMultiTouch = true;
        LB_ZOOM.isPanning = false;
        LB_ZOOM.isSwiping = false;
        LB_ZOOM.lastTapTime = 0;
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        const mid = getTouchMidpoint(t1, t2);
        const pt = getStagePoint(mid.x, mid.y);
        LB_ZOOM.pinchStartDist = Math.max(1, getTouchDistance(t1, t2));
        LB_ZOOM.pinchStartScale = LB_ZOOM.scale;
        LB_ZOOM.pinchAnchorIx = (pt.dx - LB_ZOOM.x) / LB_ZOOM.scale;
        LB_ZOOM.pinchAnchorIy = (pt.dy - LB_ZOOM.y) / LB_ZOOM.scale;
        applyLightboxTransform(false);
        return;
      }

      if (e.touches.length === 1 && !LB_ZOOM.hadMultiTouch) {
        const t = e.touches[0];
        LB_ZOOM.tapStartX = t.clientX;
        LB_ZOOM.tapStartY = t.clientY;

        if (LB_ZOOM.scale > LB_ZOOM.SNAP_BACK) {
          LB_ZOOM.isPanning = true;
          LB_ZOOM.isSwiping = false;
          LB_ZOOM.panStartClientX = t.clientX;
          LB_ZOOM.panStartClientY = t.clientY;
          LB_ZOOM.panStartX = LB_ZOOM.x;
          LB_ZOOM.panStartY = LB_ZOOM.y;
          applyLightboxTransform(false);
        } else {
          LB_ZOOM.isSwiping = true;
          LB_ZOOM.isPanning = false;
          LB_ZOOM.swipeStartX = t.clientX;
          LB_ZOOM.swipeStartY = t.clientY;
        }
      }
    }, { passive: true });

    lightboxStage.addEventListener('touchmove', (e) => {
      if (lightboxDialog.hidden) return;
      LB_ZOOM.lastTouchTime = Date.now();
      if (LB_ZOOM.isPinching && e.touches.length === 2) {
        e.preventDefault();
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        const dist = getTouchDistance(t1, t2);
        const ratio = dist / LB_ZOOM.pinchStartDist;
        let nextScale = LB_ZOOM.pinchStartScale * ratio;
        if (nextScale < LB_ZOOM.MIN) {
          nextScale = Math.max(LB_ZOOM.ELASTIC_MIN, LB_ZOOM.MIN - (LB_ZOOM.MIN - nextScale) * 0.25);
        } else if (nextScale > LB_ZOOM.MAX) {
          nextScale = Math.min(LB_ZOOM.ELASTIC_MAX, LB_ZOOM.MAX + (nextScale - LB_ZOOM.MAX) * 0.25);
        }
        const mid = getTouchMidpoint(t1, t2);
        const pt = getStagePoint(mid.x, mid.y);
        LB_ZOOM.scale = nextScale;
        LB_ZOOM.x = pt.dx - LB_ZOOM.pinchAnchorIx * nextScale;
        LB_ZOOM.y = pt.dy - LB_ZOOM.pinchAnchorIy * nextScale;
        applyLightboxTransform(false);
        return;
      }

      if (LB_ZOOM.isPanning && e.touches.length === 1 && !LB_ZOOM.hadMultiTouch) {
        e.preventDefault();
        const t = e.touches[0];
        const rawX = LB_ZOOM.panStartX + (t.clientX - LB_ZOOM.panStartClientX);
        const rawY = LB_ZOOM.panStartY + (t.clientY - LB_ZOOM.panStartClientY);
        const clamped = clampLightboxPan(rawX, rawY, LB_ZOOM.scale);
        LB_ZOOM.x = clamped.x;
        LB_ZOOM.y = clamped.y;
        if (Math.hypot(t.clientX - LB_ZOOM.panStartClientX, t.clientY - LB_ZOOM.panStartClientY) > LB_ZOOM.TAP_MOVE_TOLERANCE) {
          LB_ZOOM.lastTapTime = 0;
        }
        applyLightboxTransform(false);
      } else if (LB_ZOOM.isSwiping && e.touches.length === 1) {
        const t = e.touches[0];
        if (Math.hypot(t.clientX - LB_ZOOM.swipeStartX, t.clientY - LB_ZOOM.swipeStartY) > LB_ZOOM.TAP_MOVE_TOLERANCE) {
          LB_ZOOM.lastTapTime = 0;
        }
      }
    }, { passive: false });

    const finishLightboxTouch = (e) => {
      LB_ZOOM.lastTouchTime = Date.now();
      if (LB_ZOOM.isPinching && e.touches.length < 2) {
        LB_ZOOM.isPinching = false;
        LB_ZOOM.suppressBackdropCloseUntil = Date.now() + 350;
        if (LB_ZOOM.scale < LB_ZOOM.SNAP_BACK) {
          LB_ZOOM.scale = 1;
          LB_ZOOM.x = 0;
          LB_ZOOM.y = 0;
          applyLightboxTransform(true);
        } else {
          const settledScale = Math.min(LB_ZOOM.MAX, LB_ZOOM.scale);
          const clamped = clampLightboxPan(LB_ZOOM.x, LB_ZOOM.y, settledScale);
          LB_ZOOM.scale = settledScale;
          LB_ZOOM.x = clamped.x;
          LB_ZOOM.y = clamped.y;
          applyLightboxTransform(true);
        }
      }

      if (e.touches.length === 0) {
        const wasSingleCleanTouch =
          e.type === 'touchend' &&
          !LB_ZOOM.hadMultiTouch &&
          e.changedTouches.length === 1;

        if (wasSingleCleanTouch) {
          const t = e.changedTouches[0];
          const moved = Math.hypot(t.clientX - LB_ZOOM.tapStartX, t.clientY - LB_ZOOM.tapStartY);
          const now = Date.now();
          if (moved <= LB_ZOOM.TAP_MOVE_TOLERANCE) {
            const isQuickDoubleTap =
              LB_ZOOM.lastTapTime > 0 &&
              now - LB_ZOOM.lastTapTime <= LB_ZOOM.DOUBLE_TAP_MS &&
              Math.hypot(t.clientX - LB_ZOOM.lastTapX, t.clientY - LB_ZOOM.lastTapY) <= LB_ZOOM.DOUBLE_TAP_DIST;

            LB_ZOOM.isPanning = false;
            LB_ZOOM.isSwiping = false;
            LB_ZOOM.hadMultiTouch = false;

            if (isQuickDoubleTap) {
              LB_ZOOM.lastTapTime = 0;
              LB_ZOOM.suppressBackdropCloseUntil = now + 500;
              toggleLightboxZoomAt(t.clientX, t.clientY);
              return;
            }

            LB_ZOOM.lastTapTime = now;
            LB_ZOOM.lastTapX = t.clientX;
            LB_ZOOM.lastTapY = t.clientY;
            LB_ZOOM.suppressBackdropCloseUntil = now + 350;
            return;
          }
          LB_ZOOM.lastTapTime = 0;
        } else if (e.type === 'touchcancel') {
          LB_ZOOM.lastTapTime = 0;
        }

        if (LB_ZOOM.isPanning) {
          LB_ZOOM.isPanning = false;
          LB_ZOOM.suppressBackdropCloseUntil = Date.now() + 350;
          const clamped = clampLightboxPan(LB_ZOOM.x, LB_ZOOM.y, LB_ZOOM.scale);
          LB_ZOOM.x = clamped.x;
          LB_ZOOM.y = clamped.y;
          applyLightboxTransform(true);
        } else if (LB_ZOOM.isSwiping && !LB_ZOOM.hadMultiTouch && e.changedTouches.length === 1) {
          LB_ZOOM.isSwiping = false;
          if (LB_ZOOM.scale <= LB_ZOOM.SNAP_BACK) {
            const dx = e.changedTouches[0].clientX - LB_ZOOM.swipeStartX;
            const dy = e.changedTouches[0].clientY - LB_ZOOM.swipeStartY;
            if (Math.abs(dy) <= Math.abs(dx) && Math.abs(dx) >= LB_ZOOM.SWIPE_MIN_PX) {
              LB_ZOOM.suppressBackdropCloseUntil = Date.now() + 350;
              stepLightbox(dx < 0 ? 1 : -1);
            }
          }
        }
        LB_ZOOM.hadMultiTouch = false;
        LB_ZOOM.isSwiping = false;
        LB_ZOOM.isPanning = false;
      }
    };

    lightboxStage.addEventListener('touchend', finishLightboxTouch, { passive: true });
    lightboxStage.addEventListener('touchcancel', finishLightboxTouch, { passive: true });

    // Lightweight desktop double-click zoom (1x <-> 2.5x) & drag-to-pan when zoomed
    // Guarded against synthetic dblclick fired after touch events on Android Chrome
    if (lightboxImg) {
      lightboxImg.addEventListener('dblclick', (e) => {
        if (lightboxDialog.hidden) return;
        if (Date.now() - LB_ZOOM.lastTouchTime < LB_ZOOM.TOUCH_DBLCLICK_GUARD_MS) {
          e.preventDefault();
          return;
        }
        e.preventDefault();
        toggleLightboxZoomAt(e.clientX, e.clientY);
      });
    }

    lightboxStage.addEventListener('mousedown', (e) => {
      if (lightboxDialog.hidden || e.button !== 0) return;
      if (LB_ZOOM.scale <= LB_ZOOM.SNAP_BACK) return;
      e.preventDefault();
      LB_ZOOM.mouseDragging = true;
      LB_ZOOM.mouseMoved = false;
      LB_ZOOM.panStartClientX = e.clientX;
      LB_ZOOM.panStartClientY = e.clientY;
      LB_ZOOM.panStartX = LB_ZOOM.x;
      LB_ZOOM.panStartY = LB_ZOOM.y;
      applyLightboxTransform(false);
    });

    window.addEventListener('mousemove', (e) => {
      if (!LB_ZOOM.mouseDragging) return;
      const rawX = LB_ZOOM.panStartX + (e.clientX - LB_ZOOM.panStartClientX);
      const rawY = LB_ZOOM.panStartY + (e.clientY - LB_ZOOM.panStartClientY);
      if (Math.hypot(e.clientX - LB_ZOOM.panStartClientX, e.clientY - LB_ZOOM.panStartClientY) > 4) {
        LB_ZOOM.mouseMoved = true;
      }
      const clamped = clampLightboxPan(rawX, rawY, LB_ZOOM.scale);
      LB_ZOOM.x = clamped.x;
      LB_ZOOM.y = clamped.y;
      applyLightboxTransform(false);
    });

    window.addEventListener('mouseup', () => {
      if (!LB_ZOOM.mouseDragging) return;
      LB_ZOOM.mouseDragging = false;
      if (LB_ZOOM.mouseMoved) {
        LB_ZOOM.suppressBackdropCloseUntil = Date.now() + 250;
      }
      applyLightboxTransform(true);
    });

    // Horizontal swipe on dialog chrome outside stage only at 1x
    let outerSwipeX = 0;
    let outerSwipeY = 0;
    let outerSwipeActive = false;
    lightboxDialog.addEventListener('touchstart', (e) => {
      if (lightboxDialog.hidden || e.touches.length !== 1 || LB_ZOOM.scale > LB_ZOOM.SNAP_BACK) {
        outerSwipeActive = false;
        return;
      }
      if (lightboxStage.contains(e.target)) {
        outerSwipeActive = false;
        return;
      }
      outerSwipeX = e.touches[0].clientX;
      outerSwipeY = e.touches[0].clientY;
      outerSwipeActive = true;
    }, { passive: true });
    lightboxDialog.addEventListener('touchend', (e) => {
      if (!outerSwipeActive || lightboxDialog.hidden || e.changedTouches.length !== 1) return;
      outerSwipeActive = false;
      if (LB_ZOOM.scale > LB_ZOOM.SNAP_BACK) return;
      const dx = e.changedTouches[0].clientX - outerSwipeX;
      const dy = e.changedTouches[0].clientY - outerSwipeY;
      if (Math.abs(dy) <= Math.abs(dx) && Math.abs(dx) >= LB_ZOOM.SWIPE_MIN_PX) {
        LB_ZOOM.suppressBackdropCloseUntil = Date.now() + 350;
        stepLightbox(dx < 0 ? 1 : -1);
      }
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
  updatePortfolioFilterLabels();
  renderPortfolio();
  updateSummaryUI();
  bindEvents();
  setupStickyBarVisibility();
})();
