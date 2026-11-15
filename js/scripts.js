/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
// Language toggle (EN / VI), remembered across pages
(function () {
    var root = document.documentElement;
    var btns = document.querySelectorAll('.langs button');
    function set(l) {
        root.setAttribute('data-lang', l);
        root.setAttribute('lang', l);
        btns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.set === l ? 'true' : 'false'); });
        try { localStorage.setItem('lang', l); } catch (e) {}
    }
    var saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    if (saved !== 'vi' && saved !== 'en') {
        saved = (navigator.language || '').toLowerCase().indexOf('vi') === 0 ? 'vi' : 'en';
    }
    set(saved);
    btns.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.set); }); });
})();

// Round tabs on the home page
(function () {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.segs [role="tab"]'));
    if (!tabs.length) return;
    function show(tab, focus) {
        tabs.forEach(function (x) {
            var on = x === tab;
            x.setAttribute('aria-selected', on ? 'true' : 'false');
            x.tabIndex = on ? 0 : -1;
            document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
        });
        if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () { show(tab); });
        tab.addEventListener('keydown', function (e) {
            var j = null;
            if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
            if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
            if (j !== null) { e.preventDefault(); show(tabs[j], true); }
        });
    });
})();

// Click an image to enlarge it in place (Esc or a click closes it)
(function () {
    var links = Array.prototype.slice.call(document.querySelectorAll('a[href$=".jpg"], a[href$=".png"], a[href$=".webp"]')).filter(function (a) { return a.querySelector('img'); });
    if (!links.length) return;
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    var close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.innerHTML = '&times;';
    var big = document.createElement('img');
    box.appendChild(close);
    box.appendChild(big);
    document.body.appendChild(box);
    var last = null;
    function hide() {
        box.hidden = true;
        big.removeAttribute('src');
        document.body.style.overflow = '';
        if (last) last.focus();
    }
    links.forEach(function (a) {
        a.classList.add('zoomable');
        a.addEventListener('click', function (e) {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
            e.preventDefault();
            last = a;
            big.src = a.getAttribute('href');
            big.alt = a.querySelector('img').alt || '';
            box.hidden = false;
            document.body.style.overflow = 'hidden';
            close.focus();
        });
    });
    box.addEventListener('click', hide);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) hide(); });
})();

// Dashboard recordings: play while on screen, pause otherwise
(function () {
    var vids = document.querySelectorAll('video.demo');
    if (!vids.length || !('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
            if (en.isIntersecting) { var p = en.target.play(); if (p && p.catch) p.catch(function () {}); }
            else en.target.pause();
        });
    }, { threshold: 0.5 });
    Array.prototype.forEach.call(vids, function (v) { io.observe(v); });
})();
