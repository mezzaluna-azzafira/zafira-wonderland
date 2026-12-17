/* ==========================================================================
   ZAFIRA WONDERLAND — BOOKING & WHATSAPP ENGINE (js/booking-engine.js)
   Handles pass selection, weekday/weekend pricing, add-ons & WA checkout
   ========================================================================== */

(function () {
    const DATA = window.ZAFIRA_DATA;
    if (!DATA) {
        console.warn('ZAFIRA_DATA tidak ditemukan. Pastikan js/data.js dimuat lebih dulu.');
        return;
    }

    const qs = (sel, parent = document) => parent.querySelector(sel);
    const qsa = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

    /* ------------------------------------------------------------------------
       1. STATE
       ------------------------------------------------------------------------ */
    const defaultTicket = DATA.tickets.find((t) => t.featured) || DATA.tickets[0];

    const state = {
        mode: 'individu', // 'individu' | 'group'
        selectedTicketId: defaultTicket ? defaultTicket.id : null,
        selectedAddons: new Set(),
        visitDate: '',
        qtyAdult: 2,
        qtyChild: 0,
        guestName: '',
        isWeekend: false
    };

    /* ------------------------------------------------------------------------
       2. FORMATTERS & HELPERS
       ------------------------------------------------------------------------ */
    function formatRupiah(amount) {
        return 'Rp' + Number(amount || 0).toLocaleString('id-ID');
    }

    function getTodayISO() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const d = String(now.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function checkIsWeekend(dateStr) {
        if (!dateStr) return false;
        const [year, month, day] = dateStr.split('-').map(Number);
        const dt = new Date(year, month - 1, day);
        const dow = dt.getDay(); // 0 = Minggu, 6 = Sabtu
        return dow === 0 || dow === 6;
    }

    function formatDateID(dateStr) {
        if (!dateStr) return 'Belum dipilih';
        const [year, month, day] = dateStr.split('-').map(Number);
        const dt = new Date(year, month - 1, day);
        return dt.toLocaleDateString('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }

    function openWhatsApp(message) {
        const phone = String(DATA.brand.whatsappNumber || '').replace(/\D/g, '');
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    /* ------------------------------------------------------------------------
       3. MODE SWITCH TABS (Individu vs Rombongan)
       ------------------------------------------------------------------------ */
    function styleTab(btn, isActive) {
        if (!btn) return;
        if (isActive) {
            btn.classList.add('is-active');
            btn.style.background = 'var(--gradient-gold-foil)';
            btn.style.color = '#1a150b';
            btn.style.boxShadow = '0 4px 16px rgba(184, 142, 63, 0.25)';
        } else {
            btn.classList.remove('is-active');
            btn.style.background = 'transparent';
            btn.style.color = 'var(--text-secondary)';
            btn.style.boxShadow = 'none';
        }
    }

    function initTabs() {
        const tabIndividu = qs('#tabIndividu');
        const tabGroup = qs('#tabGroup');
        const panelIndividu = qs('#panelIndividu');
        const panelGroup = qs('#panelGroup');

        if (!tabIndividu || !tabGroup || !panelIndividu || !panelGroup) return;

        const setMode = (mode) => {
            state.mode = mode;
            const isIndividu = mode === 'individu';
            styleTab(tabIndividu, isIndividu);
            styleTab(tabGroup, !isIndividu);
            panelIndividu.classList.toggle('hidden', !isIndividu);
            panelGroup.classList.toggle('hidden', isIndividu);
        };

        tabIndividu.addEventListener('click', () => setMode('individu'));
        tabGroup.addEventListener('click', () => setMode('group'));

        setMode('individu');
    }

    /* ------------------------------------------------------------------------
       4. RENDER TICKET CARDS
       ------------------------------------------------------------------------ */
    function renderTicketCards() {
        const grid = qs('#ticketCardsGrid');
        if (!grid) return;

        grid.innerHTML = DATA.tickets
            .map((ticket) => {
                const isSelected = ticket.id === state.selectedTicketId;
                const activePrice = state.isWeekend ? ticket.weekendPrice : ticket.weekdayPrice;

                return `
        <button
          type="button"
          data-select-ticket="${ticket.id}"
          class="royal-glass rounded-3xl p-5 sm:p-6 text-left flex flex-col justify-between transition-all duration-300 cursor-pointer relative overflow-hidden"
          style="
            border-color: ${isSelected ? 'var(--accent-gold)' : 'var(--border-card)'};
            box-shadow: ${isSelected ? 'var(--shadow-gold-glow)' : 'var(--shadow-theme-card)'};
            transform: ${isSelected ? 'translateY(-4px)' : 'none'};
          "
          aria-pressed="${isSelected}"
        >
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span
                class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider"
                style="
                  background: ${ticket.featured ? 'var(--gradient-gold-foil)' : 'var(--gradient-gold-soft)'};
                  color: ${ticket.featured ? '#1a150b' : 'var(--accent-gold)'};
                "
              >
                ${ticket.badge}
              </span>
              <span
                class="w-5 h-5 rounded-full border flex items-center justify-center text-[11px]"
                style="
                  border-color: ${isSelected ? 'var(--accent-gold)' : 'var(--border-card)'};
                  background: ${isSelected ? 'var(--accent-gold)' : 'transparent'};
                  color: #1a150b;
                "
              >
                ${isSelected ? '✓' : ''}
              </span>
            </div>

            <h3 class="font-display font-bold text-lg leading-snug" style="color: var(--text-primary);">
              ${ticket.name}
            </h3>
            <p class="text-xs mt-1" style="color: var(--text-muted);">${ticket.subtitle}</p>

            <div class="mt-4 pb-4 border-b" style="border-color: var(--border-subtle);">
              <p class="font-editorial font-bold text-3xl tabular-nums text-gold-foil leading-none">
                ${formatRupiah(activePrice)}
              </p>
              <p class="text-[11px] mt-1 tabular-nums" style="color: var(--text-muted);">
                per orang · ${state.isWeekend ? 'Harga Weekend' : 'Harga Weekday'}
              </p>
            </div>

            <ul class="mt-4 space-y-2 text-xs leading-relaxed" style="color: var(--text-secondary);">
              ${ticket.perks
                        .map(
                            (perk) => `
                  <li class="flex items-start gap-2">
                    <span style="color: var(--accent-gold);">✦</span>
                    <span>${perk}</span>
                  </li>`
                        )
                        .join('')}
            </ul>
          </div>
        </button>
      `;
            })
            .join('');

        qsa('[data-select-ticket]', grid).forEach((btn) => {
            btn.addEventListener('click', () => {
                state.selectedTicketId = btn.getAttribute('data-select-ticket');
                renderTicketCards();
                updateSummary();
            });
        });
    }

    /* ------------------------------------------------------------------------
       5. RENDER ADD-ONS
       ------------------------------------------------------------------------ */
    function renderAddons() {
        const grid = qs('#addonsGrid');
        if (!grid) return;

        grid.innerHTML = DATA.addons
            .map((addon) => {
                const isChecked = state.selectedAddons.has(addon.id);
                return `
        <button
          type="button"
          data-toggle-addon="${addon.id}"
          class="flex items-center justify-between gap-3 p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer"
          style="
            background: ${isChecked ? 'var(--gradient-gold-soft)' : 'var(--bg-primary)'};
            border-color: ${isChecked ? 'var(--accent-gold)' : 'var(--border-subtle)'};
          "
          aria-pressed="${isChecked}"
        >
          <div class="flex items-center gap-3 min-w-0">
            <span class="text-xl shrink-0">${addon.icon}</span>
            <div class="min-w-0">
              <p class="text-xs sm:text-sm font-medium truncate" style="color: var(--text-primary);">
                ${addon.name}
              </p>
              <p class="text-[11px] tabular-nums" style="color: var(--accent-gold);">
                +${formatRupiah(addon.price)} / paket
              </p>
            </div>
          </div>
          <span
            class="w-5 h-5 rounded-md border shrink-0 flex items-center justify-center text-[11px]"
            style="
              border-color: ${isChecked ? 'var(--accent-gold)' : 'var(--border-card)'};
              background: ${isChecked ? 'var(--accent-gold)' : 'transparent'};
              color: #1a150b;
            "
          >
            ${isChecked ? '✓' : ''}
          </span>
        </button>
      `;
            })
            .join('');

        qsa('[data-toggle-addon]', grid).forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-toggle-addon');
                if (state.selectedAddons.has(id)) {
                    state.selectedAddons.delete(id);
                } else {
                    state.selectedAddons.add(id);
                }
                renderAddons();
                updateSummary();
            });
        });
    }

    /* ------------------------------------------------------------------------
       6. RENDER GROUP / CORPORATE PACKAGES
       ------------------------------------------------------------------------ */
    function renderGroupPackages() {
        const container = qs('#panelGroup');
        if (!container || !Array.isArray(DATA.groupPackages)) return;

        container.innerHTML = DATA.groupPackages
            .map(
                (pkg) => `
        <article class="royal-glass card-lift rounded-3xl p-7 flex flex-col justify-between">
          <div>
            <span
              class="inline-block px-3 py-1 rounded-full text-[11px] font-semibold border mb-4"
              style="border-color: var(--border-gold); color: var(--accent-gold); background: var(--gradient-gold-soft);"
            >
              Min. ${pkg.minPax} Pax
            </span>
            <h3 class="font-display font-bold text-2xl" style="color: var(--text-primary);">
              ${pkg.name}
            </h3>
            <p class="font-editorial font-bold text-3xl tabular-nums text-gold-foil mt-3">
              ${formatRupiah(pkg.pricePerPax)}
              <span class="text-sm font-body font-normal" style="color: var(--text-muted);">/ orang</span>
            </p>
            <p class="text-sm leading-relaxed mt-4" style="color: var(--text-secondary);">
              ${pkg.desc}
            </p>
          </div>

          <button
            type="button"
            data-book-group="${pkg.id}"
            class="btn-royal-primary w-full mt-7"
          >
            <span>Minta Penawaran via WA</span>
            <span aria-hidden="true">→</span>
          </button>
        </article>
      `
            )
            .join('');

        qsa('[data-book-group]', container).forEach((btn) => {
            btn.addEventListener('click', () => {
                const pkg = DATA.groupPackages.find((p) => p.id === btn.getAttribute('data-book-group'));
                if (!pkg) return;

                const msg = [
                    `Halo Concierge *${DATA.brand.name}* 🏰`,
                    ``,
                    `Saya tertarik meminta penawaran resmi untuk:`,
                    `• Paket: *${pkg.name}*`,
                    `• Harga mulai: ${formatRupiah(pkg.pricePerPax)}/pax (min. ${pkg.minPax} pax)`,
                    ``,
                    `Mohon info ketersediaan jadwal & rincian fasilitasnya. Terima kasih!`
                ].join('\n');

                openWhatsApp(msg);
            });
        });
    }

    /* ------------------------------------------------------------------------
       7. LIVE CALCULATION & ROYAL INVOICE SUMMARY
       ------------------------------------------------------------------------ */
    function updateSummary() {
        const ticket = DATA.tickets.find((t) => t.id === state.selectedTicketId) || DATA.tickets[0];
        if (!ticket) return;

        const totalPax = Math.max(1, state.qtyAdult + state.qtyChild);
        const unitPrice = state.isWeekend ? ticket.weekendPrice : ticket.weekdayPrice;
        const ticketSubtotal = unitPrice * totalPax;

        let addonSubtotal = 0;
        state.selectedAddons.forEach((id) => {
            const found = DATA.addons.find((a) => a.id === id);
            if (found) addonSubtotal += found.price;
        });

        const grandTotal = ticketSubtotal + addonSubtotal;

        const dayBadge = qs('#dayTypeBadge');
        const lblTicket = qs('#summaryTicketLabel');
        const subTicket = qs('#summaryTicketSubtotal');
        const rowAddon = qs('#summaryAddonRow');
        const subAddon = qs('#summaryAddonSubtotal');
        const totalEl = qs('#summaryGrandTotal');

        if (dayBadge) {
            dayBadge.textContent = state.isWeekend ? 'Weekend' : 'Weekday';
            dayBadge.style.background = state.isWeekend ? 'var(--gradient-gold-soft)' : 'transparent';
        }
        if (lblTicket) lblTicket.textContent = `${ticket.name} (${totalPax} org)`;
        if (subTicket) subTicket.textContent = formatRupiah(ticketSubtotal);

        if (rowAddon && subAddon) {
            if (addonSubtotal > 0) {
                rowAddon.classList.remove('hidden');
                subAddon.textContent = formatRupiah(addonSubtotal);
            } else {
                rowAddon.classList.add('hidden');
                subAddon.textContent = formatRupiah(0);
            }
        }

        if (totalEl) totalEl.textContent = formatRupiah(grandTotal);
    }

    /* ------------------------------------------------------------------------
       8. BIND FORM INPUTS & WHATSAPP CHECKOUT
       ------------------------------------------------------------------------ */
    function initFormControls() {
        const dateInput = qs('#visitDate');
        const adultInput = qs('#qtyAdult');
        const childInput = qs('#qtyChild');
        const nameInput = qs('#guestName');
        const checkoutBtn = qs('#btnCheckoutWA');

        const today = getTodayISO();
        if (dateInput) {
            dateInput.min = today;
            dateInput.value = today;
            state.visitDate = today;
            state.isWeekend = checkIsWeekend(today);

            dateInput.addEventListener('change', () => {
                state.visitDate = dateInput.value || today;
                state.isWeekend = checkIsWeekend(state.visitDate);
                renderTicketCards();
                updateSummary();
            });
        }

        if (adultInput) {
            adultInput.addEventListener('input', () => {
                const val = parseInt(adultInput.value, 10);
                state.qtyAdult = Number.isFinite(val) && val >= 1 ? Math.min(val, 50) : 1;
                updateSummary();
            });
        }

        if (childInput) {
            childInput.addEventListener('input', () => {
                const val = parseInt(childInput.value, 10);
                state.qtyChild = Number.isFinite(val) && val >= 0 ? Math.min(val, 50) : 0;
                updateSummary();
            });
        }

        if (nameInput) {
            nameInput.addEventListener('input', () => {
                state.guestName = nameInput.value.trim();
            });
        }

        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                const ticket = DATA.tickets.find((t) => t.id === state.selectedTicketId) || DATA.tickets[0];
                const totalPax = Math.max(1, state.qtyAdult + state.qtyChild);
                const unitPrice = state.isWeekend ? ticket.weekendPrice : ticket.weekdayPrice;
                const ticketSubtotal = unitPrice * totalPax;

                const chosenAddons = DATA.addons.filter((a) => state.selectedAddons.has(a.id));
                const addonSubtotal = chosenAddons.reduce((sum, a) => sum + a.price, 0);
                const grandTotal = ticketSubtotal + addonSubtotal;

                const guestLabel = state.guestName || 'Tamu Zafira Wonderland';
                const lines = [
                    `Halo Concierge *${DATA.brand.name}* 🏰`,
                    ``,
                    `Saya ingin memesan tiket kunjungan:`,
                    `• Nama: *${guestLabel}*`,
                    `• Tanggal: ${formatDateID(state.visitDate)} (${state.isWeekend ? 'Weekend' : 'Weekday'})`,
                    `• Paket: *${ticket.name}*`,
                    `• Jumlah: ${state.qtyAdult} Dewasa, ${state.qtyChild} Anak (Total ${totalPax} org)`,
                    `• Subtotal Tiket: ${formatRupiah(ticketSubtotal)}`
                ];

                if (chosenAddons.length > 0) {
                    lines.push(`• Add-on:`);
                    chosenAddons.forEach((a) => {
                        lines.push(`   - ${a.name} (${formatRupiah(a.price)})`);
                    });
                }

                lines.push(``);
                lines.push(`*Estimasi Total: ${formatRupiah(grandTotal)}*`);
                lines.push(``);
                lines.push(`Mohon dibantu konfirmasi ketersediaan & instruksi pembayarannya. Terima kasih! ✨`);

                openWhatsApp(lines.join('\n'));
            });
        }
    }

    /* ------------------------------------------------------------------------
       9. BOOTSTRAP
       ------------------------------------------------------------------------ */
    initTabs();
    initFormControls();
    renderTicketCards();
    renderAddons();
    renderGroupPackages();
    updateSummary();
})();