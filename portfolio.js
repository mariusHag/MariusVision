document.write(`
<section class="content-section">
    <div class="container">
        <div class="mv-box work-box">
            <aside class="box-side contact-card" aria-labelledby="work-contact-title">
                <h3 id="work-contact-title">Contact</h3>
                <ul class="contact-links">
                    <li>
                        <a href="mailto:mariushagelskjaer@gmail.com">
                            <svg class="contact-icon" aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5"></rect><path d="M3.5 6l8.5 7 8.5-7"></path></svg>
                            <span>mariushagelskjaer@gmail.com</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://www.instagram.com/mariushagelskjaer" target="_blank" rel="noopener">
                            <svg class="contact-icon" aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle class="icon-dot" cx="17.3" cy="6.7" r="0.9"></circle></svg>
                            <span>Instagram</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://dk.linkedin.com/in/marius-hagelskj%C3%A6r" target="_blank" rel="noopener">
                            <svg class="contact-icon" aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M8 10.5V17"></path><circle class="icon-dot" cx="8" cy="7.4" r="0.9"></circle><path d="M12 17v-6.5M12 13.2c0-1.6 1.1-2.7 2.5-2.7s2.5 1 2.5 2.7V17"></path></svg>
                            <span>LinkedIn</span>
                        </a>
                    </li>
                </ul>
                <div class="qr-code">
                    <img src="/images/MV1.png" alt="Contact QR code"><span>Scan to connect</span>
                </div>
            </aside>

            <div class="box-main">
                <div class="box-cell">
                    <h3 class="box-label">Game development</h3>
                    <div class="work-cards">
                        <a href="/teahouse-game/" class="service-card-link">
                            <article class="service-card">
                                <div class="service-img">
                                    <img src="/images/game/gameplay-57-87.jpg" alt="A player standing on a snowy cliff in building mode" style="object-position: center 70%">
                                </div>
                                <div class="service-title">
                                    <p>Why Build?</p>
                                    <p class="service-note">A building game about how resistance shapes what we make.</p>
                                </div>
                            </article>
                        </a>
                    </div>
                </div>

                <div class="box-cell box-cell--wide">
                    <h3 class="box-label">Architecture</h3>
                    <div class="work-cards">
                        <a href="/first-semester-project/" class="service-card-link">
                            <article class="service-card">
                                <div class="service-img">
                                    <img src="/images/service2.jpg" alt="Bathhouse model from the first semester project">
                                </div>
                                <div class="service-title">
                                    <p>First Semester Project</p>
                                    <p class="service-note">A bathhouse held between structure and atmosphere</p>
                                </div>
                            </article>
                        </a>
                        <a href="/second-semester-project/" class="service-card-link">
                            <article class="service-card">
                                <div class="service-img">
                                    <img src="/images/service3.jpg" alt="Ritual space from the second semester project">
                                </div>
                                <div class="service-title">
                                    <p>Second Semester Project</p>
                                    <p class="service-note">A secular naming ritual for Frederiksberg Hospital</p>
                                </div>
                            </article>
                        </a>
                    </div>
                </div>

                <div class="box-cell box-cell--wide">
                    <h3 class="box-label">Essays</h3>
                    <div class="work-cards">
                        <a href="/where-is-alhambra/" class="service-card-link">
                            <article class="service-card">
                                <div class="service-img">
                                    <img src="/images/service4.jpg" alt="Research drawing for Alhambra">
                                </div>
                                <div class="service-title">
                                    <p>Where is Alhambra?</p>
                                    <p class="service-note">An essay on where a building stands, physically and metaphysically</p>
                                </div>
                            </article>
                        </a>
                        <a href="/kurama-dera-rhythm/" class="service-card-link">
                            <article class="service-card">
                                <div class="service-img">
                                    <img src="/images/service5.jpg" alt="Drawing study of Kurama-dera">
                                </div>
                                <div class="service-title">
                                    <p>Kurama-dera Rhythm Analysis</p>
                                    <p class="service-note">Drawing as a way to study how a temple meets its mountain</p>
                                </div>
                            </article>
                        </a>
                    </div>
                </div>

                <div class="box-cell">
                    <h3 class="box-label">Image work</h3>
                    <div class="work-cards">
                        <a href="/portrait-of-us/" class="service-card-link">
                            <article class="service-card">
                                <div class="service-img">
                                    <img src="/images/service1.jpg" alt="Portrait of Us campaign image">
                                </div>
                                <div class="service-title">
                                    <p>Portrait of Us</p>
                                    <p class="service-note">A commissioned image joining hundreds of fans in one virtual room</p>
                                </div>
                            </article>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
`);
