// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Typing Effect
const typingTexts = [
    'AI & Data Science Enthusiast',
    'Full Stack Developer',
    'Web Developer',
    'Problem Solver'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.querySelector('.typing-text');

function typeText() {
    const currentText = typingTexts[textIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeText, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;
        setTimeout(typeText, 500);
    } else {
        const speed = isDeleting ? 50 : 100;
        setTimeout(typeText, speed);
    }
}

// Start typing effect
typeText();

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Animate Skill Bars on Scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target;
            const width = progressBar.getAttribute('data-width');
            progressBar.style.width = width + '%';
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-progress').forEach(bar => {
    skillObserver.observe(bar);
});

// Animate Stats on Scroll
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target;
            const targetValue = parseInt(statNumber.textContent.replace(/\D/g, ''));
            const suffix = statNumber.textContent.replace(/\d/g, '');
            let currentValue = 0;
            const increment = targetValue / 50;
            const duration = 2000;
            const stepTime = duration / 50;

            const counter = setInterval(() => {
                currentValue += increment;
                if (currentValue >= targetValue) {
                    statNumber.textContent = targetValue + suffix;
                    clearInterval(counter);
                } else {
                    statNumber.textContent = Math.floor(currentValue) + suffix;
                }
            }, stepTime);

            statsObserver.unobserve(statNumber);
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-number').forEach(stat => {
    statsObserver.observe(stat);
});

// Enhanced Fade in Animation on Scroll
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('revealed');
            }, index * 100);
            fadeObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Apply fade animation to various elements
document.querySelectorAll('.timeline-item, .project-card, .skill-category, .cert-card, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    fadeObserver.observe(el);
});

// Animate section titles on scroll
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.section-title').forEach(title => {
    sectionObserver.observe(title);
});

// Contact Form Submission using Formspree
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const submitBtn = document.getElementById('submit-btn');
const submitText = document.getElementById('submit-text');
const submitLoader = document.getElementById('submit-loader');

const FORMSPREE_ID = 'mkgdvree';

if (FORMSPREE_ID !== 'YOUR_FORMSPREE_ID') {
    contactForm.action = `https://formspree.io/f/${FORMSPREE_ID}`;
    contactForm.method = 'POST';
}
// IMPORTANT: Replace 'YOUR_FORMSPREE_ID' with your actual Formspree form ID
// Get it from: https://formspree.io/ - It looks like: xyz123abc
// Your form action will be: https://formspree.io/f/xyz123abc
// (No need to redeclare FORMSPREE_ID; already declared above)

// Set form action if Formspree ID is provided
if (FORMSPREE_ID !== 'YOUR_FORMSPREE_ID') {
    contactForm.action = `https://formspree.io/f/${FORMSPREE_ID}`;
    contactForm.method = 'POST';
}

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Show loading state
    submitText.style.display = 'none';
    submitLoader.style.display = 'inline';
    submitBtn.disabled = true;
    formMessage.style.display = 'none';
    
    // Check if Formspree is configured
    if (FORMSPREE_ID === 'YOUR_FORMSPREE_ID') {
        // Fallback: Use mailto link
        const name = contactForm.querySelector('[name="user_name"]').value;
        const email = contactForm.querySelector('[name="user_email"]').value;
        const subject = contactForm.querySelector('[name="subject"]').value;
        const message = contactForm.querySelector('[name="message"]').value;
        
        const mailtoLink = `mailto:banuprakash2531@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        
        // Show instruction
        formMessage.style.display = 'block';
        formMessage.style.background = 'linear-gradient(135deg, #4facfe, #667eea)';
        formMessage.style.color = 'white';
        formMessage.innerHTML = '<i class="fas fa-info-circle"></i> Opening your email client... If it doesn\'t open, <a href="mailto:banuprakash2531@gmail.com" style="color: white; text-decoration: underline;">click here</a> to email directly.';
        
        window.location.href = mailtoLink;
        contactForm.reset();
        
        setTimeout(() => {
            formMessage.style.display = 'none';
            submitText.style.display = 'inline';
            submitLoader.style.display = 'none';
            submitBtn.disabled = false;
        }, 3000);
        return;
    }
    
    // Submit to Formspree
    try {
        const formData = new FormData(contactForm);
        
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            // Success message
            formMessage.style.display = 'block';
            formMessage.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
            formMessage.style.color = 'white';
            formMessage.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully. I will get back to you soon.';
            
            // Reset form
            contactForm.reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        } else {
            throw new Error('Form submission failed');
        }
        
    } catch (error) {
        // Error message
        formMessage.style.display = 'block';
        formMessage.style.background = 'linear-gradient(135deg, #fa709a, #fee140)';
        formMessage.style.color = 'white';
        formMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Oops! Something went wrong. Please <a href="mailto:banuprakash2531@gmail.com" style="color: white; text-decoration: underline;">email me directly</a>.';
        console.error('Form Error:', error);
    } finally {
        // Reset button state
        submitText.style.display = 'inline';
        submitLoader.style.display = 'none';
        submitBtn.disabled = false;
    }
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
});

// Add active class styling in CSS (optional)
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color);
    }
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

