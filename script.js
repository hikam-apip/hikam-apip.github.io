(function () {
    var r = document.documentElement, bs = document.querySelectorAll('.fs button');
    function set(f) { r.setAttribute('data-font', f); bs.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === f ? 'true' : 'false'); }); try { localStorage.setItem('font', f); } catch (e) { } }
    bs.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.f); }); });
    var s = 'a'; try { s = localStorage.getItem('font') || 'a'; } catch (e) { }
    set(s);
})();

(function () {
    var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hd = document.querySelector('header'), pg = document.querySelector('.prog'), t = false;
    var nt = document.querySelector('.nav-toggle'), nb = document.querySelector('.nav-backdrop');
    function setMenu(open) { if (!hd || !nt) return; hd.classList.toggle('menu-open', open); document.body.classList.toggle('menu-open', open); nt.setAttribute('aria-expanded', open ? 'true' : 'false'); nt.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi'); }
    if (nt) { nt.addEventListener('click', function () { setMenu(!hd.classList.contains('menu-open')); }); }
    if (nb) { nb.addEventListener('click', function () { setMenu(false); }); }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hd.classList.contains('menu-open')) { setMenu(false); if (nt) nt.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 900 && hd.classList.contains('menu-open')) setMenu(false); });
    document.querySelectorAll('.links a, .nav-cta, .logo').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    function up() { t = false; var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight; hd.classList.toggle('sc', y > 8); pg.style.transform = 'scaleX(' + (h > 0 ? Math.min(y / h, 1) : 0) + ')'; }
    window.addEventListener('scroll', function () { if (!t) { t = true; requestAnimationFrame(up); } }, { passive: true }); up();
    if (!rm && 'IntersectionObserver' in window) {
        var els = document.querySelectorAll('.hero>div,.strip,.sechead,.card,.about>div,.tl,.cta');
        var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var el = e.target; io.unobserve(el); el.classList.add('in'); setTimeout(function () { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }, 1000); }); }, { threshold: .12 });
        els.forEach(function (el) { var i = Array.prototype.indexOf.call(el.parentNode.children, el); el.style.transitionDelay = (i % 3) * 90 + 'ms'; el.classList.add('rv'); io.observe(el); });
    }
    var m = document.querySelector('.mock');
    if (m && !rm && window.matchMedia('(hover: hover)').matches) {
        m.addEventListener('mousemove', function (e) { var r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; m.style.transform = 'perspective(800px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg)'; });
        m.addEventListener('mouseleave', function () { m.style.transform = ''; });
    }
    var raf = 0;
    function go(y) {
        if (rm) { window.scrollTo(0, y); return; } var s = window.scrollY, d = y - s, t0 = null, dur = Math.min(1100, Math.max(600, Math.abs(d) * .6));
        function ease(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
        function step(ts) { if (t0 === null) t0 = ts; var p = Math.min((ts - t0) / dur, 1); window.scrollTo(0, s + d * ease(p)); if (p < 1) raf = requestAnimationFrame(step); }
        cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
    }
    ['wheel', 'touchstart', 'keydown'].forEach(function (n) { window.addEventListener(n, function () { cancelAnimationFrame(raf); }, { passive: true }); });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var id = a.getAttribute('href').slice(1); if (!id) return; var tg = document.getElementById(id); if (!tg) return; e.preventDefault();
            var max = document.documentElement.scrollHeight - window.innerHeight;
            var y = id === 'top' ? 0 : tg.getBoundingClientRect().top + window.scrollY - hd.offsetHeight + 1;
            go(Math.max(0, Math.min(y, max))); try { history.replaceState(null, '', '#' + id); } catch (x) { }
        });
    });
    var secs = ['tentang', 'proyek', 'pengalaman', 'kontak'].map(function (i) { return document.getElementById(i); }), cur = null;
    var nv = document.querySelector('.links'), navLinks = Array.prototype.slice.call(document.querySelectorAll('.links a')), ind = null, hoverLink = null;
    if (nv) { ind = document.createElement('span'); ind.className = 'nav-ind'; ind.setAttribute('aria-hidden', 'true'); nv.appendChild(ind); }
    function moveInd(el) { if (!ind) return; if (window.innerWidth <= 900 || !el) { ind.classList.remove('show'); return; } ind.style.width = el.offsetWidth + 'px'; ind.style.transform = 'translateX(' + el.offsetLeft + 'px)'; ind.classList.add('show'); }
    function syncInd() { var target = hoverLink || document.querySelector('.links a.on'); moveInd(target); }
    navLinks.forEach(function (l) {
        l.addEventListener('mouseenter', function () { hoverLink = l; moveInd(l); });
        l.addEventListener('focus', function () { hoverLink = l; moveInd(l); });
    });
    if (nv) { nv.addEventListener('mouseleave', function () { hoverLink = null; syncInd(); }); nv.addEventListener('focusout', function () { setTimeout(function () { if (!nv.contains(document.activeElement)) { hoverLink = null; syncInd(); } }, 0); }); }
    window.addEventListener('resize', syncInd);
    document.querySelectorAll('.fs button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(syncInd, 60); }); });
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(syncInd); }
    function spy() {
        var line = hd.offsetHeight + 120, a = null; secs.forEach(function (s) { if (s && s.getBoundingClientRect().top <= line) a = s.id; });
        if (a === cur) return; cur = a; navLinks.forEach(function (l) { l.classList.toggle('on', l.getAttribute('href') === '#' + a); }); syncInd();
    }
    window.addEventListener('scroll', spy, { passive: true }); spy();
})();

