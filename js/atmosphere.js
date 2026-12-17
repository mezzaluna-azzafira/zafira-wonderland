/* ==========================================================================
   ZAFIRA WONDERLAND — ATMOSPHERE & PRELOADER ENGINE (js/atmosphere.js)
   Handles 3-state theming, preloader gate animation, & subtle parallax
   ========================================================================== */

(function () {
    const THEME_STORAGE_KEY = 'zafira_wonderland_theme';
    const VALID_THEMES = ['morning', 'dusk', 'twilight'];

    const html = document.documentElement;
    const themeButtons = document.querySelectorAll('[data-set-theme]');
    const preloader = document.getElementById('royalPreloader');
    const preloaderCrest = document.getElementById('preloaderCrest');
    const heroCastleImg = document.getElementById('heroCastleImage');

    /* ------------------------------------------------------------------------
       1. THEME APPLICATION
       ------------------------------------------------------------------------ */
    function applyTheme(theme, save = true) {
        const safeTheme = VALID_THEMES.includes(theme) ? theme : 'morning';
        html.setAttribute('data-theme', safeTheme);

        // Sync active style across desktop & mobile switcher buttons
        themeButtons.forEach((btn) => {
            const isActive = btn.getAttribute('data-set-theme') === safeTheme;
            btn.setAttribute('aria-pressed', String(isActive));

            if (isActive) {
                btn.style.background = 'var(--gradient-gold-foil)';
                btn.style.color = '#1a150b';
                btn.style.borderColor = 'rgba(247, 228, 181, 0.7)';
                btn.style.boxShadow = '0 4px 16px rgba(184, 142, 63, 0.28)';
            } else {
                btn.style.background = 'transparent';
                btn.style.color = 'var(--text-secondary)';
                btn.style.borderColor = 'transparent';
                btn.style.boxShadow = 'none';
            }
        });

        // Subtle atmospheric grading on hero castle visual
        if (heroCastleImg) {
            if (safeTheme === 'morning') {
                heroCastleImg.style.filter = 'brightness(1.03) saturate(1.06) contrast(1.02)';
            } else if (safeTheme === 'dusk') {
                heroCastleImg.style.filter = 'brightness(0.92) sepia(0.22) saturate(1.22) contrast(1.06)';
            } else {
                heroCastleImg.style.filter = 'brightness(0.76) saturate(0.95) contrast(1.14) hue-rotate(-8deg)';
            }
        }

        // Update ambient particle canvas
        if (window.ZafiraParticles && typeof window.ZafiraParticles.setMode === 'function') {
            window.ZafiraParticles.setMode(safeTheme);
        }

        if (save) {
            try {
                localStorage.setItem(THEME_STORAGE_KEY, safeTheme);
            } catch (err) {
                // Ignore storage errors in private mode
            }
        }
    }

    function getInitialTheme() {
        try {
            const saved = localStorage.getItem(THEME_STORAGE_KEY);
            if (VALID_THEMES.includes(saved)) return saved;
        } catch (err) {
            // Ignore storage errors
        }
        return 'morning';
    }

    /* ------------------------------------------------------------------------
           2. ROYAL GATE PRELOADER
           ------------------------------------------------------------------------ */
    function runPreloader() {
        if (!preloader) return;

        let hasOpened = false;

        const openGates = () => {
            if (hasOpened) return;
            hasOpened = true;

            if (preloaderCrest) {
                preloaderCrest.style.opacity = '0';
                preloaderCrest.style.transform = 'scale(0.92)';
            }

            setTimeout(() => {
                preloader.classList.add('is-opening');
                preloader.style.transition = 'opacity 0.6s ease';
                preloader.style.opacity = '0';
                preloader.style.pointerEvents = 'none';
            }, 220);

            setTimeout(() => {
                preloader.classList.add('is-done');
                preloader.style.display = 'none';
            }, 900);
        };

        if (document.readyState === 'complete') {
            setTimeout(openGates, 380);
        } else {
            window.addEventListener('load', () => setTimeout(openGates, 380), { once: true });
            // Fallback safety timer in case an external image is slow
            setTimeout(openGates, 2200);
        }
    }

    /* ------------------------------------------------------------------------
       3. SUBTLE HERO PARALLAX ON SCROLL
       ------------------------------------------------------------------------ */
    function initHeroParallax() {
        if (!heroCastleImg) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(() => {
                const y = window.scrollY;
                if (y < 900) {
                    heroCastleImg.style.transform = `translate3d(0, ${y * 0.08}px, 0) scale(${1 + y * 0.00012})`;
                }
                ticking = false;
            });
        }, { passive: true });
    }

    /* ------------------------------------------------------------------------
       4. INIT
       ------------------------------------------------------------------------ */
    applyTheme(getInitialTheme(), false);

    themeButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetTheme = btn.getAttribute('data-set-theme');
            applyTheme(targetTheme, true);
        });
    });

    runPreloader();
    initHeroParallax();

    window.ZafiraAtmosphere = { setTheme: applyTheme };
})();