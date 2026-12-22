document.write(`
    <footer>
        <div class="container">
            <div class="footer-nav">
                <a href="mailto:mariushagelskjaer@gmail.com">mariushagelskjaer@gmail.com</a>
                <a href="https://www.instagram.com/mariushagelskjaer" target="_blank" rel="noopener">Instagram</a>
                <a href="https://dk.linkedin.com/in/marius-hagelskj%C3%A6r" target="_blank" rel="noopener">LinkedIn</a>
            </div>
            <div class="copyright">
                <p>&copy; 2026 Marius Hagelskjær</p>
            </div>
        </div>
    </footer>
    <button type="button" class="to-top" aria-label="Back to top">TOP<svg aria-hidden="true" viewBox="0 0 10 7"><path d="M1 6 L5 1.5 L9 6"></path></svg></button>
`);

(function () {
    function bindBackToTop() {
        const button = document.querySelector('.to-top');
        if (!button) return;
        button.addEventListener('click', () => {
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({top:0, left:window.scrollX, behavior:reducedMotion ? 'instant' : 'smooth'});
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindBackToTop);
    } else {
        bindBackToTop();
    }
})();