/* ===== Animasi penuh ===== */
(function () {
    var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches, fine = window.matchMedia('(hover: hover)').matches, io2 = 'IntersectionObserver' in window;
    var bd = document.body, pre = document.querySelector('.pre');
    function ready() { if (bd.classList.contains('ready')) return; bd.classList.add('ready'); setTimeout(function () { bd.classList.add('nav-in'); }, 850); if (pre) { pre.classList.add('out'); setTimeout(function () { pre.remove(); }, 1000); } }
    if (rm) { ready(); } else {
        var t0 = Date.now(); var fin = function () { setTimeout(ready, Math.max(0, 1100 - (Date.now() - t0))); };
        if (document.readyState === 'complete') fin(); else window.addEventListener('load', fin); setTimeout(ready, 3200);
    }
    var h = document.querySelector('.hero h1');
    if (h && !rm) {
        var ws0 = h.textContent.trim().split(/\s+/); h.setAttribute('aria-label', ws0.join(' '));
        h.innerHTML = ws0.map(function (w, i) { return '<span class="w" aria-hidden="true"><span class="wi" style="--i:' + i + '">' + w + '</span></span>'; }).join(' ');
    }
    var tw = document.getElementById('tw');
    if (tw && !rm) {
        var ws = ['designer', 'IT enthusiast', 'vibe coder', 'fotografer', 'pembelajar AI'], wi = 0, ci = 0, del = false;
        var tick = function () {
            var w = ws[wi]; ci += del ? -1 : 1; tw.textContent = w.slice(0, ci); var d = del ? 45 : 85;
            if (!del && ci === w.length) { del = true; d = 1400; } else if (del && ci === 0) { del = false; wi = (wi + 1) % ws.length; d = 350; } setTimeout(tick, d);
        };
        tw.textContent = ''; setTimeout(tick, 1600);
    }
    var st = document.querySelector('.strip .wrap');
    if (st && !rm) {
        var stOuter = st.parentNode;
        var origPills = Array.prototype.slice.call(st.children).map(function (c) { return c.cloneNode(true); });
        var mqTrack = null, mqLastReps = 0, mqTimer = 0;
        function buildMq(force) {
            if (!origPills.length || !stOuter) return;
            st.classList.add('mq');
            var need = stOuter.clientWidth + 120;
            if (!mqTrack || force) {
                st.innerHTML = '';
                mqTrack = document.createElement('div');
                mqTrack.className = 'mq-track';
                origPills.forEach(function (p) { mqTrack.appendChild(p.cloneNode(true)); });
                st.appendChild(mqTrack);
                mqLastReps = 1;
            }
            var reps = mqLastReps;
            var baseW = mqTrack.getBoundingClientRect().width / reps;
            if (baseW > 0) {
                var targetReps = Math.max(1, Math.ceil(need / baseW));
                while (reps < targetReps) {
                    origPills.forEach(function (p) { mqTrack.appendChild(p.cloneNode(true)); });
                    reps++;
                }
            }
            var clone = st.querySelector('.mq-track[aria-hidden="true"]');
            if (!clone || reps !== mqLastReps || force) {
                if (clone) clone.remove();
                var k = mqTrack.cloneNode(true);
                k.setAttribute('aria-hidden', 'true');
                st.appendChild(k);
                mqLastReps = reps;
            }
            var halfW = mqTrack.getBoundingClientRect().width;
            if (halfW > 0) st.style.setProperty('--mq-dur', Math.max(14, halfW / 50).toFixed(2) + 's');
        }
        buildMq(true);
        if (document.fonts && document.fonts.ready) { document.fonts.ready.then(function () { buildMq(false); }); }
        window.addEventListener('resize', function () { clearTimeout(mqTimer); mqTimer = setTimeout(function () { buildMq(false); }, 150); });
        document.querySelectorAll('.fs button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(function () { buildMq(true); }, 80); }); });
    }
    var mf = document.querySelector('.mfill'), ml = document.getElementById('mlabel');
    if (mf) {
        var s = new Date(2026, 6, 1), e = new Date(2027, 6, 1), p = Math.max(0, Math.min(1, (new Date() - s) / (e - s)));
        mf.style.width = (p * 100).toFixed(1) + '%'; if (ml) ml.textContent = 'Sekitar ' + Math.round(p * 12) + ' dari 12 bulan sudah berjalan';
        var mw = mf.parentNode;
        if (!rm && io2) { var mo = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { mw.classList.add('in'); mo.disconnect(); } }); }, { threshold: .5 }); mo.observe(mw); } else { mw.classList.add('in'); }
    }
    var shs = document.querySelectorAll('.sechead');
    if (rm || !io2) { shs.forEach(function (x) { x.classList.add('seen'); }); }
    else { var so = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('seen'); so.unobserve(x.target); } }); }, { threshold: .4 }); shs.forEach(function (x) { so.observe(x); }); }
    if (fine && !rm) {
        document.querySelectorAll('.card').forEach(function (c) { c.addEventListener('pointermove', function (ev) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); c.style.setProperty('--my', (ev.clientY - r.top) + 'px'); }); });
        document.querySelectorAll('.hero .btn,.cta .btn,header .btn').forEach(function (btn) {
            btn.addEventListener('pointermove', function (ev) { var r = btn.getBoundingClientRect(); btn.style.translate = ((ev.clientX - r.left - r.width / 2) * .25) + 'px ' + ((ev.clientY - r.top - r.height / 2) * .35) + 'px'; });
            btn.addEventListener('pointerleave', function () { btn.style.translate = ''; });
        });
    }
    var hb = document.querySelector('.herobg');
    if (hb && !rm) {
        if (fine) {
            var g = document.createElement('div'); g.className = 'glow'; hb.appendChild(g);
            hb.addEventListener('pointermove', function (ev) {
                var r = hb.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
                g.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; hb.style.setProperty('--px', (x / r.width - .5).toFixed(3)); hb.style.setProperty('--py', (y / r.height - .5).toFixed(3));
            });
        }
        window.addEventListener('scroll', function () { if (window.scrollY < 1200) hb.style.setProperty('--sy', window.scrollY); }, { passive: true });
    }
})();

