/**
 * Osumare Real Estate Landing Page
 * Handles FAQ accordion, testimonial carousel, video preview modal, and contact form validation.
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. FAQ Accordion (Accessible ARIA state management)
     -------------------------------------------------------------------------- */
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const currentItem = trigger.closest('.faq-item');
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Collapse all sibling items for a clean single-open accordion
      faqTriggers.forEach((otherTrigger) => {
        const otherItem = otherTrigger.closest('.faq-item');
        const otherPanel = document.getElementById(otherTrigger.getAttribute('aria-controls'));
        otherTrigger.setAttribute('aria-expanded', 'false');
        otherItem.classList.remove('is-open');
        if (otherPanel) {
          otherPanel.hidden = true;
        }
      });

      if (!isExpanded) {
        trigger.setAttribute('aria-expanded', 'true');
        currentItem.classList.add('is-open');
        if (panel) {
          panel.hidden = false;
        }
      }
    });
  });

  /* --------------------------------------------------------------------------
     2. Testimonial Carousel
     -------------------------------------------------------------------------- */
  const testimonials = [
    {
      name: 'Tabish khan',
      quote:
        "Osumare's expertise in pharma marketing is unparalleled. Their strategies helped us navigate complex regulations while driving remarkable growth.",
      thumb: 'assets/testimonial-thumb.svg',
      avatar: 'assets/avatar-tabish.svg',
      videoCaption:
        '"Osumare\'s expertise in pharma marketing is unparalleled. Their strategies helped us navigate complex regulations while driving remarkable growth." — Tabish Khan',
    },
    {
      name: 'Ananya Deshmukh',
      quote:
        'Partnering with Osumare transformed our residential project launches. Our qualified property inquiries grew by 38% within the first quarter.',
      thumb: 'assets/testimonial-thumb.svg',
      avatar: 'assets/avatar-tabish.svg',
      videoCaption:
        '"Partnering with Osumare transformed our residential project launches. Our qualified property inquiries grew by 38% within the first quarter." — Ananya Deshmukh',
    },
    {
      name: 'Rohan Kulkarni',
      quote:
        'From hyper-targeted PPC campaigns to conversion-ready landing pages, Osumare delivered measurable ROI across every real estate vertical.',
      thumb: 'assets/testimonial-thumb.svg',
      avatar: 'assets/avatar-tabish.svg',
      videoCaption:
        '"From hyper-targeted PPC campaigns to conversion-ready landing pages, Osumare delivered measurable ROI across every real estate vertical." — Rohan Kulkarni',
    },
  ];

  let activeSlide = 0;

  const nameEl = document.getElementById('testimonial-name');
  const quoteEl = document.getElementById('testimonial-quote');
  const thumbEl = document.getElementById('testimonial-thumb');
  const avatarEl = document.getElementById('testimonial-avatar');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');

  function renderTestimonial(index) {
    const item = testimonials[index];
    if (!item || !nameEl || !quoteEl) return;
    nameEl.textContent = item.name;
    quoteEl.textContent = item.quote;
    if (thumbEl) {
      thumbEl.src = item.thumb;
      thumbEl.alt = `Video testimonial preview featuring ${item.name}`;
    }
    if (avatarEl) {
      avatarEl.src = item.avatar;
      avatarEl.alt = item.name;
    }
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      activeSlide = (activeSlide - 1 + testimonials.length) % testimonials.length;
      renderTestimonial(activeSlide);
    });

    nextBtn.addEventListener('click', () => {
      activeSlide = (activeSlide + 1) % testimonials.length;
      renderTestimonial(activeSlide);
    });
  }

  /* --------------------------------------------------------------------------
     3. Accessible Testimonial Modal
     -------------------------------------------------------------------------- */
  const playBtn = document.getElementById('play-testimonial-btn');
  const modal = document.getElementById('video-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalTitle = document.getElementById('modal-title');
  const modalCaption = modal ? modal.querySelector('.video-caption') : null;
  let lastFocusedElement = null;

  function openModal() {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    const current = testimonials[activeSlide];
    if (modalTitle) {
      modalTitle.textContent = `Client Testimonial — ${current.name}`;
    }
    if (modalCaption) {
      modalCaption.textContent = current.videoCaption;
    }
    modal.hidden = false;
    closeModalBtn?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  playBtn?.addEventListener('click', openModal);
  closeModalBtn?.addEventListener('click', closeModal);

  modal?.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  /* --------------------------------------------------------------------------
     4. Contact Form Validation
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');

  const validators = {
    name: (val) => (val.trim().length >= 2 ? '' : 'Please enter your full name.'),
    phone: (val) =>
      /^[+\d\s()-]{7,20}$/.test(val.trim()) ? '' : 'Please enter a valid phone number.',
    email: (val) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? '' : 'Please enter a valid email address.',
    message: (val) =>
      val.trim().length >= 10 ? '' : 'Please include a short message (at least 10 characters).',
  };

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let hasErrors = false;

      Object.keys(validators).forEach((fieldName) => {
        const input = contactForm.elements[fieldName];
        const errorEl = document.getElementById(`${fieldName}-error`);
        if (!input || !errorEl) return;

        const errorMsg = validators[fieldName](input.value);
        errorEl.textContent = errorMsg;
        input.setAttribute('aria-invalid', errorMsg ? 'true' : 'false');
        if (errorMsg) {
          hasErrors = true;
        }
      });

      if (statusEl) {
        statusEl.classList.remove('is-success', 'is-error');
        if (hasErrors) {
          statusEl.textContent = 'Please correct the highlighted fields above.';
          statusEl.classList.add('is-error');
        } else {
          statusEl.textContent =
            'Thank you! Our digital marketing experts will get back to you shortly.';
          statusEl.classList.add('is-success');
          contactForm.reset();
        }
      }
    });
  }
})();
