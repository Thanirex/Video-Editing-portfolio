// Initialize EmailJS
(function() {
    emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
})();

// Blob animation is now handled entirely by CSS keyframes
// No JavaScript needed - the animation is defined in style.css

// Inverted Cursor Effect for Hero Section
(function() {
    const cursor = document.getElementById('inverted-cursor');
    const hero = document.querySelector('.hero');
    
    if (!cursor || !hero) return;
    
    // Disable on touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
        cursor.style.display = 'none';
        hero.style.cursor = 'auto';
        return;
    }
    
    let requestRef = null;
    let previousPos = { x: -30, y: -30 }; // Start centered off-screen
    let currentPos = { x: -30, y: -30 };
    let visible = false;
    const size = 60;
    const halfSize = size / 2;
    
    // Smooth animation loop
    function animate() {
        const targetX = currentPos.x - halfSize;
        const targetY = currentPos.y - halfSize;
        
        const deltaX = (targetX - previousPos.x) * 0.2;
        const deltaY = (targetY - previousPos.y) * 0.2;
        
        previousPos.x += deltaX;
        previousPos.y += deltaY;
        
        cursor.style.transform = `translate(${previousPos.x}px, ${previousPos.y}px)`;
        
        requestRef = requestAnimationFrame(animate);
    }
    
    // Handle mouse movement
    function handleMouseMove(e) {
        visible = true;
        currentPos.x = e.clientX;
        currentPos.y = e.clientY;
        cursor.style.opacity = '1';
    }
    
    // Handle mouse enter/leave
    function handleMouseEnter() {
        visible = true;
        cursor.style.opacity = '1';
    }
    
    function handleMouseLeave() {
        visible = false;
        cursor.style.opacity = '0';
    }
    
    // Only activate in hero section
    hero.addEventListener('mousemove', handleMouseMove);
    hero.addEventListener('mouseenter', handleMouseEnter);
    hero.addEventListener('mouseleave', handleMouseLeave);
    
    // Start animation loop
    requestRef = requestAnimationFrame(animate);
    
    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        if (requestRef) cancelAnimationFrame(requestRef);
        hero.removeEventListener('mousemove', handleMouseMove);
        hero.removeEventListener('mouseenter', handleMouseEnter);
        hero.removeEventListener('mouseleave', handleMouseLeave);
    });
})();

