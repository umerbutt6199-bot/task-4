// navbar scroll state — switch from transparent to solid once we leave the hero area
const navbar = document.getElementById('navbar');

function updateNavbarOnScroll() {
  if (window.scrollY > 40) {
    navbar.classList.add('is-scrolled');
  } else {
    navbar.classList.remove('is-scrolled');
  }
}

window.addEventListener('scroll', updateNavbarOnScroll);
updateNavbarOnScroll();

// mobile menu toggle
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');

navToggle.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// close the mobile menu once a link is tapped
primaryNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navbar.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// ===== Contact page: form validation =====
// (guarded — this block only runs on contact.html, where #contactForm exists)
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  const fields = {
    name: {
      input: document.getElementById('cf-name'),
      error: document.getElementById('err-name'),
      validate: (value) => {
        if (value.trim() === '') return 'Please enter your name.';
        if (value.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      }
    },
    email: {
      input: document.getElementById('cf-email'),
      error: document.getElementById('err-email'),
      validate: (value) => {
        const trimmed = value.trim();
        if (trimmed === '') return 'Please enter your email address.';
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(trimmed)) return 'Please enter a valid email address.';
        return '';
      }
    },
    subject: {
      input: document.getElementById('cf-subject'),
      error: document.getElementById('err-subject'),
      validate: (value) => {
        if (value.trim() === '') return 'Please enter a subject.';
        return '';
      }
    },
    message: {
      input: document.getElementById('cf-message'),
      error: document.getElementById('err-message'),
      validate: (value) => {
        if (value.trim() === '') return 'Please enter a message.';
        if (value.trim().length < 10) return 'Message should be at least 10 characters.';
        return '';
      }
    }
  };

  const formStatus = document.getElementById('formStatus');

  function showFieldError(field, message) {
    const wrapper = field.input.closest('.form-field');
    field.error.textContent = message;
    if (message) {
      wrapper.classList.add('is-invalid');
      field.input.setAttribute('aria-invalid', 'true');
    } else {
      wrapper.classList.remove('is-invalid');
      field.input.removeAttribute('aria-invalid');
    }
  }

  function validateField(key) {
    const field = fields[key];
    const message = field.validate(field.input.value);
    showFieldError(field, message);
    return message === '';
  }

  // live validation as the user types/leaves a field
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    field.input.addEventListener('blur', () => validateField(key));
    field.input.addEventListener('input', () => {
      if (field.input.closest('.form-field').classList.contains('is-invalid')) {
        validateField(key);
      }
    });
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let isFormValid = true;
    Object.keys(fields).forEach((key) => {
      const valid = validateField(key);
      if (!valid) isFormValid = false;
    });

    formStatus.classList.remove('is-success', 'is-error');

    if (!isFormValid) {
      formStatus.hidden = false;
      formStatus.textContent = 'Please fix the errors above and try again.';
      formStatus.classList.add('is-error');
      const firstInvalid = contactForm.querySelector('.form-field.is-invalid input, .form-field.is-invalid textarea');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // No backend wired up — simulate a successful submission.
    formStatus.hidden = false;
    formStatus.textContent = "Thanks for reaching out! We'll get back to you within one business day.";
    formStatus.classList.add('is-success');
    contactForm.reset();
    Object.keys(fields).forEach((key) => showFieldError(fields[key], ''));
  });
}
// ===== Menu page: search + category filtering =====
// (guarded — this block only runs on menu.html, where #menuGrid exists)
const menuGrid = document.getElementById('menuGrid');

if (menuGrid) {
  const searchInput = document.getElementById('menuSearch');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const menuCards = Array.from(menuGrid.querySelectorAll('.food-card'));
  const emptyState = document.getElementById('menuEmpty');

  let activeCategory = 'all';

  function applyMenuFilters() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    menuCards.forEach((card) => {
      const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
      const haystack = `${card.dataset.name} ${card.dataset.description}`.toLowerCase();
      const matchesSearch = query === '' || haystack.includes(query);
      const isVisible = matchesCategory && matchesSearch;

      card.style.display = isVisible ? '' : 'none';
      if (isVisible) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount !== 0;
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('is-active');
      button.setAttribute('aria-pressed', 'true');
      activeCategory = button.dataset.category;
      applyMenuFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyMenuFilters);
  }

  applyMenuFilters();
}
