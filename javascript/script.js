// ====== Animate Hero Section ======
const heroContent = document.querySelector('.hero-content');
const heroImage = document.querySelector('.hero-image-container img');

window.addEventListener('load', () => {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    heroImage.style.opacity = '0';
    heroImage.style.transform = 'translateY(30px)';

    setTimeout(() => {
        heroContent.style.transition = 'all 1s ease';
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';

        heroImage.style.transition = 'all 1s ease';
        heroImage.style.opacity = '1';
        heroImage.style.transform = 'translateY(0)';
    }, 500);
});
// Select all fade-in sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.fade-in-section');

    sections.forEach((section, index) => {
        setTimeout(() => {
            section.classList.add('visible');
        }, index * 500); // 300ms delay between each section
    });
});

// === FORM VALIDATION & ANIMATIONS ===
const form = document.querySelector('form');

if(form){
// === FADE-IN SECTIONS ===
const sections = document.querySelectorAll('.fade-in-section');
sections.forEach((section, index) => {
    setTimeout(() => {
        section.classList.add('visible');
    }, index * 300);
});

// === FORM VALIDATION & ANIMATIONS ===
const form = document.querySelector('form');

if(form){
    form.addEventListener('submit', function(e){
        e.preventDefault(); // prevent actual submit
        let valid = true;

        // Name Validation
        const name = form.querySelector('input[name="name"]');
        if(!name.value.trim() || !/^[a-zA-Z\s]+$/.test(name.value)){
            valid = false;
            name.style.borderColor = 'red';
            alert('Name is required and must contain letters only!');
        } else {
            name.style.borderColor = '#9C6644';
        }

        // Email Validation
        const email = form.querySelector('input[name="email"]');
        if(!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){
            valid = false;
            email.style.borderColor = 'red';
            alert('Please enter a valid email!');
        } else {
            email.style.borderColor = '#9C6644';
        }

        // Password Validation
        const password = form.querySelector('input[name="password"]');
        if(!password.value.trim() || password.value.length < 6){
            valid = false;
            password.style.borderColor = 'red';
            alert('Password must be at least 6 characters!');
        } else {
            password.style.borderColor = '#9C6644';
        }

        // Message Validation
        const message = form.querySelector('textarea[name="message"]');
        if(message && !message.value.trim()){
            valid = false;
            message.style.borderColor = 'red';
            alert('Message cannot be empty!');
        } else if(message){
            message.style.borderColor = '#9C6644';
        }

        // Phone Validation (optional)
        const phone = form.querySelector('input[name="phone"]');
        if(phone && phone.value.trim() && !/^\d+$/.test(phone.value)){
            valid = false;
            phone.style.borderColor = 'red';
            alert('Phone must contain numbers only!');
        } else if(phone){
            phone.style.borderColor = '#9C6644';
        }

        // Checkbox/Agreement (if exists)
        const agree = form.querySelector('input[type="checkbox"]');
        if(agree && !agree.checked){
            valid = false;
            alert('You must agree to continue!');
        }

        if(valid){
            // Animate submit button
            const submitBtn = form.querySelector('input[type="submit"]');
            submitBtn.style.transform = 'scale(1.1)';
            submitBtn.style.backgroundColor = '#DDB892';
            setTimeout(() => {
                submitBtn.style.transform = 'scale(1)';
                submitBtn.style.backgroundColor = '#9C6644';
            }, 200);

            alert('Form submitted successfully! 💌');
            form.reset();
        }
    });

    // === Input Focus Animation ===
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.boxShadow = '0 0 8px rgba(156,102,68,0.5)';
        });
        input.addEventListener('blur', () => {
            input.style.boxShadow = 'none';
        });
    });
}

    // === Input Focus Animation ===
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.boxShadow = '0 0 8px rgba(156,102,68,0.5)';
        });
        input.addEventListener('blur', () => {
            input.style.boxShadow = 'none';
        });
    });
}

// ====== Background Image Slider (changes every 3 sec) ======


setInterval(() => {
    document.body.style.backgroundImage = `url(${backgrounds[bgIndex]})`;
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
    bgIndex = (bgIndex + 1) % backgrounds.length;
}, 3000);

// ====== Scroll Animation for Sections ======
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < triggerBottom) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
            section.style.transition = 'all 1s ease';
        } else {
            section.style.opacity = '0';
            section.style.transform = 'translateY(50px)';
        }
    });
});

// ====== Skills Hover Effect ======
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
        card.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
        card.style.transition = 'all 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
        card.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
    });
});

// ====== Form Validation & Animation ======
const contactForm = document.querySelector('#contact-form-section form');
if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = contactForm.querySelector('input[name="name"]');
        const email = contactForm.querySelector('input[name="email"]');
        const message = contactForm.querySelector('textarea[name="message"]');
        let valid = true;

        // Name validation
        if (name.value.trim() === '') {
            name.style.borderColor = 'red';
            valid = false;
        } else {
            name.style.borderColor = '#9C6644';
        }

        // Email validation
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.value.match(emailPattern)) {
            email.style.borderColor = 'red';
            valid = false;
        } else {
            email.style.borderColor = '#9C6644';
        }

        // Message validation
        if (message.value.trim() === '') {
            message.style.borderColor = 'red';
            valid = false;
        } else {
            message.style.borderColor = '#9C6644';
        }

        if (valid) {
            contactForm.reset();
            alert('Thank you! Your message has been sent ✨');
        } else {
            alert('Please fill in all required fields correctly 😅');
        }
    });
}

// ====== Projects Card Hover Animation ======
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px) scale(1.02)';
        card.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
        card.style.transition = 'all 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
    });
});