/* ===== Sembunyikan tombol font saat footer terlihat ===== */
(function () {
    var f = document.querySelector('footer'), fs = document.querySelector('.fs');
    if (!f || !fs || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (es) { es.forEach(function (e) { fs.classList.toggle('hide', e.isIntersecting); }); }, { threshold: .05 }).observe(f);
})();

/* ===== Fitur: filter + detail proyek ===== */
(function () {
    var cards = Array.prototype.slice.call(document.querySelectorAll('#proyek .card'));
    document.querySelectorAll('.chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
            document.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === chip); });
            var f = chip.dataset.c;
            cards.forEach(function (card) {
                if (f === 'all' || card.dataset.cat === f) { card.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { card.classList.remove('out'); }); }); }
                else { card.classList.add('out'); setTimeout(function () { if (card.classList.contains('out')) card.hidden = true; }, 260); }
            });
        });
    });
    var pd = document.getElementById('pd');
    if (!pd) return;
    function open(card) {
        pd.querySelector('#pdt').textContent = card.querySelector('h3').textContent;
        pd.querySelector('#pdd').textContent = card.dataset.detail || card.querySelector('p').textContent;
        var box = pd.querySelector('#pdp'); box.innerHTML = '';
        card.querySelectorAll('.pill').forEach(function (p) { var s = document.createElement('span'); s.className = 'pill'; s.textContent = p.textContent; box.appendChild(s); });
        pd.querySelector('.pdshot').className = 'pdshot ' + card.querySelector('.shot').className.replace('shot', '').trim();
        pd.showModal();
    }
    cards.forEach(function (card) {
        card.addEventListener('click', function () { open(card); });
        card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card); } });
    });
    pd.addEventListener('click', function (e) { if (e.target === pd || e.target.classList.contains('x')) pd.close(); });
})();

