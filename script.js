// Smooth scrolling for navigation links (native scrollIntoView + scroll-margin op secties)
(function initSmoothScroll() {
    const setup = () => {
        const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        document.addEventListener('click', function(e) {
            const link = e.target.closest('.navbar a[href^="#"], .cta-button[href^="#"], a.walk-cta[href^="#"]');
            if (!link) return;
            const href = link.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({
                behavior: reducedMotion() ? 'auto' : 'smooth',
                block: 'start'
            });
        });
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const subject = `Contact via website - ${name || 'Onbekend'}`;
        const body = `Naam: ${name}\nEmail: ${email}\n\nBericht:\n${message}`;
        const mailto = `mailto:resonanz@live.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
    });
}

// Hamburger menu functionality
(function initHamburger() {
    const setup = () => {
        const hamburger = document.querySelector('.hamburger');
        const navigationLinks = document.querySelector('.nav-links');
        if (hamburger && navigationLinks) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navigationLinks.classList.toggle('active');
            });
        }
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();

// Close menu when clicking a link
(function initCloseMenuOnLink() {
    const setup = () => {
        const hamburger = document.querySelector('.hamburger');
        const navigationLinks = document.querySelector('.nav-links');
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if (hamburger && navigationLinks) {
                    hamburger.classList.remove('active');
                    navigationLinks.classList.remove('active');
                }
            });
        });
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();

// Optreden: popup met locatie, tijd en beschrijving
(function initConcertDetailModal() {
    const modal = document.createElement('div');
    modal.id = 'concert-detail-modal';
    modal.className = 'modal concert-detail-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'concert-detail-title');

    const setup = () => {
        document.body.appendChild(modal);

        document.addEventListener('click', function(e) {
            const btn = e.target.closest('#concerts .walk-cta--details');
            if (!btn) return;
            e.preventDefault();
            const card = btn.closest('.walk-card');
            if (!card) return;
            const source = card.querySelector('.walk-card-details');
            if (!source) return;

            const modalContent = document.createElement('div');
            modalContent.className = 'modal-content concert-detail-modal__content';

            const closeButton = document.createElement('button');
            closeButton.type = 'button';
            closeButton.className = 'modal-close';
            closeButton.setAttribute('aria-label', 'Sluiten');
            closeButton.innerHTML = '&times;';

            const panel = document.createElement('div');
            panel.className = 'concert-detail-panel';

            const cardImg = card.querySelector('img');
            if (cardImg) {
                const thumb = document.createElement('img');
                thumb.className = 'concert-detail-modal__thumb';
                thumb.src = cardImg.currentSrc || cardImg.src;
                thumb.alt = cardImg.alt || '';
                thumb.decoding = 'async';
                panel.appendChild(thumb);
            }

            const bodyClone = document.createElement('div');
            bodyClone.className = 'concert-detail-panel__body';
            bodyClone.innerHTML = source.innerHTML;
            const heading = bodyClone.querySelector('h3');
            if (heading) heading.id = 'concert-detail-title';
            panel.appendChild(bodyClone);

            modalContent.appendChild(closeButton);
            modalContent.appendChild(panel);
            modal.innerHTML = '';
            modal.appendChild(modalContent);
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            closeButton.focus();
        });

        modal.addEventListener('click', function(e) {
            if (e.target === modal || e.target.closest('.modal-close')) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();

// Gallery image expansion (één delegated listener i.p.v. honderden)
(function initGalleryModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    document.body.appendChild(modal);

    document.addEventListener('click', function(e) {
        const button = e.target.closest('#gallery .expand-button');
        if (!button) return;
        e.preventDefault();
        const galleryItem = button.closest('.gallery-item');
        if (!galleryItem) return;
        const img = galleryItem.querySelector('img');
        const description = galleryItem.querySelector('.gallery-description');
        if (!img || !description) return;

        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';

        const modalImg = document.createElement('img');
        modalImg.src = img.currentSrc || img.src;
        modalImg.alt = img.alt;
        modalImg.decoding = 'async';

        const modalDescription = document.createElement('div');
        modalDescription.className = 'modal-description';
        modalDescription.innerHTML = description.innerHTML;

        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.className = 'modal-close';
        closeButton.innerHTML = '&times;';

        modalContent.appendChild(modalImg);
        modalContent.appendChild(modalDescription);
        modalContent.appendChild(closeButton);
        modal.innerHTML = '';
        modal.appendChild(modalContent);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    modal.addEventListener('click', function(e) {
        if (e.target === modal || e.target.closest('.modal-close')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
})();

// Show more/less functionality for concerts
document.addEventListener('DOMContentLoaded', function() {
    const concertsShowMoreBtn = document.querySelector('#concerts .show-more-button');
    const hiddenConcerts = document.querySelectorAll('#concerts .walk-card:nth-child(n+4)');

    if (concertsShowMoreBtn) {
        concertsShowMoreBtn.addEventListener('click', function() {
            const isShowingMore = !this.classList.contains('showing-less');
            hiddenConcerts.forEach(concert => {
                if (isShowingMore) {
                    concert.style.display = 'block';
                    concert.classList.remove('fade-slide-out');
                    // force reflow to restart animation
                    void concert.offsetWidth;
                    concert.classList.add('fade-slide-in');
                } else {
                    concert.classList.remove('fade-slide-in');
                    concert.classList.add('fade-slide-out');
                    setTimeout(() => {
                        concert.style.display = 'none';
                    }, 220);
                }
            });
            this.classList.toggle('showing-less');
            this.textContent = isShowingMore ? this.dataset.textLess : this.dataset.text;
        });
    }
});

// Show more/less functionality for gallery
document.addEventListener('DOMContentLoaded', function() {
    const galleryShowMoreBtn = document.querySelector('#gallery .show-more-button');
    const galleryItems = document.querySelectorAll('#gallery .gallery-item:nth-child(n+9)');

    if (galleryShowMoreBtn) {
        galleryShowMoreBtn.addEventListener('click', function() {
            const isShowingMore = !this.classList.contains('showing-less');
            
            galleryItems.forEach(item => {
                if (isShowingMore) {
                    item.style.display = 'block';
                    item.classList.remove('fade-slide-out');
                    void item.offsetWidth;
                    item.classList.add('fade-slide-in');
                } else {
                    item.classList.remove('fade-slide-in');
                    item.classList.add('fade-slide-out');
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 220);
                }
            });
            
            this.classList.toggle('showing-less');
            this.textContent = isShowingMore ? this.dataset.textLess : this.dataset.text;
            
            if (isShowingMore) {
                this.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
});

// Show more/less functionality for news
document.addEventListener('DOMContentLoaded', function() {
    const newsShowMoreBtn = document.querySelector('#news .show-more-button');
    const pastNews = document.querySelectorAll('#news .news-card.past-news');

    if (newsShowMoreBtn) {
        newsShowMoreBtn.addEventListener('click', function() {
            const isShowingMore = !this.classList.contains('showing-less');
            pastNews.forEach(news => {
                if (isShowingMore) {
                    news.style.display = 'block';
                    news.classList.remove('fade-slide-out');
                    void news.offsetWidth;
                    news.classList.add('fade-slide-in');
                } else {
                    news.classList.remove('fade-slide-in');
                    news.classList.add('fade-slide-out');
                    setTimeout(() => {
                        news.style.display = 'none';
                    }, 220);
                }
            });
            this.classList.toggle('showing-less');
            this.textContent = isShowingMore ? this.dataset.textLess : this.dataset.text;
        });
    }
}); 