// Particle System - Optimized
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 20; // Reduced from 50 for better performance

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 2 + 1}px;
            height: ${Math.random() * 2 + 1}px;
            background: rgba(115, 44, 44, ${Math.random() * 0.4 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float-particle ${Math.random() * 15 + 15}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
            will-change: transform;
        `;
        particlesContainer.appendChild(particle);
    }
}

// Add particle animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes float-particle {
        0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize particles
createParticles();

// GSAP Animations - Optimized
gsap.registerPlugin(ScrollTrigger);

// Fade in sections on scroll - Optimized (disabled to ensure visibility)
gsap.utils.toArray('section').forEach(section => {
    // Set sections to be immediately visible
    section.style.opacity = '1';
    section.style.visibility = 'visible';
    
    // Optional: subtle animation without opacity change
    gsap.from(section, {
        y: 30,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true
        }
    });
});

// Animate skill items (opacity removed for visibility)
gsap.from('.skill-item', {
    scrollTrigger: {
        trigger: '.skills-grid',
        start: 'top 80%',
        toggleActions: 'play none none none',
        once: true
    },
    y: 30,
    stagger: 0.2,
    duration: 0.6,
    ease: 'power2.out'
});

// Animate video cards - Optimized (opacity removed for visibility)
gsap.from('.video-card', {
    scrollTrigger: {
        trigger: '.video-grid',
        start: 'top 85%',
        toggleActions: 'play none none none',
        once: true
    },
    y: 20,
    stagger: 0.1,
    duration: 0.5,
    ease: 'power2.out'
});

// Ensure all video cards are immediately visible
document.querySelectorAll('.video-card').forEach(card => {
    card.style.opacity = '1';
    card.style.visibility = 'visible';
});

// Animate social cards (opacity removed for visibility)
gsap.from('.social-card', {
    scrollTrigger: {
        trigger: '.social-grid',
        start: 'top 80%',
        toggleActions: 'play none none none',
        once: true
    },
    x: -30,
    stagger: 0.1,
    duration: 0.6,
    ease: 'power2.out'
});

// Ensure all social cards are immediately visible
document.querySelectorAll('.social-card').forEach(card => {
    card.style.opacity = '1';
    card.style.visibility = 'visible';
});

// Parallax effect for hero section - Optimized with throttling
let lastScrollTop = 0;
let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
}, { passive: true });

// Smooth scroll for navigation links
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

// Active navigation link on scroll - Optimized with throttling
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');
let navTicking = false;

function updateActiveNav() {
    let current = '';
    const scrollPos = window.pageYOffset + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
    navTicking = false;
}

window.addEventListener('scroll', () => {
    if (!navTicking) {
        window.requestAnimationFrame(updateActiveNav);
        navTicking = true;
    }
}, { passive: true });

// Contact Form with EmailJS
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Show loading state
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="btn-text">SENDING...</span><span class="btn-japanese">送信中</span>';
    submitBtn.disabled = true;

    // Send email using EmailJS
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            formStatus.textContent = 'Message sent successfully! I\'ll get back to you soon.';
            formStatus.className = 'form-status success august-font';
            contactForm.reset();

            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Hide success message after 5 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        }, function(error) {
            console.log('FAILED...', error);
            formStatus.textContent = 'Failed to send message. Please try again or email me directly.';
            formStatus.className = 'form-status error august-font';

            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Hide error message after 5 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        });
});

// Add glassmorphism hover effect to cards - Optimized with throttling
const glassCards = document.querySelectorAll('.glass-card');
let hoverTicking = false;

glassCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        if (!hoverTicking) {
            requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
                hoverTicking = false;
            });
            hoverTicking = true;
        }
    }, { passive: true });
});

// Cursor trail effect - Removed for better performance
// This was causing lag, removed to improve overall performance

// Intersection Observer removed to prevent videos from fading
// Videos will be fully visible without fade-in animation

// Add typing effect to hero tagline
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Wait for page load then start typing effect
window.addEventListener('load', () => {
    const tagline = document.querySelector('.hero-tagline');
    const originalText = tagline.textContent;
    setTimeout(() => {
        typeWriter(tagline, originalText, 100);
    }, 1000);
});

// Optimize YouTube video loading and ensure visibility
function optimizeYouTubeVideos() {
    const videoWrappers = document.querySelectorAll('.video-wrapper');
    
    videoWrappers.forEach(wrapper => {
        const iframe = wrapper.querySelector('iframe');
        if (iframe) {
            // Ensure iframe is visible and properly loaded
            iframe.setAttribute('loading', 'lazy');
            iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
            
            // Force visibility immediately - no fade in
            wrapper.style.opacity = '1';
            wrapper.style.visibility = 'visible';
            wrapper.style.transition = 'none';
            
            // Force visibility on iframe
            iframe.style.opacity = '1';
            iframe.style.visibility = 'visible';
            iframe.style.display = 'block';
            
            // Ensure wrapper is visible
            wrapper.style.display = 'block';
        }
    });
}

// Load Instagram thumbnails using embed iframe
function loadInstagramThumbnails() {
    const reelCards = document.querySelectorAll('.reel-card[data-reel-id]');
    
    reelCards.forEach(card => {
        const reelId = card.getAttribute('data-reel-id');
        const reelUrl = card.getAttribute('data-reel-url') || card.href;
        const thumbnail = card.querySelector('.reel-thumbnail');
        const placeholder = thumbnail.querySelector('.reel-placeholder');
        
        if (thumbnail && reelUrl) {
            // Use Instagram embed iframe to show thumbnail/preview
            const embedUrl = `https://www.instagram.com/p/${reelId}/embed/captioned/`;
            
            // Create iframe for Instagram embed
            const iframe = document.createElement('iframe');
            iframe.src = embedUrl;
            iframe.style.width = '100%';
            iframe.style.height = '100%';
            iframe.style.border = 'none';
            iframe.style.borderRadius = '15px';
            iframe.setAttribute('scrolling', 'no');
            iframe.setAttribute('allowtransparency', 'true');
            iframe.setAttribute('allow', 'encrypted-media');
            
            // Remove placeholder and add iframe
            if (placeholder) {
                placeholder.style.display = 'none';
            }
            thumbnail.appendChild(iframe);
            
            // Fallback: If iframe fails to load, try to get thumbnail via proxy
            iframe.onerror = function() {
                // Try alternative embed URL
                iframe.src = `https://www.instagram.com/p/${reelId}/embed/`;
            };
        }
    });
}

// Initialize video optimization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        optimizeYouTubeVideos();
        loadInstagramThumbnails();
    });
} else {
    optimizeYouTubeVideos();
    loadInstagramThumbnails();
}

// Add cinematic grain effect - Optimized (reduced frequency)
function addGrainEffect() {
    // Only add grain on high-end devices or disable for better performance
    if (window.innerWidth > 768 && navigator.hardwareConcurrency > 4) {
        const canvas = document.createElement('canvas');
        canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 9998;
            opacity: 0.03;
            mix-blend-mode: overlay;
        `;
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let frameCount = 0;
        
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas, { passive: true });

        function drawGrain() {
            // Only update every 3rd frame for better performance
            if (frameCount % 3 === 0) {
                const imageData = ctx.createImageData(canvas.width, canvas.height);
                const buffer = new Uint32Array(imageData.data.buffer);
                const len = buffer.length;
                const step = Math.max(1, Math.floor(len / 10000)); // Sample fewer pixels

                for (let i = 0; i < len; i += step) {
                    if (Math.random() < 0.4) {
                        buffer[i] = 0xffffffff;
                    }
                }

                ctx.putImageData(imageData, 0, 0);
            }
            frameCount++;
            requestAnimationFrame(drawGrain);
        }

        drawGrain();
    }
}

// Only add grain effect after page load
window.addEventListener('load', () => {
    setTimeout(addGrainEffect, 1000);
});

// Console message
console.log('%c🎬 Thanirex Portfolio', 'color: #E63946; font-size: 24px; font-weight: bold;');
console.log('%c Film it. feel it. edit it.', 'color: #FFD700; font-size: 14px; font-style: italic;');
console.log('%c サニレックス', 'color: #FF6B6B; font-size: 12px;');
