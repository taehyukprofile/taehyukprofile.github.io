/**
 * 차태혁 VOID — Character Website
 * Interactive Features & Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initParticles();
    initNavigation();
    initBGM();
    initGallery();
    initLightbox();
    initRevealAnimations();
    initSmoothScroll();
});

/**
 * Particle Background Effect
 */
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    const particleCount = window.innerWidth < 768 ? 15 : 30;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(container);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random properties
    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 10 + 8;
    const delay = Math.random() * 10;
    
    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
    `;
    
    container.appendChild(particle);
}

/**
 * Navigation
 */
function initNavigation() {
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    // Scroll behavior
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class
        if (currentScroll > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle
    navToggle?.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
    // Close mobile menu on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
}

/**
 * BGM Control
 */
function initBGM() {
    const bgmBtn = document.getElementById('bgmBtn');
    const bgmAudio = document.getElementById('bgmAudio');
    const bgmOn = bgmBtn?.querySelector('.bgm-on');
    const bgmOff = bgmBtn?.querySelector('.bgm-off');
    
    if (!bgmBtn || !bgmAudio) return;
    
    let isPlaying = false;
    
    bgmBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgmAudio.pause();
            bgmBtn.classList.remove('playing');
            bgmOn.style.display = 'none';
            bgmOff.style.display = 'block';
        } else {
            bgmAudio.play().then(() => {
                bgmBtn.classList.add('playing');
                bgmOn.style.display = 'block';
                bgmOff.style.display = 'none';
            }).catch(err => {
                console.log('Audio playback failed:', err);
            });
        }
        isPlaying = !isPlaying;
    });
    
    // Handle audio ending (even though it's looped)
    bgmAudio.addEventListener('ended', () => {
        bgmBtn.classList.remove('playing');
        bgmOn.style.display = 'none';
        bgmOff.style.display = 'block';
        isPlaying = false;
    });
}

/**
 * Gallery Filter
 */
function initGallery() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            // Filter items with animation
            galleryItems.forEach((item, index) => {
                const category = item.dataset.category;
                
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    item.style.animationDelay = `${index * 0.05}s`;
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
}

/**
 * Lightbox
 */
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (!lightbox) return;
    
    let currentIndex = 0;
    let visibleItems = [];
    
    function updateVisibleItems() {
        visibleItems = Array.from(galleryItems).filter(
            item => !item.classList.contains('hidden')
        );
    }
    
    function openLightbox(index) {
        updateVisibleItems();
        currentIndex = index;
        const item = visibleItems[currentIndex];
        const img = item.querySelector('img');
        
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function showPrev() {
        currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
        const img = visibleItems[currentIndex].querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
    }
    
    function showNext() {
        currentIndex = (currentIndex + 1) % visibleItems.length;
        const img = visibleItems[currentIndex].querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
    }
    
    // Event listeners
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            updateVisibleItems();
            const visibleIndex = visibleItems.indexOf(item);
            if (visibleIndex !== -1) {
                openLightbox(visibleIndex);
            }
        });
    });
    
    lightboxClose?.addEventListener('click', closeLightbox);
    lightboxPrev?.addEventListener('click', showPrev);
    lightboxNext?.addEventListener('click', showNext);
    
    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPrev();
                break;
            case 'ArrowRight':
                showNext();
                break;
        }
    });
    
    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                showNext();
            } else {
                showPrev();
            }
        }
    }
}

/**
 * Reveal Animations on Scroll
 */
function initRevealAnimations() {
    const reveals = document.querySelectorAll(
        '.reveal-text, .reveal-image, .reveal-left, .reveal-right, .reveal-up'
    );
    
    if (!reveals.length) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '50px 0px -50px 0px',
        threshold: 0.01
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add a small delay based on the element's delay CSS variable
                const delay = getComputedStyle(entry.target).getPropertyValue('--delay') || '0s';
                const delayMs = parseFloat(delay) * 1000 || 0;
                
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delayMs);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Check if elements are already in viewport on page load
    reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInViewport) {
            // Small timeout to allow CSS to be applied first
            setTimeout(() => {
                el.classList.add('visible');
            }, 100);
        } else {
            observer.observe(el);
        }
    });
}

/**
 * Smooth Scroll
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (!target) return;
            
            e.preventDefault();
            
            const offsetTop = target.getBoundingClientRect().top + window.pageYOffset;
            const navHeight = document.getElementById('nav')?.offsetHeight || 0;
            
            window.scrollTo({
                top: offsetTop - navHeight - 20,
                behavior: 'smooth'
            });
        });
    });
}

/**
 * Utility: Throttle function for performance
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Utility: Debounce function for performance
 */
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Handle window resize for particles
window.addEventListener('resize', debounce(() => {
    const container = document.getElementById('particles');
    if (container) {
        // Adjust particle count on resize
        const currentCount = container.children.length;
        const targetCount = window.innerWidth < 768 ? 15 : 30;
        
        if (currentCount > targetCount) {
            // Remove excess particles
            for (let i = currentCount - 1; i >= targetCount; i--) {
                container.children[i]?.remove();
            }
        } else if (currentCount < targetCount) {
            // Add more particles
            for (let i = currentCount; i < targetCount; i++) {
                createParticle(container);
            }
        }
    }
}, 250));

