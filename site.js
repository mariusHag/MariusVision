(function () {
    const cleanRoutes = {
        'index.html': '/',
        'portfolio-details.html': '/portfolio/',
        'contact-details.html': '/contact/',
        'portrait-of-us.html': '/portrait-of-us/',
        'portfolio-item-2.html': '/first-semester-project/',
        'portfolio-item-3.html': '/second-semester-project/',
        'portfolio-item-4.html': '/where-is-alhambra/',
        'portfolio-item-5.html': '/kurama-dera-rhythm/',
        'teahouse-game.html': '/teahouse-game/',
        'testimonial-details.html': '/testimonials/'
    };

    const languages = [
        { code: 'en', label: 'EN', name: 'English' },
        { code: 'es', label: 'ES', name: 'Spanish' },
        { code: 'da', label: 'DA', name: 'Danish' },
        { code: 'ja', label: '日本語', name: 'Japanese' }
    ];

    function cleanLegacyUrl() {
        const fileName = window.location.pathname.split('/').pop();
        const cleanPath = cleanRoutes[fileName];

        if (cleanPath) {
            window.history.replaceState(null, '', `${cleanPath}${window.location.hash}`);
        }
    }

    function cleanAnchorHref(rawHref) {
        if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
            return rawHref;
        }

        try {
            const url = new URL(rawHref, window.location.origin);

            if (url.origin !== window.location.origin) {
                return rawHref;
            }

            const fileName = url.pathname.split('/').pop();
            const cleanPath = cleanRoutes[fileName];

            if (!cleanPath) {
                return rawHref;
            }

            return `${cleanPath}${url.hash}`;
        } catch (error) {
            return rawHref;
        }
    }

    function cleanLinks() {
        document.querySelectorAll('a[href]').forEach((link) => {
            const cleanHref = cleanAnchorHref(link.getAttribute('href'));
            link.setAttribute('href', cleanHref);
        });
    }

    function setCookie(name, value) {
        const expiry = new Date();
        expiry.setFullYear(expiry.getFullYear() + 1);
        const baseCookie = `${name}=${value}; expires=${expiry.toUTCString()}; path=/; SameSite=Lax`;

        document.cookie = baseCookie;

        if (window.location.hostname.includes('.')) {
            document.cookie = `${baseCookie}; domain=.${window.location.hostname}`;
        }
    }

    function getActiveLanguage() {
        const match = document.cookie.match(/(?:^|; )googtrans=\/en\/([^;]+)/);
        return match ? decodeURIComponent(match[1]) : 'en';
    }

    function markActiveLanguage() {
        const activeLanguage = getActiveLanguage();

        document.querySelectorAll('.language-button').forEach((button) => {
            const isActive = button.dataset.language === activeLanguage;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
    }

    function changeLanguage(languageCode) {
        setCookie('googtrans', `/en/${languageCode}`);
        markActiveLanguage();

        const selector = document.querySelector('.goog-te-combo');

        if (selector && languageCode !== 'en') {
            selector.value = languageCode;
            selector.dispatchEvent(new Event('change'));
            return;
        }

        window.location.reload();
    }

    function injectLanguageButtons() {
        const nav = document.querySelector('nav');

        if (!nav) {
            return;
        }

        document.querySelectorAll('.language-buttons').forEach((existing) => existing.remove());

        const container = document.createElement('div');
        container.className = 'language-buttons notranslate';
        container.setAttribute('aria-label', 'Language');

        languages.forEach((language) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'language-button';
            button.dataset.language = language.code;
            button.textContent = language.label;
            button.setAttribute('aria-label', `Translate to ${language.name}`);
            button.addEventListener('click', () => changeLanguage(language.code));
            container.appendChild(button);
        });

        const navMenu = nav.querySelector('.nav-menu');
        const navGroup = navMenu ? navMenu.parentElement : nav;
        navGroup.appendChild(container);
        markActiveLanguage();
    }

    function loadTranslationWidget() {
        if (!document.getElementById('google_translate_element')) {
            const widgetMount = document.createElement('div');
            widgetMount.id = 'google_translate_element';
            widgetMount.className = 'notranslate';
            document.body.appendChild(widgetMount);
        }

        window.googleTranslateElementInit = function () {
            new window.google.translate.TranslateElement(
                {
                    pageLanguage: 'en',
                    includedLanguages: 'es,da,ja',
                    autoDisplay: false
                },
                'google_translate_element'
            );
            markActiveLanguage();
        };

        if (!document.querySelector('script[src*="translate_a/element.js"]')) {
            const script = document.createElement('script');
            script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
            script.async = true;
            document.body.appendChild(script);
        }
    }

    function wireContactForm() {
        const form = document.querySelector('.contact-form:not([action])');

        if (!form) {
            return;
        }

        form.addEventListener('submit', (event) => {
            event.preventDefault();

            const name = document.getElementById('name')?.value.trim() || '';
            const email = document.getElementById('email')?.value.trim() || '';
            const message = document.getElementById('message')?.value.trim() || '';
            const subject = encodeURIComponent(`Marius Vision inquiry${name ? ` from ${name}` : ''}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

            window.location.href = `mailto:mariushagelskjaer@gmail.com?subject=${subject}&body=${body}`;
        });
    }


    // Project photographs and drawings share one full-screen gallery.
    function setupProjectGallery() {
        const project = document.querySelector('.project-content');
        if (!project || !('HTMLDialogElement' in window)) return;
        const images = Array.from(project.querySelectorAll('img')).filter(img => !img.closest('a'));
        if (!images.length) return;
        const dialog = document.createElement('dialog');
        dialog.className = 'mv-lightbox';
        dialog.setAttribute('aria-label', 'Project image gallery');
        dialog.innerHTML = '<button type="button" class="mv-lightbox-close" aria-label="Close gallery">&#215;</button>' +
            '<button type="button" class="mv-lightbox-prev" aria-label="Previous image">&#8249;</button>' +
            '<figure><div class="mv-lightbox-stage"><img alt="" draggable="false"></div><figcaption aria-live="polite"></figcaption></figure>' +
            '<button type="button" class="mv-lightbox-next" aria-label="Next image">&#8250;</button>';
        document.body.appendChild(dialog);
        const stage = dialog.querySelector('.mv-lightbox-stage');
        const large = stage.querySelector('img');
        const caption = dialog.querySelector('figcaption');
        const close = dialog.querySelector('.mv-lightbox-close');
        const prev = dialog.querySelector('.mv-lightbox-prev');
        const next = dialog.querySelector('.mv-lightbox-next');
        let index = 0;
        let opener;
        function showImage(i) {
            resetZoom();
            index = (i + images.length) % images.length;
            const source = images[index];
            large.src = source.currentSrc || source.src;
            large.alt = source.alt;
            caption.textContent = (index + 1) + ' / ' + images.length + (source.alt ? '  |  ' + source.alt : '');
        }
        prev.hidden = next.hidden = images.length < 2;
        prev.addEventListener('click', () => showImage(index - 1));
        next.addEventListener('click', () => showImage(index + 1));
        close.addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
        dialog.addEventListener('keydown', event => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                showImage(index + (event.key === 'ArrowLeft' ? -1 : 1));
            }
        });

        // Keep image transforms inside the image stage instead of zooming the
        // page. Pointer capture keeps a drag from becoming an arrow-button tap.
        const pointers = new Map();
        let zoom = 1, panX = 0, panY = 0;
        let gesture = null, hadPinch = false, didMove = false, lastTap = null;
        const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
        function renderZoom() {
            const maxX = Math.max(0, (large.offsetWidth * zoom - stage.clientWidth) / 2);
            const maxY = Math.max(0, (large.offsetHeight * zoom - stage.clientHeight) / 2);
            panX = clamp(panX, -maxX, maxX);
            panY = clamp(panY, -maxY, maxY);
            large.style.transform = 'translate(' + panX + 'px, ' + panY + 'px) scale(' + zoom + ')';
            stage.classList.toggle('is-zoomed', zoom > 1.01);
        }
        function resetZoom() {
            zoom = 1; panX = 0; panY = 0;
            pointers.clear();
            gesture = null; hadPinch = false; didMove = false; lastTap = null;
            renderZoom();
        }
        function point(event) { return {x:event.clientX, y:event.clientY}; }
        function midpoint(a,b) { return {x:(a.x+b.x)/2, y:(a.y+b.y)/2}; }
        function distance(a,b) { return Math.hypot(a.x-b.x,a.y-b.y); }
        function relative(point) {
            const r = stage.getBoundingClientRect();
            return {x:point.x-r.left-r.width/2, y:point.y-r.top-r.height/2};
        }
        function beginPinch() {
            const [a,b] = Array.from(pointers.values());
            gesture = {type:'pinch', distance:Math.max(distance(a,b),1), center:relative(midpoint(a,b)),
                zoom, panX, panY};
            hadPinch = true;
        }
        function beginSingle(p) {
            gesture = {type:zoom>1.01?'pan':'swipe',start:p,panX,panY};
        }
        stage.addEventListener('pointerdown', event => {
            if (event.pointerType === 'mouse') return;
            if (pointers.size === 0) {hadPinch=false; didMove=false;}
            pointers.set(event.pointerId,point(event));
            stage.setPointerCapture(event.pointerId);
            if (pointers.size===1) beginSingle(point(event));
            if (pointers.size===2) beginPinch();
        });
        stage.addEventListener('pointermove', event => {
            if (!pointers.has(event.pointerId) || !gesture) return;
            event.preventDefault();
            const p=point(event);
            pointers.set(event.pointerId,p);
            if (pointers.size>=2 && gesture.type==='pinch') {
                const [a,b]=Array.from(pointers.values());
                const center=relative(midpoint(a,b));
                zoom=clamp(gesture.zoom*distance(a,b)/gesture.distance,1,6);
                if (zoom<1.01) zoom=1;
                const ratio=zoom/gesture.zoom;
                panX=center.x-(gesture.center.x-gesture.panX)*ratio;
                panY=center.y-(gesture.center.y-gesture.panY)*ratio;
                didMove=true; renderZoom();
            } else if (pointers.size===1 && gesture.type!=='pinch') {
                const dx=p.x-gesture.start.x,dy=p.y-gesture.start.y;
                if (Math.hypot(dx,dy)>8) didMove=true;
                if (gesture.type==='pan') {
                    panX=gesture.panX+dx;panY=gesture.panY+dy;renderZoom();
                }
            }
        });
        function finishPointer(event, cancelled) {
            if (!pointers.has(event.pointerId)) return;
            const p=point(event), previous=gesture;
            pointers.delete(event.pointerId);
            if (pointers.size>=2) {beginPinch();return;}
            if (pointers.size===1) {beginSingle(pointers.values().next().value);return;}
            gesture=null;
            if (!cancelled && previous && !hadPinch) {
                const dx=p.x-previous.start.x,dy=p.y-previous.start.y;
                if (previous.type==='swipe' && zoom===1 && Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*1.25) {
                    showImage(index+(dx>0?-1:1));return;
                }
                // A double tap is a convenient alternative to pinch zoom.
                if (!didMove && Math.hypot(dx,dy)<12) {
                    const now=Date.now();
                    if (lastTap && now-lastTap.time<300 && distance(p,lastTap.point)<28) {
                        if (zoom>1.01) {zoom=1;panX=0;panY=0;}
                        else {const at=relative(p);zoom=2.5;panX=at.x*(1-zoom);panY=at.y*(1-zoom);}
                        renderZoom();lastTap=null;
                    } else lastTap={time:now,point:p};
                } else lastTap=null;
            } else lastTap=null;
        }
        stage.addEventListener('pointerup', event => finishPointer(event,false));
        stage.addEventListener('pointercancel', event => finishPointer(event,true));
        stage.addEventListener('lostpointercapture', event => finishPointer(event,true));
        large.addEventListener('load', renderZoom);
        window.addEventListener('resize', renderZoom);
        dialog.addEventListener('close', () => {
            resetZoom();
            document.body.classList.remove('mv-gallery-open');
            if (opener) opener.focus({preventScroll:true});
        });
        images.forEach((img, i) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'mv-image-open';
            button.setAttribute('aria-label', 'Enlarge ' + (img.alt || 'project image'));
            img.replaceWith(button);
            button.appendChild(img);
            button.addEventListener('click', () => {
                opener = button;
                showImage(i);
                document.body.classList.add('mv-gallery-open');
                dialog.showModal();
                close.focus();
            });
        });
    }

    // Follow the same project sequence as the portfolio catalogue.
    function setupProjectNavigation() {
        const projects = [
            ['/teahouse-game/', 'Why Build?'],
            ['/first-semester-project/', 'First Semester Project'],
            ['/second-semester-project/', 'Second Semester Project'],
            ['/where-is-alhambra/', 'Where is Alhambra?'],
            ['/kurama-dera-rhythm/', 'Kurama-dera Rhythm Analysis'],
            ['/portrait-of-us/', 'Portrait of Us']
        ];
        const i = projects.findIndex(p => p[0] === window.location.pathname);
        const section = document.querySelector('.project-content');
        if (i < 0 || !section) return;
        const nav = document.createElement('nav');
        nav.className = 'mv-project-nav';
        nav.setAttribute('aria-label', 'Other projects');
        const previous = projects[(i + projects.length - 1) % projects.length];
        const next = projects[(i + 1) % projects.length];
        function makeLink(project, direction) {
            const a = document.createElement('a');
            a.href = project[0];
            a.rel = direction === 'Previous' ? 'prev' : 'next';
            const arrow = document.createElement('span');
            arrow.className = 'mv-project-arrow';
            arrow.setAttribute('aria-hidden', 'true');
            arrow.textContent = direction === 'Previous' ? '\u2190' : '\u2192';
            const copy = document.createElement('span');
            const label = document.createElement('small');
            label.textContent = direction + ' project';
            const title = document.createElement('strong');
            title.textContent = project[1];
            copy.append(label, title);
            if (direction === 'Previous') a.append(arrow, copy);
            else { a.className = 'mv-next-project'; a.append(copy, arrow); }
            return a;
        }
        nav.append(makeLink(previous, 'Previous'), makeLink(next, 'Next'));
        section.appendChild(nav);
    }

    function init() {
        cleanLegacyUrl();
        cleanLinks();
        setupProjectGallery();
        setupProjectNavigation();
        injectLanguageButtons();
        loadTranslationWidget();
        wireContactForm();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
