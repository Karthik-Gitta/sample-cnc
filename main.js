/**
 * COOKIES AND CREAM (CNC) - MAIN JAVASCRIPT
 * Handles Navigation, Live Open/Closed Timing Checker, Gallery Lightbox, FAQ Accordion & Toasts
 */

document.addEventListener('DOMContentLoaded', function () {
    initLiveStatusChecker();
    initMobileNavigation();
    initStickyHeader();
    initBackToTop();
    initSmoothScroll();
    initGalleryFilterAndLightbox();
    initFaqAccordion();
    initFooterYear();
});

/* ==========================================================================
   1. LIVE OPEN / CLOSED STATUS CHECKER
   Hours: 11:00 AM to 10:30 PM (Indian Standard Time UTC+5:30)
   ========================================================================== */
function updateStatusPillNode(pill, isOpen, messageText) {
    while (pill.firstChild) {
        pill.removeChild(pill.firstChild);
    }

    const dot = document.createElement('span');
    dot.className = 'live-status-dot';

    const label = document.createElement('span');
    label.textContent = messageText;

    pill.classList.remove('is-open', 'is-closed');
    if (isOpen) {
        pill.classList.add('is-open');
    } else {
        pill.classList.add('is-closed');
    }

    pill.appendChild(dot);
    pill.appendChild(label);
}

function initLiveStatusChecker() {
    function updateStatus() {
        const now = new Date();
        const utcOffset = now.getTime() + (now.getTimezoneOffset() * 60000);
        const istTime = new Date(utcOffset + (3600000 * 5.5));

        const hours = istTime.getHours();
        const minutes = istTime.getMinutes();
        const currentMinutes = (hours * 60) + minutes;

        const OPEN_MINUTES = 11 * 60;
        const CLOSE_MINUTES = 22 * 60 + 30;

        const isOpen = currentMinutes >= OPEN_MINUTES && currentMinutes < CLOSE_MINUTES;
        const statusPills = document.querySelectorAll('.live-status-pill');
        const timingDescriptions = document.querySelectorAll('[data-cafe-timing-desc]');

        if (isOpen) {
            const minutesRemaining = CLOSE_MINUTES - currentMinutes;
            const hoursRemaining = Math.floor(minutesRemaining / 60);
            const minsLeft = minutesRemaining % 60;

            let timeMsg = 'Closes at 10:30 PM';
            if (hoursRemaining < 1) {
                timeMsg = `Closes in ${minsLeft} mins`;
            }

            for (const pill of statusPills) {
                updateStatusPillNode(pill, true, `Open Now \u2022 ${timeMsg}`);
            }

            for (const desc of timingDescriptions) {
                desc.textContent = 'We are open right now! Visit us for fresh brews, bakes, and savory treats until 10:30 PM tonight.';
            }
        } else {
            let openMsg = 'Opens at 11:00 AM';
            if (currentMinutes >= CLOSE_MINUTES) {
                openMsg = 'Opens tomorrow at 11:00 AM';
            }

            for (const pill of statusPills) {
                updateStatusPillNode(pill, false, `Closed Now \u2022 ${openMsg}`);
            }

            for (const desc of timingDescriptions) {
                desc.textContent = 'We are currently closed. We welcome you every day from 11:00 AM to 10:30 PM. See you soon!';
            }
        }
    }

    updateStatus();
    setInterval(updateStatus, 30000);
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNavigation() {
    const toggleBtn = document.querySelector('.mobile-nav-toggle');
    const drawer = document.querySelector('.mobile-drawer');
    const overlay = document.querySelector('.mobile-drawer-overlay');
    const closeBtn = document.querySelector('.drawer-close');

    if (!toggleBtn || !drawer) {
        return;
    }

    function openDrawer() {
        drawer.classList.add('open');
        if (overlay) {
            overlay.classList.add('active');
        }
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        drawer.classList.remove('open');
        if (overlay) {
            overlay.classList.remove('active');
        }
        document.body.style.overflow = '';
    }

    toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) {
        closeBtn.addEventListener('click', closeDrawer);
    }
    if (overlay) {
        overlay.addEventListener('click', closeDrawer);
    }

    const drawerLinks = document.querySelectorAll('.drawer-link');
    for (const link of drawerLinks) {
        link.addEventListener('click', closeDrawer);
    }
}

/* ==========================================================================
   3. STICKY HEADER SCROLL EFFECT
   ========================================================================== */
