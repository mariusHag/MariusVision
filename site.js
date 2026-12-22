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



    const projects = [
        {path:'/teahouse-game/', title:'Why Build?', thumbnail:'/images/game/gameplay-57-87.jpg'},
        {path:'/first-semester-project/', title:'First Semester Project', thumbnail:'/images/service2.jpg'},
        {path:'/second-semester-project/', title:'Second Semester Project', thumbnail:'/images/service3.jpg'},
        {path:'/where-is-alhambra/', title:'Where is Alhambra?', thumbnail:'/images/service4.jpg'},
        {path:'/kurama-dera-rhythm/', title:'Kurama-dera Rhythm Analysis', thumbnail:'/images/service5.jpg'},
        {path:'/portrait-of-us/', title:'Portrait of Us', thumbnail:'/images/service1.jpg'}
    ];

    // Project photographs and drawings share one full-screen gallery.
    function setupProjectGallery() {
        const project = document.querySelector('.project-content');
        if (!project || !('HTMLDialogElement' in window)) return;
        const images = Array.from(project.querySelectorAll('img')).filter(img => !img.closest('a'));
        const path = window.location.pathname.replace(/index\.html$/, '');
        const projectIndex = projects.findIndex(p => p.path === path);
        const nextProject = projectIndex < 0 ? null : projects[(projectIndex + 1) % projects.length];
        const prevProject = projectIndex < 0 ? null : projects[(projectIndex - 1 + projects.length) % projects.length];
        if (!images.length) return;
        const dialog = document.createElement('dialog');
        dialog.className = 'mv-lightbox';
        dialog.setAttribute('aria-label', 'Project image gallery');
        dialog.innerHTML = '<button type="button" class="mv-lightbox-close" aria-label="Close gallery">&#215;</button>' +
            '<div class="mv-lightbox-prev-wrap"><button type="button" class="mv-lightbox-prev" aria-label="Previous image"><svg class="mv-lightbox-arrow" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path d="M15 5 L8 12 L15 19"></path></svg>' +
            '<span class="mv-lightbox-prev-label" aria-hidden="true">Previous project</span></button>' +
            '<a class="mv-lightbox-prev-preview" id="mv-prev-project-preview"><img alt=""><span><small>Previous project</small><strong></strong></span></a></div>' +
            '<figure><div class="mv-lightbox-stage"><img alt="" draggable="false"></div><figcaption aria-live="polite"></figcaption></figure>' +
            '<div class="mv-lightbox-next-wrap"><button type="button" class="mv-lightbox-next" aria-label="Next image">' +
            '<svg class="mv-lightbox-arrow mv-lightbox-arrow--next" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path d="M15 5 L8 12 L15 19"></path></svg>' +
            '<span class="mv-lightbox-next-label" aria-hidden="true">Next project</span></button>' +
            '<a class="mv-lightbox-next-preview" id="mv-next-project-preview"><img alt=""><span><small>Next project</small><strong></strong></span></a></div>';
        document.body.appendChild(dialog);
        const stage = dialog.querySelector('.mv-lightbox-stage');
        const large = stage.querySelector('img');
        const caption = dialog.querySelector('figcaption');
        const close = dialog.querySelector('.mv-lightbox-close');
        const prev = dialog.querySelector('.mv-lightbox-prev');
        const next = dialog.querySelector('.mv-lightbox-next');

        const noHover = window.matchMedia('(hover: none), (pointer: coarse)');
        let index = 0;
        let opener;
        function finalImage() { return index === images.length - 1; }
        const controls = [
            {button:prev, side:'prev', label:'Previous', project:prevProject, boundary:()=>index === 0, delta:-1},
            {button:next, side:'next', label:'Next', project:nextProject, boundary:finalImage, delta:1}
        ];
        for (const control of controls) {
            control.wrap = control.button.parentElement;
            control.preview = control.wrap.querySelector('.mv-lightbox-' + control.side + '-preview');
            if (control.project) {
                control.preview.href = control.project.path;
                control.preview.querySelector('img').src = control.project.thumbnail;
                control.preview.querySelector('strong').textContent = control.project.title;
            }
        }
        function setPreview(active) {
            for (const control of controls) {
                const open = active === control;
                control.wrap.classList.toggle('preview-open', open);
                if (control.boundary() && control.project && noHover.matches) control.button.setAttribute('aria-expanded', String(open));
                else control.button.removeAttribute('aria-expanded');
            }
        }
        function showImage(i) {
            if (i < 0 || i >= images.length) return;
            resetZoom();
            index = i;
            const source = images[index];
            large.src = source.currentSrc || source.src;
            large.alt = source.alt;
            caption.textContent = (index + 1) + ' / ' + images.length + (source.alt ? '  |  ' + source.alt : '');
            setPreview(null);
            for (const control of controls) {
                const projectLink = control.boundary() && !!control.project;
                dialog.classList.toggle('has-' + control.side + '-project', projectLink);
                if (projectLink && noHover.matches) control.button.setAttribute('aria-controls', control.preview.id);
                else control.button.removeAttribute('aria-controls');
                control.button.disabled = control.boundary() && !control.project;
                control.button.setAttribute('aria-label', projectLink ? control.label + ' project: ' + control.project.title : control.label + ' image');
            }
        }
        for (const control of controls) {
            control.button.addEventListener('click', () => {
                if (control.boundary() && control.project) {
                    if (noHover.matches) setPreview(control.wrap.classList.contains('preview-open') ? null : control);
                    else window.location.assign(control.project.path);
                } else showImage(index + control.delta);
            });
        }
        close.addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
        dialog.addEventListener('keydown', event => {
            const active = controls.find(control => control.wrap.classList.contains('preview-open'));
            if (event.key === 'Escape' && active) {
                event.preventDefault(); setPreview(null); active.button.focus(); return;
            }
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

        const nativeTouch = 'ontouchstart' in window;
        function startGesture() {
            setPreview(null);
            if (pointers.size === 0) {hadPinch=false; didMove=false;}
        }
        function applyGesture() {
            if (!gesture) return;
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
                const p=pointers.values().next().value;
                const dx=p.x-gesture.start.x,dy=p.y-gesture.start.y;
                if (Math.hypot(dx,dy)>8) didMove=true;
                if (gesture.type==='pan') {
                    panX=gesture.panX+dx;panY=gesture.panY+dy;renderZoom();
                }
            }
        }
        function finishPointer(id, p, cancelled) {
            if (!pointers.has(id)) return;
            const previous=gesture;
            pointers.delete(id);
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
        // Native Touch Events explicitly cancel browser gestures. This is
        // especially important in mobile webviews that do not consistently
        // honour touch-action or pointer capture after a two-finger pinch.
        stage.addEventListener('touchstart', event => {
            if (event.cancelable) event.preventDefault();
            startGesture();
            for (const t of Array.from(event.changedTouches)) pointers.set(t.identifier,point(t));
            if (pointers.size>=2) beginPinch();
            else if (pointers.size===1) beginSingle(pointers.values().next().value);
        }, {passive:false});
        stage.addEventListener('touchmove', event => {
            if (event.cancelable) event.preventDefault();
            for (const t of Array.from(event.touches)) {
                if (pointers.has(t.identifier)) pointers.set(t.identifier,point(t));
            }
            applyGesture();
        }, {passive:false});
        function finishTouches(event, cancelled) {
            if (event.cancelable) event.preventDefault();
            // The remaining finger may have moved just before another lifted.
            for (const t of Array.from(event.touches)) {
                if (pointers.has(t.identifier)) pointers.set(t.identifier,point(t));
            }
            for (const t of Array.from(event.changedTouches)) finishPointer(t.identifier,point(t),cancelled);
        }
        stage.addEventListener('touchend', event => finishTouches(event,false), {passive:false});
        stage.addEventListener('touchcancel', event => finishTouches(event,true), {passive:false});
        // Pointer Events remain available for pens and other devices that do
        // not expose a native touch stream.
        stage.addEventListener('pointerdown', event => {
            if (event.pointerType === 'mouse') {setPreview(null);return;}
            if (event.pointerType === 'touch' && nativeTouch) return;
            startGesture();
            pointers.set(event.pointerId,point(event));
            try {stage.setPointerCapture(event.pointerId);} catch (_) {}
            if (pointers.size===1) beginSingle(point(event));
            if (pointers.size===2) beginPinch();
        });
        stage.addEventListener('pointermove', event => {
            if (event.pointerType === 'touch' && nativeTouch) return;
            if (!pointers.has(event.pointerId)) return;
            event.preventDefault();
            pointers.set(event.pointerId,point(event));applyGesture();
        });
        function finishPointerEvent(event, cancelled) {
            if (event.pointerType === 'touch' && nativeTouch) return;
            finishPointer(event.pointerId,point(event),cancelled);
        }
        stage.addEventListener('pointerup', event => finishPointerEvent(event,false));
        stage.addEventListener('pointercancel', event => finishPointerEvent(event,true));
        stage.addEventListener('lostpointercapture', event => finishPointerEvent(event,true));
        large.addEventListener('load', renderZoom);
        window.addEventListener('resize', renderZoom);
        dialog.addEventListener('close', () => {
            resetZoom();
            setPreview(null);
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

    function init() {
        cleanLegacyUrl();
        cleanLinks();
        setupProjectGallery();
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
