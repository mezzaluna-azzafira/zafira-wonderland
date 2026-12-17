/* ==========================================================================
   ZAFIRA WONDERLAND — AMBIENT PARTICLE ENGINE (js/particles.js)
   Renders morning petals, dusk lanterns, & twilight stars/fireflies
   ========================================================================== */

(function () {
    const canvas = document.getElementById('atmosphereCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let currentMode = document.documentElement.getAttribute('data-theme') || 'morning';
    let particles = [];
    let shootingStars = [];
    let rafId = null;
    let lastTime = 0;

    /* ------------------------------------------------------------------------
       1. CANVAS RESIZE
       ------------------------------------------------------------------------ */
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    /* ------------------------------------------------------------------------
       2. RANDOM HELPERS
       ------------------------------------------------------------------------ */
    const rand = (min, max) => Math.random() * (max - min) + min;

    function createParticle(mode, scatterY = true) {
        if (mode === 'morning') {
            const isPetal = Math.random() > 0.35;
            return {
                kind: isPetal ? 'petal' : 'pollen',
                x: rand(-20, width + 20),
                y: scatterY ? rand(-20, height + 20) : rand(-60, -10),
                size: isPetal ? rand(4, 8.5) : rand(1.4, 3.2),
                vx: rand(0.18, 0.55),
                vy: isPetal ? rand(0.35, 0.85) : rand(0.12, 0.38),
                angle: rand(0, Math.PI * 2),
                spin: rand(-0.02, 0.02),
                swayAmp: rand(0.3, 1.1),
                swayPhase: rand(0, Math.PI * 2),
                alpha: isPetal ? rand(0.38, 0.72) : rand(0.28, 0.58),
                color: isPetal
                    ? (Math.random() > 0.5 ? '244, 198, 212' : '255, 224, 232')
                    : '212, 173, 89'
            };
        }

        if (mode === 'dusk') {
            const isLantern = Math.random() > 0.72;
            return {
                kind: isLantern ? 'lantern' : 'ember',
                x: rand(0, width),
                y: scatterY ? rand(0, height) : height + rand(15, 60),
                size: isLantern ? rand(5.5, 9.5) : rand(1.5, 3.4),
                vx: rand(-0.22, 0.22),
                vy: isLantern ? rand(-0.48, -0.22) : rand(-0.28, -0.10),
                phase: rand(0, Math.PI * 2),
                pulseSpeed: rand(0.015, 0.035),
                alpha: isLantern ? rand(0.55, 0.88) : rand(0.30, 0.70),
                color: isLantern ? '255, 206, 128' : '245, 162, 124'
            };
        }

        // twilight (stars + fireflies)
        const isFirefly = Math.random() > 0.76;
        return {
            kind: isFirefly ? 'firefly' : 'star',
            x: rand(0, width),
            y: rand(0, isFirefly ? height : height * 0.78),
            size: isFirefly ? rand(1.8, 3.6) : rand(0.8, 2.2),
            vx: isFirefly ? rand(-0.32, 0.32) : 0,
            vy: isFirefly ? rand(-0.24, 0.24) : 0,
            phase: rand(0, Math.PI * 2),
            pulseSpeed: isFirefly ? rand(0.025, 0.055) : rand(0.012, 0.032),
            alpha: isFirefly ? rand(0.45, 0.92) : rand(0.25, 0.90),
            color: isFirefly
                ? '250, 224, 160'
                : (Math.random() > 0.3 ? '247, 243, 232' : '156, 198, 255')
        };
    }

    function spawnShootingStar() {
        if (currentMode !== 'twilight' || shootingStars.length > 1) return;
        shootingStars.push({
            x: rand(width * 0.12, width * 0.75),
            y: rand(20, height * 0.28),
            vx: rand(7.5, 11.5),
            vy: rand(3.2, 5.2),
            length: rand(85, 145),
            life: 1
        });
    }

    function seedParticles(mode) {
        currentMode = mode;
        const isMobile = width < 768;
        const countMap = {
            morning: isMobile ? 22 : 42,
            dusk: isMobile ? 26 : 48,
            twilight: isMobile ? 48 : 96
        };
        const total = countMap[mode] || 40;
        particles = Array.from({ length: total }, () => createParticle(mode, true));
        shootingStars = [];
    }

    /* ------------------------------------------------------------------------
       3. DRAW ROUTINES
       ------------------------------------------------------------------------ */
    function drawMorning(p) {
        p.swayPhase += 0.018;
        p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp * 0.35;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y > height + 30 || p.x > width + 30) {
            Object.assign(p, createParticle('morning', false));
            p.x = rand(-40, width * 0.9);
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        if (p.kind === 'petal') {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
            ctx.fill();
        }
        ctx.restore();
    }

    function drawDusk(p) {
        p.phase += p.pulseSpeed;
        p.x += p.vx + Math.sin(p.phase) * 0.18;
        p.y += p.vy;

        if (p.y < -30) {
            Object.assign(p, createParticle('dusk', false));
        }

        const glowAlpha = p.alpha * (0.72 + 0.28 * Math.sin(p.phase));
        ctx.save();
        if (p.kind === 'lantern') {
            const grad = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, p.size * 2.6);
            grad.addColorStop(0, `rgba(255, 240, 200, ${glowAlpha})`);
            grad.addColorStop(0.45, `rgba(${p.color}, ${glowAlpha * 0.45})`);
            grad.addColorStop(1, 'rgba(255, 190, 110, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 2.6, 0, Math.PI * 2);
            ctx.fill();

            // Lantern body
            ctx.fillStyle = `rgba(255, 228, 168, ${Math.min(1, glowAlpha + 0.15)})`;
            ctx.beginPath();
            ctx.roundRect(p.x - p.size * 0.38, p.y - p.size * 0.5, p.size * 0.76, p.size, 3);
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, ${glowAlpha})`;
            ctx.fill();
        }
        ctx.restore();
    }

    function drawTwilight(p) {
        p.phase += p.pulseSpeed;
        const twinkle = p.alpha * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(p.phase)));

        if (p.kind === 'firefly') {
            p.x += p.vx + Math.sin(p.phase * 0.7) * 0.22;
            p.y += p.vy + Math.cos(p.phase * 0.6) * 0.18;

            if (p.x < -10) p.x = width + 10;
            if (p.x > width + 10) p.x = -10;
            if (p.y < -10) p.y = height + 10;
            if (p.y > height + 10) p.y = -10;

            const grad = ctx.createRadialGradient(p.x, p.y, 0.4, p.x, p.y, p.size * 3.8);
            grad.addColorStop(0, `rgba(255, 246, 210, ${twinkle})`);
            grad.addColorStop(0.5, `rgba(${p.color}, ${twinkle * 0.35})`);
            grad.addColorStop(1, 'rgba(250, 224, 160, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 3.8, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = `rgba(${p.color}, ${twinkle})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function drawShootingStars() {
        for (let i = shootingStars.length - 1; i >= 0; i--) {
            const s = shootingStars[i];
            s.x += s.vx;
            s.y += s.vy;
            s.life -= 0.018;

            if (s.life <= 0) {
                shootingStars.splice(i, 1);
                continue;
            }

            const tailX = s.x - s.vx * (s.length / 10);
            const tailY = s.y - s.vy * (s.length / 10);
            const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
            grad.addColorStop(0, `rgba(255, 246, 218, ${s.life})`);
            grad.addColorStop(1, 'rgba(255, 246, 218, 0)');

            ctx.save();
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.8;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();
            ctx.restore();
        }
    }

    /* ------------------------------------------------------------------------
       4. MAIN LOOP
       ------------------------------------------------------------------------ */
    function loop(timestamp) {
        if (!prefersReduced) {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                if (currentMode === 'morning') drawMorning(p);
                else if (currentMode === 'dusk') drawDusk(p);
                else drawTwilight(p);
            }

            if (currentMode === 'twilight') {
                if (timestamp - lastTime > 6500 && Math.random() < 0.04) {
                    spawnShootingStar();
                    lastTime = timestamp;
                }
                drawShootingStars();
            }
        } else {
            ctx.clearRect(0, 0, width, height);
        }

        rafId = window.requestAnimationFrame(loop);
    }

    /* ------------------------------------------------------------------------
       5. PUBLIC API
       ------------------------------------------------------------------------ */
    window.ZafiraParticles = {
        setMode(mode) {
            if (!['morning', 'dusk', 'twilight'].includes(mode)) return;
            seedParticles(mode);
        }
    };

    window.addEventListener('resize', () => {
        resize();
        seedParticles(currentMode);
    });

    resize();
    seedParticles(currentMode);
    rafId = window.requestAnimationFrame(loop);
})();