function initStickyHeader() {
    const header = document.querySelector('.site-header');
    if (!header) {
        return;
    }

    function handleScroll() {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();
}

/* ==========================================================================
   4. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    if (!backToTopBtn) {
        return;
    }

    window.addEventListener('scroll', function () {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ==========================================================================
   5. SMOOTH SCROLL FOR IN-PAGE ANCHORS
   ========================================================================== */
function initSmoothScroll() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    for (const anchor of anchors) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') {
                return;
            }
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}

/* ==========================================================================
   6. INTERACTIVE GALLERY FILTER & LIGHTBOX
   ========================================================================== */
function initGalleryFilterAndLightbox() {
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryCards = document.querySelectorAll('.gallery-card');

    if (filterBtns.length > 0 && galleryCards.length > 0) {
        for (const btn of filterBtns) {
            btn.addEventListener('click', function () {
                for (const b of filterBtns) {
                    b.classList.remove('active');
                }
                btn.classList.add('active');

                const filter = btn.getAttribute('data-gallery-filter');

                for (const card of galleryCards) {
                    const category = card.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        }
    }

    for (const card of galleryCards) {
        card.addEventListener('click', function () {
            const img = card.querySelector('img');
            const titleEl = card.querySelector('.gallery-card-title');
            const tagEl = card.querySelector('.gallery-card-tag');
            const title = titleEl ? titleEl.textContent.trim() : 'Cookies & Cream Gallery';
            const tag = tagEl ? tagEl.textContent.trim() : '';

            if (img) {
                const caption = tag ? `${tag} \u2014 ${title}` : title;
                openGenericLightbox(img.getAttribute('src'), caption);
            }
        });
    }
}

function openGenericLightbox(src, captionText) {
    let lightbox = document.getElementById('generalLightbox');

    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'generalLightbox';
        lightbox.className = 'lightbox-modal';

        const box = document.createElement('div');
        box.className = 'lightbox-content-box';

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'lightbox-close';
        closeBtn.id = 'generalLightboxClose';
        closeBtn.setAttribute('aria-label', 'Close viewer');

        const closeIcon = document.createElement('i');
        closeIcon.className = 'fa-solid fa-xmark';
        closeBtn.appendChild(closeIcon);

        const img = document.createElement('img');
        img.className = 'lightbox-img';
        img.id = 'generalLightboxImg';
        img.setAttribute('src', src);
        img.setAttribute('alt', captionText);

        const caption = document.createElement('div');
        caption.className = 'lightbox-caption';
        caption.id = 'generalLightboxCaption';
        caption.textContent = captionText;

        box.appendChild(closeBtn);
        box.appendChild(img);
        box.appendChild(caption);
        lightbox.appendChild(box);
        document.body.appendChild(lightbox);

        closeBtn.addEventListener('click', function () {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        });

        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    } else {
        const imgEl = document.getElementById('generalLightboxImg');
        const capEl = document.getElementById('generalLightboxCaption');
        imgEl.setAttribute('src', src);
        imgEl.setAttribute('alt', captionText);
        capEl.textContent = captionText;
    }

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/* ==========================================================================
   7. FAQ ACCORDION COMPONENT
   ========================================================================== */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) {
        return;
    }

    for (const item of faqItems) {
        const header = item.querySelector('.faq-header');
        if (!header) {
            continue;
        }

        header.addEventListener('click', function () {
            const isActive = item.classList.contains('active');

            for (const other of faqItems) {
                if (other !== item) {
                    other.classList.remove('active');
                }
            }

            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    }
}

/* ==========================================================================
   8. GLOBAL TOAST NOTIFICATION & FOOTER YEAR
   ========================================================================== */
function showToast(message, icon) {
    const iconName = icon || 'fa-check-circle';
    let toast = document.querySelector('.toast-notice');

    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast-notice';
        document.body.appendChild(toast);
    }

    while (toast.firstChild) {
        toast.removeChild(toast.firstChild);
    }

    const iconEl = document.createElement('i');
    iconEl.className = `fa-solid ${iconName}`;
    iconEl.style.color = '#A07D35';
    iconEl.style.fontSize = '1.2rem';

    const msgEl = document.createElement('span');
    msgEl.textContent = message;

    toast.appendChild(iconEl);
    toast.appendChild(msgEl);
    toast.classList.add('show');

    setTimeout(function () {
        toast.classList.remove('show');
    }, 4000);
}
window.showToast = showToast;

function initFooterYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}
