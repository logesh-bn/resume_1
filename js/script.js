/* =============================================
   PROFESSIONAL PORTFOLIO - JAVASCRIPT
   ============================================= */

// =============================================
// DOM CONTENT LOADED
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollAnimations();
    initContactForm();
    initProjectFilters();
    initSmoothScroll();
});

// =============================================
// NAVIGATION
// =============================================

function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');

    // Hamburger menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger?.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    });

    // Set active nav link based on current page
    updateActiveNavLink();
}

function updateActiveNavLink() {
    const currentHash = window.location.hash || '#home';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentHash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Update active state on hash change
    window.addEventListener('hashchange', () => {
        const newHash = window.location.hash || '#home';
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === newHash) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    });
}

// =============================================
// SCROLL ANIMATIONS
// =============================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll(
        '.fade-in-up, .fade-in-left, .fade-in-right, .slide-in-left, .slide-in-up, .zoom-in, .skill-item, .achievement-card'
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Skill progress bars animation
    observeSkillBars();
}

function observeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    if (skillBars.length === 0) return;

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                // The CSS animation will handle the width based on style
            }
        });
    }, observerOptions);

    skillBars.forEach(bar => observer.observe(bar));
}

// =============================================
// CONTACT FORM
// =============================================

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const formData = new FormData(form);
        
        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        try {
            // Simulate API call (replace with actual endpoint)
            await simulateFormSubmission(Object.fromEntries(formData));

            // Show success message
            showFormMessage('Message sent successfully! I will get back to you soon.', 'success');
            form.reset();
        } catch (error) {
            showFormMessage('Failed to send message. Please try again.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        }
    });
}

function validateForm() {
    const form = document.getElementById('contactForm');
    if (!form) return false;

    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const subject = form.querySelector('#subject');
    const message = form.querySelector('#message');

    let isValid = true;

    // Reset errors
    clearFormErrors();

    // Validate name
    if (!name.value.trim()) {
        showError('nameError', 'Please enter your name');
        isValid = false;
    } else if (name.value.trim().length < 2) {
        showError('nameError', 'Name must be at least 2 characters');
        isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        showError('emailError', 'Please enter your email');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        showError('emailError', 'Please enter a valid email');
        isValid = false;
    }

    // Validate subject
    if (!subject.value.trim()) {
        showError('subjectError', 'Please enter a subject');
        isValid = false;
    }

    // Validate message
    if (!message.value.trim()) {
        showError('messageError', 'Please enter your message');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError('messageError', 'Message must be at least 10 characters');
        isValid = false;
    }

    return isValid;
}

function clearFormErrors() {
    const errorElements = document.querySelectorAll('.form-error');
    errorElements.forEach(el => el.textContent = '');
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.animation = 'slideInDown 0.3s ease-out';
    }
}

function showFormMessage(message, type) {
    const messageEl = document.getElementById('formMessage');
    if (messageEl) {
        messageEl.textContent = message;
        messageEl.className = `form-message ${type}`;
        messageEl.style.animation = 'slideInUp 0.3s ease-out';

        // Auto-hide after 5 seconds
        setTimeout(() => {
            messageEl.className = 'form-message';
            messageEl.textContent = '';
        }, 5000);
    }
}

async function simulateFormSubmission(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Form submitted:', data);
            resolve();
        }, 1000);
    });
}

// =============================================
// PROJECT FILTERS
// =============================================

function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card-large');

    if (filterButtons.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter projects
            const filter = button.dataset.filter;
            projectCards.forEach(card => {
                const category = card.dataset.category;

                if (filter === 'all' || category === filter) {
                    card.style.animation = 'fadeIn 0.5s ease-out';
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// =============================================
// SMOOTH SCROLL
// =============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// =============================================
// UTILITY FUNCTIONS
// =============================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

// Animate counter numbers
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);

    const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(interval);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// =============================================
// PAGE LOAD EFFECTS
// =============================================

// Add fade-in effect to page
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// =============================================
// PERFORMANCE OPTIMIZATION
// =============================================

// Lazy load images (if you add any)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// =============================================
// RESPONSIVE NAVIGATION
// =============================================

// Handle window resize
window.addEventListener('resize', debounce(() => {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (window.innerWidth > 768) {
        navMenu?.classList.remove('active');
        hamburger?.classList.remove('active');
    }
}, 250));

// =============================================
// ACCESSIBILITY IMPROVEMENTS
// =============================================

// Add focus styles for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu?.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger?.classList.remove('active');
        }
    }
});

// =============================================
// ANALYTICS TRACKING (Optional)
// =============================================

function trackEvent(eventName, eventData) {
    if (window.gtag) {
        gtag('event', eventName, eventData);
    } else {
        console.log('Event tracked:', eventName, eventData);
    }
}

// Track page views
function trackPageView() {
    const page = window.location.pathname;
    trackEvent('page_view', { page_path: page });
}

// Call on page load
trackPageView();

// Track link clicks
document.querySelectorAll('a[href^="http"]').forEach(link => {
    link.addEventListener('click', () => {
        trackEvent('external_link_click', {
            link_url: link.href,
            link_text: link.textContent
        });
    });
});

// =============================================
// INITIALIZATION
// =============================================

console.log('Portfolio loaded successfully');