/* ===== Folder karya: tumpukan scroll dua arah + ketuk/hover ===== */
(function () {
    var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var runway = document.querySelector('.fstack-runway');
    var slots = Array.prototype.slice.call(document.querySelectorAll('.fslot'));
    var folders = Array.prototype.slice.call(document.querySelectorAll('.folder'));
    var hd = document.querySelector('header');
    var countEl = document.getElementById('fcount');
    var nameEl = document.getElementById('fname');
    var dotsEl = document.getElementById('fdots');
    var hintEl = document.getElementById('fhint');
    if (!slots.length) return;
    var n = slots.length, lastActive = -1, dots = [], ticking = false;

    function closeAll(except) {
        folders.forEach(function (f) {
            if (f !== except) { f.classList.remove('open'); f.setAttribute('aria-pressed', 'false'); }
        });
    }
    function toggle(f) {
        var open = !f.classList.contains('open');
        closeAll(open ? f : null);
        f.classList.toggle('open', open);
        f.setAttribute('aria-pressed', open ? 'true' : 'false');
    }
    function scrollToIdx(idx) {
        if (!runway) return;
        var stickyTop = hd ? hd.offsetHeight : 64;
        var rect = runway.getBoundingClientRect();
        var runwayTop = rect.top + window.scrollY;
        var scrollable = Math.max(1, rect.height - (window.innerHeight - stickyTop));
        var ratio = n > 1 ? idx / (n - 1) : 0;
        var targetY = runwayTop - stickyTop + ratio * scrollable;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
    if (dotsEl && !rm) {
        slots.forEach(function (sl, i) {
            var title = sl.querySelector('.fr b');
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'fstack-dot' + (i === 0 ? ' on' : '');
            b.setAttribute('aria-label', 'Lihat folder ' + (title ? title.textContent : (i + 1)));
            b.addEventListener('click', function () { scrollToIdx(i); });
            dotsEl.appendChild(b);
            dots.push(b);
        });
    }
    slots.forEach(function (sl, i) {
        var f = sl.querySelector('.folder');
        if (!f) return;
        f.addEventListener('click', function () {
            if (!rm && !sl.classList.contains('active')) { scrollToIdx(i); return; }
            toggle(f);
        });
        f.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (!rm && !sl.classList.contains('active')) { scrollToIdx(i); return; }
                toggle(f);
            }
        });
    });
    document.addEventListener('click', function (e) {
        if (!e.target.closest || !e.target.closest('.folder')) closeAll(null);
    });

    if (rm || !runway) return;

    function updateStack() {
        ticking = false;
        var stickyTop = hd ? hd.offsetHeight : 64;
        var rect = runway.getBoundingClientRect();
        var viewH = window.innerHeight - stickyTop;
        var scrollable = Math.max(1, rect.height - viewH);
        var raw = Math.max(0, Math.min(1, (stickyTop - rect.top) / scrollable));
        var p = raw * (n - 1);
        var active = Math.round(p);
        var mobile = window.innerWidth <= 600;
        var deckEl = document.getElementById('fdeck');
        var cardH = deckEl ? deckEl.offsetHeight : (mobile ? 206 : 280);
        var stepY = mobile ? 20 : 32;
        var dropDist = cardH + (mobile ? 48 : 64);

        slots.forEach(function (sl, i) {
            var d = i - p;
            var y = 0, sc = 1, op = 1;
            if (d <= 0) {
                var depth = Math.min(-d, 2.6);
                y = depth * stepY;
                sc = 1 - Math.min(-d, 2.4) * 0.055;
                op = -d > 2.1 ? Math.max(0, 1 - (-d - 2.1) * 2) : 1;
            } else {
                var t = Math.min(d, 1.35);
                var ease = t < 1 ? (1 - Math.pow(1 - t, 2)) : t;
                y = -ease * dropDist;
                sc = 1;
                op = d > 0.9 ? Math.max(0, 1 - (d - 0.9) * 3.5) : 1;
            }
            sl.style.zIndex = String(20 + i);
            sl.style.opacity = op.toFixed(3);
            sl.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
            sl.style.visibility = op <= 0.01 ? 'hidden' : 'visible';
            sl.style.pointerEvents = (i === active || (d < 0 && -d <= 2.1)) ? 'auto' : 'none';
            var isAct = i === active;
            sl.classList.toggle('active', isAct);
            if (!isAct) {
                var f = sl.querySelector('.folder');
                if (f && f.classList.contains('open')) { f.classList.remove('open'); f.setAttribute('aria-pressed', 'false'); }
            }
        });

        if (active !== lastActive) {
            lastActive = active;
            if (countEl) countEl.textContent = (active + 1 < 10 ? '0' : '') + (active + 1) + ' / ' + (n < 10 ? '0' : '') + n;
            var tEl = slots[active].querySelector('.fr b');
            if (nameEl && tEl) nameEl.textContent = tEl.textContent;
            dots.forEach(function (dt, di) { dt.classList.toggle('on', di === active); });
            if (hintEl) {
                var isEnd = active === n - 1;
                hintEl.textContent = isEnd ? '↑ Gulir ke atas buat balik' : '↓ Gulir buat lihat folder berikutnya';
                hintEl.classList.toggle('done', isEnd);
            }
        }
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(updateStack); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateStack();
})();

