/* ==========================================================================
   ZAFIRA WONDERLAND — CORE INTERACTIONS ENGINE (js/interactions.js)
   Hydrates dynamic sections, interactive map, filters, modals & scroll reveal
   ========================================================================== */

(function () {
    const DATA = window.ZAFIRA_DATA;
    if (!DATA) {
        console.warn('ZAFIRA_DATA tidak ditemukan. Pastikan js/data.js dimuat terlebih dahulu.');
        return;
    }

    /* ------------------------------------------------------------------------
       1. UTILITIES
       ------------------------------------------------------------------------ */
    const qs = (sel, parent = document) => parent.querySelector(sel);
    const qsa = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

    function lockBody(locked) {
        document.body.style.overflow = locked ? 'hidden' : '';
    }

    /* ------------------------------------------------------------------------
       2. MOBILE NAVIGATION DRAWER
       ------------------------------------------------------------------------ */
    function initMobileDrawer() {
        const btn = qs('#mobileMenuBtn');
        const drawer = qs('#mobileDrawer');
        const backdrop = qs('#mobileDrawerBackdrop');
        const panel = qs('#mobileDrawerPanel');
        const closeBtn = qs('#mobileDrawerClose');
        const links = qsa('.mobile-nav-link', drawer || document);

        if (!btn || !drawer || !panel) return;

        const open = () => {
            drawer.classList.remove('opacity-0', 'pointer-events-none');
            drawer.setAttribute('aria-hidden', 'false');
            panel.classList.remove('translate-x-full');
            btn.setAttribute('aria-expanded', 'true');
            lockBody(true);
        };

        const close = () => {
            drawer.classList.add('opacity-0', 'pointer-events-none');
            drawer.setAttribute('aria-hidden', 'true');
            panel.classList.add('translate-x-full');
            btn.setAttribute('aria-expanded', 'false');
            lockBody(false);
        };

        btn.addEventListener('click', open);
        if (closeBtn) closeBtn.addEventListener('click', close);
        if (backdrop) backdrop.addEventListener('click', close);
        links.forEach((link) => link.addEventListener('click', close));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
                close();
            }
        });
    }

    /* ------------------------------------------------------------------------
       3. LIVE OPERATIONAL HOURS & NEXT SHOW BADGE (HERO)
       ------------------------------------------------------------------------ */
    function initHeroLiveStatus() {
        const hoursEl = qs('#heroHoursText');
        const nextTitleEl = qs('#heroNextShowTitle');
        const nextTimeEl = qs('#heroNextShowTime');

        const now = new Date();
        const day = now.getDay(); // 0 = Minggu, 6 = Sabtu
        const isWeekend = day === 0 || day === 6 || day === 5;

        if (hoursEl) {
            hoursEl.textContent = isWeekend ? DATA.brand.hours.weekend : DATA.brand.hours.weekday;
        }

        if (nextTitleEl && nextTimeEl && Array.isArray(DATA.shows)) {
            const currentMinutes = now.getHours() * 60 + now.getMinutes();
            const parseMinutes = (timeStr) => {
                const [h, m] = timeStr.replace('.', ':').split(':').map(Number);
                return h * 60 + (m || 0);
            };

            const upcoming =
                DATA.shows.find((show) => parseMinutes(show.time) > currentMinutes) ||
                DATA.shows[DATA.shows.length - 1];

            if (upcoming) {
                nextTitleEl.textContent = upcoming.title;
                nextTimeEl.textContent = `${upcoming.time} WIB · ${upcoming.land.split('→')[0].trim()}`;
            }
        }
    }

    /* ------------------------------------------------------------------------
       4. RENDER 5 THEMATIC LANDS
       ------------------------------------------------------------------------ */
    function renderLands() {
        const grid = qs('#landsGrid');
        if (!grid) return;

        const landImages = {
            'royal-courtyard': 'images/land-royal-courtyard.jpeg',
            'blossom-garden': 'images/land-blossom-garden.jpeg',
            'whispering-forest': 'images/land-whispering-forest.jpeg',
            'cloudspire-valley': 'images/land-cloudspire-valley.jpeg',
            'frostlight-village': 'images/land-frostlight-village.jpeg'
        };

        const numerals = ['I', 'II', 'III', 'IV', 'V'];

        grid.innerHTML = DATA.lands
            .map(
                (land, idx) => `
        <article
          class="land-accordion-panel ${idx === 0 ? 'is-active' : ''}"
          data-land-card="${land.id}"
          tabindex="0"
          role="button"
          aria-expanded="${idx === 0 ? 'true' : 'false'}"
        >
          <img
            src="${landImages[land.id] || landImages['royal-courtyard']}"
            alt="${land.name}"
            loading="lazy"
            class="land-accordion-img"
          />
          <div class="land-accordion-vignette"></div>

          <!-- Label vertikal saat panel menyempit -->
          <div class="land-accordion-collapsed">
            <span class="land-numeral">${numerals[idx] || idx + 1}</span>
            <span class="land-vertical-title">${land.name}</span>
          </div>

          <!-- Konten penuh saat panel aktif -->
          <div class="land-accordion-content">
            <div class="land-top-bar">
              <span class="land-chapter-pill">
                Chapter 0${idx + 1} · ${land.crowdLevel}
              </span>
              <span class="land-roman-badge">${numerals[idx] || idx + 1}</span>
            </div>

            <div class="land-bottom-info">
              <h3 class="land-title">${land.name}</h3>
              <p class="land-tagline">${land.tagline}</p>
              <p class="land-desc">${land.description}</p>

              <div class="land-highlights">
                ${land.highlights.map((h) => `<span>✦ ${h}</span>`).join('')}
              </div>

              <button
                type="button"
                data-jump-land="${land.id}"
                class="land-cta-btn"
              >
                <span>Jelajahi di Peta Kerajaan</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </article>
      `
            )
            .join('');

        const panels = qsa('.land-accordion-panel', grid);

        const activatePanel = (target) => {
            panels.forEach((p) => {
                const isCurrent = p === target;
                p.classList.toggle('is-active', isCurrent);
                p.setAttribute('aria-expanded', String(isCurrent));
            });
        };

        panels.forEach((panel) => {
            panel.addEventListener('mouseenter', () => {
                if (window.innerWidth >= 1024) activatePanel(panel);
            });
            panel.addEventListener('click', (e) => {
                if (e.target.closest('[data-jump-land]')) return;
                activatePanel(panel);
            });
            panel.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activatePanel(panel);
                }
            });
        });

        qsa('[data-jump-land]', grid).forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const landId = btn.getAttribute('data-jump-land');
                selectMapLand(landId);
                const mapSection = qs('#park-map');
                if (mapSection) mapSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    }

    /* ------------------------------------------------------------------------
       5. INTERACTIVE SVG PARK MAP
       ------------------------------------------------------------------------ */
    function selectMapLand(landId) {
        const land = DATA.lands.find((l) => l.id === landId) || DATA.lands[0];
        if (!land) return;

        const elCrowd = qs('#mapDetailCrowd');
        const elIcon = qs('#mapDetailIcon');
        const elName = qs('#mapDetailName');
        const elTagline = qs('#mapDetailTagline');
        const elDesc = qs('#mapDetailDesc');
        const elHighlights = qs('#mapDetailHighlights');
        const elFacilities = qs('#mapDetailFacilities');

        if (elCrowd) elCrowd.textContent = `Keramaian: ${land.crowdLevel}`;
        if (elIcon) elIcon.textContent = land.icon;
        if (elName) elName.textContent = land.name;
        if (elTagline) elTagline.textContent = land.tagline;
        if (elDesc) elDesc.textContent = land.description;

        if (elHighlights) {
            elHighlights.innerHTML = land.highlights
                .map(
                    (item) => `
          <span
            class="px-3 py-1 rounded-full text-xs font-medium border"
            style="border-color: var(--border-gold); color: var(--text-primary); background: var(--gradient-gold-soft);"
          >
            ✨ ${item}
          </span>`
                )
                .join('');
        }

        if (elFacilities) {
            elFacilities.innerHTML = land.facilities
                .map(
                    (item) => `
          <span
            class="px-3 py-1 rounded-full text-xs border"
            style="border-color: var(--border-subtle); color: var(--text-secondary); background: var(--bg-primary);"
          >
            ${item}
          </span>`
                )
                .join('');
        }

        qsa('[data-map-pin]').forEach((pin) => {
            const isSelected = pin.getAttribute('data-map-pin') === land.id;
            pin.setAttribute('aria-pressed', String(isSelected));
            pin.style.transform = isSelected
                ? 'translate(-50%, -50%) scale(1.14)'
                : 'translate(-50%, -50%) scale(1)';
            pin.style.zIndex = isSelected ? '20' : '10';
            pin.style.boxShadow = isSelected
                ? `0 0 0 6px ${land.themeColor}33, 0 12px 28px rgba(11,16,38,0.28)`
                : '0 8px 20px rgba(11,16,38,0.18)';
        });
    }

    function initInteractiveMap() {
        const container = qs('#mapPinsContainer');
        if (!container) return;

        container.innerHTML = DATA.lands
            .map(
                (land) => `
        <button
          type="button"
          data-map-pin="${land.id}"
          class="absolute flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full border text-xs font-semibold transition-all duration-300 cursor-pointer"
          style="
            left: ${land.mapPos.x}%;
            top: ${land.mapPos.y}%;
            transform: translate(-50%, -50%);
            background: var(--bg-elevated);
            color: var(--text-primary);
            border-color: ${land.themeColor};
          "
          title="${land.name}"
        >
          <span class="text-sm sm:text-base">${land.icon}</span>
          <span class="hidden sm:inline whitespace-nowrap">${land.shortName}</span>
        </button>
      `
            )
            .join('');

        qsa('[data-map-pin]', container).forEach((pin) => {
            pin.addEventListener('click', () => {
                selectMapLand(pin.getAttribute('data-map-pin'));
            });
        });

        selectMapLand(DATA.lands[0].id);
    }

    /* ------------------------------------------------------------------------
       6. ATTRACTIONS CATALOG, FILTERING & DETAIL MODAL
       ------------------------------------------------------------------------ */
    function openAttractionModal(attr) {
        const modal = qs('#attractionModal');
        if (!modal || !attr) return;

        qs('#modalAttractionImg').src = attr.image;
        qs('#modalAttractionImg').alt = attr.name;
        qs('#modalAttractionBadge').textContent = attr.badge;
        qs('#modalAttractionLand').textContent = attr.landName;
        qs('#modalAttractionTitle').textContent = attr.name;
        qs('#modalAttractionDesc').textContent = attr.fullDesc;
        qs('#modalAttractionHeight').textContent = attr.minHeight;
        qs('#modalAttractionDuration').textContent = attr.duration;
        qs('#modalAttractionWait').textContent = attr.waitTime;
        qs('#modalAttractionTip').textContent = attr.tip;

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        lockBody(true);
    }

    function closeAttractionModal() {
        const modal = qs('#attractionModal');
        if (!modal) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        lockBody(false);
    }

    function renderAttractions(filter = 'all') {
        const grid = qs('#attractionsGrid');
        if (!grid) return;

        const list =
            filter === 'all'
                ? DATA.attractions
                : DATA.attractions.filter((item) => item.categories.includes(filter));

        grid.innerHTML = list
            .map(
                (attr, idx) => `
        <article
          class="royal-glass card-lift rounded-3xl overflow-hidden flex flex-col justify-between group cursor-pointer"
          data-open-attraction="${attr.id}"
          style="animation: fadeInUp 0.45s var(--ease-royal) ${Math.min(idx * 45, 300)}ms both;"
        >
          <div>
            <div class="relative h-56 overflow-hidden">
              <img
                src="${attr.image}"
                alt="${attr.name}"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                class="absolute inset-0 pointer-events-none"
                style="background: linear-gradient(180deg, transparent 45%, rgba(11, 16, 38, 0.72) 100%);"
              ></div>
              <span
                class="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-semibold"
                style="background: var(--gradient-gold-foil); color: #1a150b;"
              >
                ${attr.badge}
              </span>
              <span
                class="absolute bottom-3.5 right-4 px-2.5 py-1 rounded-full text-[11px] font-medium text-white border border-white/25 tabular-nums"
                style="background: rgba(11, 16, 38, 0.62); backdrop-filter: blur(6px);"
              >
                ★ ${attr.rating.toFixed(1)}
              </span>
            </div>

            <div class="p-6">
              <p class="text-[11px] uppercase tracking-[0.2em] mb-1" style="color: var(--accent-gold);">
                ${attr.landName}
              </p>
              <h3 class="font-display font-bold text-xl leading-snug mb-2" style="color: var(--text-primary);">
                ${attr.name}
              </h3>
              <p class="text-sm leading-relaxed" style="color: var(--text-secondary);">
                ${attr.shortDesc}
              </p>
            </div>
          </div>

          <div class="px-6 pb-6 pt-3 border-t flex items-center justify-between text-xs" style="border-color: var(--border-subtle); color: var(--text-muted);">
            <span>⏱ ${attr.duration} · Antre ~${attr.waitTime}</span>
            <span class="font-semibold" style="color: var(--accent-gold);">Detail →</span>
          </div>
        </article>
      `
            )
            .join('');

        qsa('[data-open-attraction]', grid).forEach((card) => {
            card.addEventListener('click', () => {
                const id = card.getAttribute('data-open-attraction');
                const found = DATA.attractions.find((a) => a.id === id);
                openAttractionModal(found);
            });
        });
    }

    function styleFilterPill(btn, isActive) {
        if (isActive) {
            btn.style.background = 'var(--gradient-gold-foil)';
            btn.style.color = '#1a150b';
            btn.style.borderColor = 'rgba(247, 228, 181, 0.7)';
            btn.classList.add('is-active');
        } else {
            btn.style.background = 'var(--surface-card)';
            btn.style.color = 'var(--text-secondary)';
            btn.style.borderColor = 'var(--border-card)';
            btn.classList.remove('is-active');
        }
    }

    function initAttractions() {
        const pills = qsa('#attractionFilters .filter-pill');
        pills.forEach((pill, i) => {
            styleFilterPill(pill, i === 0);
            pill.addEventListener('click', () => {
                const filter = pill.getAttribute('data-filter');
                pills.forEach((p) => styleFilterPill(p, p === pill));
                renderAttractions(filter);
            });
        });

        renderAttractions('all');

        const closeBtn = qs('#modalAttractionClose');
        const modal = qs('#attractionModal');
        if (closeBtn) closeBtn.addEventListener('click', closeAttractionModal);
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeAttractionModal();
            });
        }
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
                closeAttractionModal();
            }
        });
    }

    /* ------------------------------------------------------------------------
       7. DAILY PARADE & LIVE SHOW TIMELINE
       ------------------------------------------------------------------------ */
    function renderShowsTimeline() {
        const container = qs('#showsTimeline');
        if (!container) return;

        const now = new Date();
        const nowMinutes = now.getHours() * 60 + now.getMinutes();
        const toMin = (str) => {
            const [h, m] = str.replace('.', ':').split(':').map(Number);
            return h * 60 + (m || 0);
        };

        container.innerHTML = DATA.shows
            .map((show, idx) => {
                const startMin = toMin(show.time);
                const endMin = toMin(show.endTime);
                const isLive = nowMinutes >= startMin && nowMinutes <= endMin;
                const isPast = nowMinutes > endMin;

                const badgeHTML = isLive
                    ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-500 border border-emerald-500/40"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Sedang Berlangsung</span>`
                    : isPast
                        ? `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-medium border" style="border-color: var(--border-subtle); color: var(--text-muted);">Selesai Hari Ini</span>`
                        : `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold border" style="border-color: var(--border-gold); color: var(--accent-gold);">${show.category}</span>`;

                return `
        <article
          class="royal-glass rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 reveal delay-${Math.min(idx + 1, 5)}"
          style="${isPast ? 'opacity: 0.72;' : ''}"
        >
          <div class="shrink-0 sm:w-32">
            <p class="font-editorial font-bold text-2xl tabular-nums text-gold-foil leading-none">
              ${show.time}
            </p>
            <p class="text-xs tabular-nums mt-1" style="color: var(--text-muted);">
              s/d ${show.endTime} WIB
            </p>
          </div>

          <div class="flex-1">
            <div class="flex flex-wrap items-center gap-2.5 mb-1.5">
              ${badgeHTML}
              <span class="text-xs" style="color: var(--text-muted);">📍 ${show.land}</span>
            </div>
            <h3 class="font-display font-bold text-lg sm:text-xl" style="color: var(--text-primary);">
              ${show.title}
            </h3>
            <p class="text-sm mt-1 leading-relaxed" style="color: var(--text-secondary);">
              ${show.description}
            </p>
          </div>
        </article>
      `;
            })
            .join('');
    }

    /* ------------------------------------------------------------------------
       8. EDITORIAL GALLERY & LIGHTBOX
       ------------------------------------------------------------------------ */
    function openLightbox(item) {
        const lb = qs('#galleryLightbox');
        if (!lb || !item) return;

        qs('#lightboxImg').src = item.image;
        qs('#lightboxImg').alt = item.title;
        qs('#lightboxTitle').textContent = item.title;
        qs('#lightboxLand').textContent = item.land;

        lb.classList.add('is-open');
        lb.setAttribute('aria-hidden', 'false');
        lockBody(true);
    }

    function closeLightbox() {
        const lb = qs('#galleryLightbox');
        if (!lb) return;
        lb.classList.remove('is-open');
        lb.setAttribute('aria-hidden', 'true');
        lockBody(false);
    }

    function renderGallery(mode = 'all') {
        const grid = qs('#galleryGrid');
        if (!grid) return;

        const list =
            mode === 'all' ? DATA.gallery : DATA.gallery.filter((item) => item.mode === mode);

        grid.innerHTML = list
            .map(
                (item) => `
        <button
          type="button"
          data-lightbox-id="${item.id}"
          class="group relative overflow-hidden rounded-3xl border aspect-[4/3] text-left cursor-pointer"
          style="border-color: var(--border-card);"
        >
          <img
            src="${item.image}"
            alt="${item.title}"
            loading="lazy"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            class="absolute inset-0 flex flex-col justify-end p-5 transition-opacity duration-300"
            style="background: linear-gradient(180deg, transparent 35%, rgba(11, 16, 38, 0.82) 100%);"
          >
            <span class="text-[10px] uppercase tracking-[0.22em] text-amber-300">
              ${item.mode === 'night' ? '🌙 Night Magic' : '☀️ Daytime Charm'} · ${item.land}
            </span>
            <span class="font-editorial text-xl text-white mt-0.5 leading-snug">
              ${item.title}
            </span>
          </div>
        </button>
      `
            )
            .join('');

        qsa('[data-lightbox-id]', grid).forEach((btn) => {
            btn.addEventListener('click', () => {
                const found = DATA.gallery.find((g) => g.id === btn.getAttribute('data-lightbox-id'));
                openLightbox(found);
            });
        });
    }

    function initGallery() {
        const pills = qsa('#galleryFilters .gallery-pill');
        pills.forEach((pill, i) => {
            styleFilterPill(pill, i === 0);
            pill.addEventListener('click', () => {
                const mode = pill.getAttribute('data-gallery-filter');
                pills.forEach((p) => styleFilterPill(p, p === pill));
                renderGallery(mode);
            });
        });

        renderGallery('all');

        const lb = qs('#galleryLightbox');
        const closeBtn = qs('#lightboxClose');
        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        if (lb) {
            lb.addEventListener('click', (e) => {
                if (e.target === lb) closeLightbox();
            });
        }
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lb && lb.classList.contains('is-open')) {
                closeLightbox();
            }
        });
    }

    /* ------------------------------------------------------------------------
       9. ROYAL DINING & FAQ ACCORDION
       ------------------------------------------------------------------------ */
    function renderDining() {
        const grid = qs('#diningGrid');
        if (!grid) return;

        const diningImages = [
            'images/dining-banquet-hall.jpeg',
            'images/dining-tea-room.jpeg',
            'images/dining-cocoa-chalet.jpeg'
        ];
        const numerals = ['I', 'II', 'III'];

        grid.innerHTML = DATA.dining
            .map((spot, idx) => {
                const isCenter = idx === 1;
                return `
        <article class="dining-royal-card ${isCenter ? 'is-featured' : ''} reveal delay-${idx + 1}">
          <div class="dining-arch-media">
            <img
              src="${diningImages[idx] || diningImages[0]}"
              alt="${spot.name}"
              loading="lazy"
            />
            <div class="dining-media-vignette"></div>
            <span class="dining-roman-seal">${numerals[idx] || idx + 1}</span>
          </div>

          <div class="dining-body">
            <p class="dining-type">${spot.type}</p>
            <h3 class="dining-title">${spot.name}</h3>
            <p class="dining-land">📍 ${spot.land}</p>
            <div class="dining-divider"><span>✦</span></div>
            <p class="dining-desc">${spot.desc}</p>

            <div class="dining-footer">
              <div class="dining-sig-row">
                <span class="dining-sig-label">Signature Dish</span>
                <span class="dining-sig-value">${spot.signature}</span>
              </div>
              <div class="dining-price-row">
                <span>Kisaran</span>
                <strong class="tabular-nums">${spot.priceRange}</strong>
              </div>
            </div>
          </div>
        </article>
      `;
            })
            .join('');
    }

    function renderFAQs() {
        const list = qs('#faqList');
        if (!list) return;

        list.innerHTML = DATA.faqs
            .map(
                (faq, idx) => `
        <div class="royal-glass rounded-2xl overflow-hidden reveal delay-${Math.min(idx + 1, 5)}">
          <button
            type="button"
            class="faq-trigger w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-medium text-sm sm:text-base cursor-pointer"
            style="color: var(--text-primary);"
            aria-expanded="false"
          >
            <span>${faq.q}</span>
            <span class="faq-icon text-xl shrink-0 transition-transform duration-300" style="color: var(--accent-gold);">+</span>
          </button>
          <div class="faq-answer max-h-0 overflow-hidden transition-all duration-300">
            <p class="px-6 pb-5 text-sm leading-relaxed" style="color: var(--text-secondary);">
              ${faq.a}
            </p>
          </div>
        </div>
      `
            )
            .join('');

        qsa('.faq-trigger', list).forEach((trigger) => {
            trigger.addEventListener('click', () => {
                const isOpen = trigger.getAttribute('aria-expanded') === 'true';
                const answer = trigger.nextElementSibling;
                const icon = qs('.faq-icon', trigger);

                // Close others for cleaner UX
                qsa('.faq-trigger', list).forEach((other) => {
                    other.setAttribute('aria-expanded', 'false');
                    other.nextElementSibling.style.maxHeight = '0px';
                    const otherIcon = qs('.faq-icon', other);
                    if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                });

                if (!isOpen) {
                    trigger.setAttribute('aria-expanded', 'true');
                    answer.style.maxHeight = `${answer.scrollHeight + 24}px`;
                    if (icon) icon.style.transform = 'rotate(45deg)';
                }
            });
        });
    }

    /* ------------------------------------------------------------------------
       10. SCROLL REVEAL OBSERVER
       ------------------------------------------------------------------------ */
    function initScrollReveal() {
        const targets = qsa('.reveal, .reveal-scale');
        if (!targets.length) return;

        if (!('IntersectionObserver' in window)) {
            targets.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        targets.forEach((el) => observer.observe(el));
    }

    /* ------------------------------------------------------------------------
       11. BOOTSTRAP
       ------------------------------------------------------------------------ */
    initMobileDrawer();
    initHeroLiveStatus();
    renderLands();
    initInteractiveMap();
    initAttractions();
    renderShowsTimeline();
    initGallery();
    renderDining();
    renderFAQs();
    initScrollReveal();


    /* ------------------------------------------------------------------------
     INTERACTIVE MAP PREVIEW PHOTO ENHANCER
     ------------------------------------------------------------------------ */
    const MAP_PREVIEW_IMAGES = {
        'royal-courtyard': 'images/land-royal-courtyard.jpeg',
        'blossom-garden': 'images/land-blossom-garden.jpeg',
        'whispering-forest': 'images/land-whispering-forest.jpeg',
        'cloudspire-valley': 'images/land-cloudspire-valley.jpeg',
        'frostlight-village': 'images/land-frostlight-village.jpeg'
    };

    function initMapPreviewEnhancer() {
        const mapSection = qs('#park-map');
        const detailPanel = mapSection ? qsa('.royal-glass', mapSection)[1] : null;
        if (!mapSection || !detailPanel || qs('#mapDetailPreviewWrap', detailPanel)) return;

        const wrap = document.createElement('div');
        wrap.id = 'mapDetailPreviewWrap';
        wrap.innerHTML = `<img id="mapDetailPreviewImg" src="${MAP_PREVIEW_IMAGES['royal-courtyard']}" alt="Preview Zona" />`;
        detailPanel.prepend(wrap);

        const previewImg = qs('#mapDetailPreviewImg', wrap);

        const updateActiveMapPin = (landId) => {
            qsa('[data-map-pin]', mapSection).forEach((pin) => {
                const isCurrent = pin.getAttribute('data-map-pin') === landId;
                pin.classList.toggle('is-active', isCurrent);
                pin.setAttribute('aria-pressed', String(isCurrent));
            });

            const nextSrc = MAP_PREVIEW_IMAGES[landId];
            if (previewImg && nextSrc) {
                previewImg.style.opacity = '0.35';
                previewImg.style.transform = 'scale(1.06)';
                setTimeout(() => {
                    previewImg.src = nextSrc;
                    previewImg.style.opacity = '1';
                    previewImg.style.transform = 'scale(1)';
                }, 160);
            }
        };

        qsa('[data-map-pin]', mapSection).forEach((pin) => {
            pin.addEventListener('click', () => {
                updateActiveMapPin(pin.getAttribute('data-map-pin'));
            });
        });

        updateActiveMapPin('royal-courtyard');
    }

    initMapPreviewEnhancer();


    /* ------------------------------------------------------------------------
       FOOTER INTERACTIVITY (NEWSLETTER, COPY CONCIERGE, LIVE STATUS, BACK TOP)
       ------------------------------------------------------------------------ */
    function initFooterEnhancer() {
        // 1. Live Operational Status
        const statusEl = qs('#footerLiveStatus');
        if (statusEl) {
            const now = new Date();
            const day = now.getDay(); // 0 = Minggu, 6 = Sabtu
            const hour = now.getHours() + now.getMinutes() / 60;
            const isWeekend = day === 0 || day === 6;
            const isOpen = isWeekend ? hour >= 8 && hour < 21 : hour >= 9 && hour < 18;

            statusEl.classList.toggle('is-closed', !isOpen);
            const label = statusEl.querySelector('span:last-child');
            if (label) {
                label.textContent = isOpen
                    ? `Gerbang Sedang Buka · Tutup ${isWeekend ? '21.00' : '18.00'} WIB`
                    : `Gerbang Tutup · Buka besok ${day === 5 || day === 6 ? '08.00' : '09.00'} WIB`;
            }
        }

        // 2. Klik untuk Salin WA / Email
        qsa('[data-copy-text]').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const text = btn.getAttribute('data-copy-text');
                const hint = btn.querySelector('.footer-copy-hint');
                try {
                    await navigator.clipboard.writeText(text);
                    if (hint) {
                        const orig = hint.textContent;
                        hint.textContent = 'Tersalin!';
                        setTimeout(() => (hint.textContent = orig), 1600);
                    }
                } catch {
                    if (hint) hint.textContent = 'Gagal';
                }
            });
        });

        // 3. Newsletter Validation
        const form = qs('#footerNewsletterForm');
        const input = qs('#footerEmailInput');
        const msg = qs('#footerNewsletterMsg');
        if (form && input && msg) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = input.value.trim();
                if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    msg.textContent = 'Mohon masukkan alamat email yang valid.';
                    return;
                }
                msg.textContent = '✦ Undangan Royal Dispatch berhasil dikirim ke inbox Anda.';
                input.value = '';
            });
        }

        // 4. Smooth Back to Top
        const topBtn = qs('#footerBackToTop');
        if (topBtn) {
            topBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    initFooterEnhancer();


    /* ------------------------------------------------------------------------
       ATTRACTIONS INTERACTIVE ENHANCER (3D TILT + SPOTLIGHT + WISHLIST)
       ------------------------------------------------------------------------ */
    function initAttractionsEnhancer() {
        const grid = qs('#attractionsGrid');
        const filterWrap = qs('#attractionFilters');
        if (!grid) return;

        const STORAGE_KEY = 'zafira_saved_rides';
        let saved = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));

        // Tambah indikator jumlah wahana favorit di bawah filter
        let counterBar = qs('#rideWishlistBar');
        if (!counterBar && filterWrap && filterWrap.parentElement) {
            counterBar = document.createElement('div');
            counterBar.id = 'rideWishlistBar';
            filterWrap.parentElement.appendChild(counterBar);
        }

        const updateCounter = () => {
            if (!counterBar) return;
            counterBar.innerHTML =
                saved.size > 0
                    ? `<span>♡ Rencana liburan Anda:</span> <strong>${saved.size} wahana favorit tersimpan</strong>`
                    : `<span>♡ Klik ikon hati pada wahana untuk menyimpan rencana liburan Anda</span>`;
        };

        const enhanceCards = () => {
            qsa('article', grid).forEach((card, idx) => {
                if (card.dataset.enhanced === 'true') return;
                card.dataset.enhanced = 'true';

                const titleEl = qs('h3', card);
                const rideKey = (titleEl ? titleEl.textContent.trim() : `ride-${idx}`);
                const mediaWrap = qs('.relative.h-56', card) || qs('img', card)?.parentElement;

                // 1. Tombol Favorit (Hati)
                if (mediaWrap && !qs('.ride-fav-btn', mediaWrap)) {
                    const favBtn = document.createElement('button');
                    favBtn.type = 'button';
                    favBtn.className = `ride-fav-btn ${saved.has(rideKey) ? 'is-saved' : ''}`;
                    favBtn.setAttribute('aria-label', `Simpan ${rideKey} ke favorit`);
                    favBtn.textContent = saved.has(rideKey) ? '♥' : '♡';

                    favBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        if (saved.has(rideKey)) {
                            saved.delete(rideKey);
                            favBtn.classList.remove('is-saved');
                            favBtn.textContent = '♡';
                        } else {
                            saved.add(rideKey);
                            favBtn.classList.add('is-saved');
                            favBtn.textContent = '♥';
                        }
                        localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved]));
                        updateCounter();
                    });

                    mediaWrap.appendChild(favBtn);
                }

                // 2. Mini Indikator Antrean
                const body = qs('.p-6', card);
                if (body && !qs('.ride-queue-meter', body)) {
                    const cardText = card.textContent || '';
                    const match = cardText.match(/Antre\s*~?(\d+)/i);
                    const mins = match ? parseInt(match[1], 10) : 10;
                    const pct = Math.min(100, Math.max(15, Math.round((mins / 35) * 100)));
                    const label = mins <= 10 ? 'Lancar' : mins <= 20 ? 'Sedang' : 'Ramai';

                    const meter = document.createElement('div');
                    meter.className = 'ride-queue-meter';
                    meter.innerHTML = `
            <span>Antrean: <strong>${label}</strong></span>
            <div class="ride-queue-track"><div class="ride-queue-fill" style="width:${pct}%"></div></div>
          `;
                    body.appendChild(meter);
                }

                // 3. Efek 3D Tilt & Gold Spotlight
                card.addEventListener('mousemove', (e) => {
                    if (window.innerWidth < 1024) return;
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const rx = ((y / rect.height) - 0.5) * -5;
                    const ry = ((x / rect.width) - 0.5) * 5;

                    card.style.setProperty('--spot-x', `${x}px`);
                    card.style.setProperty('--spot-y', `${y}px`);
                    card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
                });

                card.addEventListener('mouseleave', () => {
                    card.style.transform = '';
                });
            });
        };

        enhanceCards();
        updateCounter();

        // Re-run otomatis saat filter kategori diklik
        const observer = new MutationObserver(() => enhanceCards());
        observer.observe(grid, { childList: true });
    }

    initAttractionsEnhancer();
})();