document.documentElement.classList.add('js');

const navToggle = document.querySelector('.bpt-nav-toggle');
const navMenu = document.querySelector('#bpt-nav-menu');
const mobileNavQuery = window.matchMedia('(max-width: 768px)');

function setNavOpen(isOpen) {
    if (!navToggle || !navMenu) {
        return;
    }
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    navToggle.textContent = isOpen ? 'Close' : 'Menu';
    navMenu.classList.toggle('is-open', isOpen);
}

if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        setNavOpen(!isOpen);
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            if (mobileNavQuery.matches) {
                setNavOpen(false);
            }
        });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
            setNavOpen(false);
            navToggle.focus();
        }
    });

    function closeNavOnDesktop(event) {
        if (!event.matches) {
            setNavOpen(false);
        }
    }

    if (typeof mobileNavQuery.addEventListener === 'function') {
        mobileNavQuery.addEventListener('change', closeNavOnDesktop);
    } else if (typeof mobileNavQuery.addListener === 'function') {
        mobileNavQuery.addListener(closeNavOnDesktop);
    }
}

const askForm = document.querySelector('.bpt-ask-form');
if (askForm) {
    askForm.addEventListener('submit', function (event) {
        event.preventDefault();
    });
}

// Smooth scrolling for navigation links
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

// Contact form handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to a backend
        // For now, we'll just show a success message
        alert('Thank you for your message! We will get back to you soon.');
        
        // Reset form
        this.reset();
        
        // In production, you would do something like:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // })
        // .then(response => response.json())
        // .then(data => {
        //     alert('Message sent successfully!');
        //     this.reset();
        // })
        // .catch(error => {
        //     alert('Error sending message. Please try again.');
        // });
    });
}

// Reveal a section as soon as any part of it is visible. A ratio threshold
// leaves a section blank when it is taller than the phone screen.
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0,
    rootMargin: '0px 0px 120px 0px'
});

document.querySelectorAll('section').forEach(function (section) {
    if (section.offsetHeight > window.innerHeight) {
        return;
    }
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Header scroll effect (optional)
let lastScroll = 0;
window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    lastScroll = currentScroll;
});

// Scroll to Top Button
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
