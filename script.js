/* ==========================================================================
   Sumit Shankar Gambhire - Portfolio Figma Theme Script
   Typewriter, Skill Filtering, Modal Popups, and Contact Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --- 1. Typewriter Effect --- */
  const typedTarget = document.getElementById('typed-target');
  const phrases = [
    'Java & OOP Architecture',
    'Data Structures & Algorithms',
    'VPKBIET Baramati (9.02 CGPA)',
    'DBMS & Backend Fundamentals'
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function typeEffect() {
    if (!typedTarget) return;
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      typedTarget.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      typeSpeed = 40;
    } else {
      typedTarget.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      typeSpeed = 90;
    }

    if (!isDeleting && charIdx === currentPhrase.length) {
      typeSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
  }

  typeEffect();

  /* --- 2. Mobile Menu Toggle --- */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  /* --- 3. Active Link Highlight on Scroll --- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  /* --- 4. Skill Filtering & Progress Animation --- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Animate progress bars when visible
  const skillBars = document.querySelectorAll('.skill-progress-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progress = entry.target.getAttribute('data-progress');
        entry.target.style.width = progress;
      }
    });
  }, { threshold: 0.2 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  /* --- 5. Modal System --- */
  const certCards = document.querySelectorAll('.cert-card');
  const projectSnippetBtns = document.querySelectorAll('.code-snippet-btn');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalTitle = document.getElementById('modal-title');
  const modalMeta = document.getElementById('modal-meta');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalActionBtn = document.getElementById('modal-action-btn');

  certCards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.getAttribute('data-cert-title');
      const issuer = card.getAttribute('data-issuer');
      const date = card.getAttribute('data-date');
      const details = card.getAttribute('data-details');

      modalTitle.textContent = title;
      modalMeta.textContent = `${issuer} • Verified Credential (${date})`;
      modalBody.textContent = details;

      modalOverlay.classList.add('active');
    });
  });

  const projectDetailsMap = {
    'JavaBank': {
      title: 'Java Banking & OOP Architecture',
      meta: 'Java 17 • Encapsulation • Inheritance • Polymorphism',
      body: 'Features a modular class hierarchy (BankAccount -> SavingsAccount / CurrentAccount), strict balance encapsulation, custom BankingException handling, and polymorphic transactions.'
    },
    'DSA': {
      title: 'DSA Preparation & Problem Solving',
      meta: 'Java & C • Data Structures & Algorithms',
      body: 'Curated implementations covering Array Manipulations, Two Pointers, Linked Lists, Stacks, Queues, Binary Search, and Sorting algorithm logic.'
    }
  };

  projectSnippetBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projKey = btn.getAttribute('data-project');
      const info = projectDetailsMap[projKey];
      if (info) {
        modalTitle.textContent = info.title;
        modalMeta.textContent = info.meta;
        modalBody.textContent = info.body;
        modalOverlay.classList.add('active');
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalActionBtn) modalActionBtn.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
  }

  /* --- 6. Contact Form Submission --- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();

      if (!name || !email || !subject) {
        showToast('Please fill out all required fields.', 'error');
        return;
      }

      showToast(`Thank you, ${name}! Your message has been received.`, 'success');
      contactForm.reset();
    });
  }

  function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-check-circle" style="color: var(--accent-orange);"></i> <span>${message}</span>`;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

});
