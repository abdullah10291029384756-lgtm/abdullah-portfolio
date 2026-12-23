// ============================================
// 1. THEME TOGGLE (Dark / Light)
// ============================================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ============================================
// 2. MOBILE MENU (Hamburger)
// ============================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('open');
});

// Close menu on link click (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  });
});

// ============================================
// 3. NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// ============================================
// 4. ACTIVE NAV LINK ON SCROLL (Scroll Spy)
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const scrollSpyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(section => scrollSpyObserver.observe(section));

// ============================================
// 5. REVEAL ON SCROLL (IntersectionObserver)
// ============================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger effect
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(el => revealObserver.observe(el));

// ============================================
// 6. TYPEWRITER EFFECT
// ============================================
const typewriter = document.getElementById('typewriter');
const phrases = [
  'Frontend Developer',
  'React Enthusiast',
  'UI Craftsman',
  'Problem Solver'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typewriter.textContent = currentPhrase.substring(0, charIndex);

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentPhrase.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }

  setTimeout(typeLoop, speed);
}

typeLoop();

// ============================================
// 7. CONTACT FORM VALIDATION
// ============================================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

const fields = {
  name: {
    el: document.getElementById('name'),
    error: document.getElementById('nameError'),
    validate: (v) => {
      if (!v.trim()) return 'Name is required';
      if (v.trim().length < 2) return 'Name is too short';
      return '';
    }
  },
  email: {
    el: document.getElementById('email'),
    error: document.getElementById('emailError'),
    validate: (v) => {
      if (!v.trim()) return 'Email is required';
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(v.trim())) return 'Please enter a valid email';
      return '';
    }
  },
  message: {
    el: document.getElementById('message'),
    error: document.getElementById('messageError'),
    validate: (v) => {
      if (!v.trim()) return 'Message is required';
      if (v.trim().length < 10) return 'Message must be at least 10 characters';
      return '';
    }
  }
};

// Validate a single field
function validateField(field) {
  const value = field.el.value;
  const error = field.validate(value);
  field.error.textContent = error;
  field.el.classList.toggle('error', !!error);
  return !error;
}

// Live validation on blur
Object.values(fields).forEach(field => {
  field.el.addEventListener('blur', () => validateField(field));
  field.el.addEventListener('input', () => {
    if (field.el.classList.contains('error')) {
      validateField(field);
    }
  });
});

// ============================================
// 8. FORM SUBMIT → Formspree
// ============================================
contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // 1. تحقق من الحقول
  const isValid = Object.values(fields)
    .map(validateField)
    .every(Boolean);

  if (!isValid) return;

  // 2. ابعت للـ Formspree
  const formData = new FormData(contactForm);

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      formSuccess.textContent = '✅ Message sent! I\'ll reply soon.';
      formSuccess.style.color = '#10b981';
      formSuccess.classList.add('show');
      contactForm.reset();

      setTimeout(() => {
        formSuccess.classList.remove('show');
      }, 5000);
    } else {
      formSuccess.textContent = '❌ Something went wrong. Please try again.';
      formSuccess.style.color = '#ef4444';
      formSuccess.classList.add('show');
    }
  } catch (error) {
    formSuccess.textContent = '❌ Network error. Check your connection.';
    formSuccess.style.color = '#ef4444';
    formSuccess.classList.add('show');
  }
});

// ============================================
// 9. SMOOTH SCROLL (fallback for old browsers)
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#' || targetId === '#home' && !document.querySelector(targetId)) return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});