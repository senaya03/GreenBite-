// Common JavaScript functions

// Hamburger menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking on a link (mobile)
        navLinks.addEventListener('click', function(e) {
            if (e.target.tagName === 'A' && window.innerWidth <= 768) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
});

// Auto-rotating hero slogans
const slogans = [
    "Eat Healthy, Live Well",
    "Balance Your Body and Mind",
    "Fuel Your Fitness Journey",
    "Nourish Your Soul"
];

let sloganIndex = 0;
const heroSlogan = document.getElementById('hero-slogan');

if (heroSlogan) {
    setInterval(() => {
        sloganIndex = (sloganIndex + 1) % slogans.length;
        heroSlogan.textContent = slogans[sloganIndex];
    }, 3000);
}

// Daily health tips based on date
const tips = [
    "Drink at least 8 glasses of water today!",
    "Take a 10-minute walk to boost your energy.",
    "Include colorful vegetables in your meals.",
    "Practice deep breathing for stress relief.",
    "Get 7-8 hours of quality sleep tonight.",
    "Try a new healthy recipe today.",
    "Stretch for 5 minutes to improve flexibility."
];

const dailyTip = document.getElementById('daily-tip');

if (dailyTip) {
    const today = new Date();
    const tipIndex = today.getDate() % tips.length;
    dailyTip.textContent = tips[tipIndex];
}

// Newsletter subscription with localStorage
const newsletterForm = document.getElementById('newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        localStorage.setItem('newsletterEmail', email);
        alert('Thank you for subscribing!');
        this.reset();
    });
}

// Reusable function for form validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = 'red';
            isValid = false;
        } else {
            input.style.borderColor = '#ccc';
        }
    });

    return isValid;
}

// Reusable function for localStorage
function saveToLocalStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getFromLocalStorage(key) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});