/* ===== Form kontak ===== */
(function () {
    var ENDPOINT = 'https://formspree.io/f/GANTI_DENGAN_ID_FORM';
    var f = document.getElementById('ctForm'); if (!f) return;
    var st = document.getElementById('ctStatus'), btn = document.getElementById('ctBtn');
    function msg(t, ok) { st.textContent = t; st.className = 'ct-status ' + (ok ? 'ok' : 'err'); }
    f.addEventListener('submit', function (e) {
        e.preventDefault();
        if (f.elements['_gotcha'].value) return;
        if (!f.checkValidity()) { f.reportValidity(); return; }
        var d = new FormData(f);
        if (ENDPOINT.indexOf('GANTI') > -1) {
            location.href = 'mailto:apiphikam@gmail.com?subject=' + encodeURIComponent('Pesan dari ' + d.get('name')) +
                '&body=' + encodeURIComponent(d.get('message') + '\n\n' + d.get('name') + ' | ' + d.get('email') + ' | ' + d.get('phone'));
            msg('Membuka aplikasi email kamu...', true); return;
        }
        btn.disabled = true; btn.textContent = 'Mengirim...';
        fetch(ENDPOINT, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
            .then(function (r) {
                if (r.ok) { f.reset(); msg('Terkirim! Makasih ya, nanti aku balas secepatnya.', true); }
                else msg('Gagal kirim. Coba lagi atau lewat WhatsApp ya.', false);
            })
            .catch(function () { msg('Koneksi bermasalah. Coba lagi atau lewat WhatsApp ya.', false); })
            .then(function () { btn.disabled = false; btn.textContent = 'Kirim'; });
    });
})();

/* ===== Geser panel Pesan <-> Kontak ===== */
(function () {
    var sw = document.getElementById('sw'); if (!sw) return;
    var m = document.getElementById('swMsg'), c = document.getElementById('swCon');
    function set(mode, focus) {
        var con = mode === 'contact';
        sw.classList.toggle('is-contact', con);
        m.classList.toggle('off', con); c.classList.toggle('off', !con);
        m.inert = con; c.inert = !con;
        sw.querySelectorAll('.sw-tabs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sw === mode)); });
        if (focus) setTimeout(function () { (con ? c : m).querySelector('h2').focus({ preventScroll: true }); }, 360);
    }
    sw.addEventListener('click', function (e) {
        var b = e.target.closest('[data-sw]'); if (b) set(b.dataset.sw, true);
    });
    set('message', false);
})();
