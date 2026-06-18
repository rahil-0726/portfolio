document.addEventListener('DOMContentLoaded', () => {
  // --- TYPEWRITER ANIMATION ---
  const words = ["Full-Stack Solutions", "Interactive APIs", "Clean Architectures", "Premium Experiences"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typewriterElement = document.getElementById('typewriter');

  function type() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      // Deleting text
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // Typing text
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = 100;
    if (isDeleting) {
      typeSpeed /= 2; // Delete twice as fast
    }

    // If word is completely typed
    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2000; // Pause at the end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length; // Move to next word
      typeSpeed = 500; // Pause before starting typing next word
    }

    setTimeout(type, typeSpeed);
  }

  // Start the typewriter loop
  if (typewriterElement) {
    type();
  }

  // --- MOBILE NAVIGATION MENU ---
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.className = 'fas fa-xmark';
      } else {
        icon.className = 'fas fa-bars';
      }
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.querySelector('i').className = 'fas fa-bars';
      });
    });
  }

  // --- NAVBAR SCROLL EFFECT & ACTIVE SECTION SCROLL SPY ---
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    // 1. Navbar glass transition on scroll
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // 2. Scroll Spy: Highlight active nav link
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 150) {
        currentSection = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${currentSection}`) {
        item.classList.add('active');
      }
    });
  });

  // --- CONTACT FORM SUBMISSION VIA FORMSUBMIT AJAX ---
  const contactForm = document.getElementById('contactForm');
  const btnSubmit = document.getElementById('btnSubmit');
  const toast = document.getElementById('toast');

  if (contactForm && toast && btnSubmit) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Show Sending state
      const originalBtnText = btnSubmit.innerHTML;
      btnSubmit.disabled = true;
      btnSubmit.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin" style="margin-left: 0.4rem;"></i>';

      // Gather Form Data
      const formData = new FormData(contactForm);
      const data = {};
      formData.forEach((value, key) => {
        data[key] = value;
      });

      // Send Request to FormSubmit via Fetch API
      fetch(contactForm.action || 'https://formsubmit.co/ajax/rahilbhavsar0@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      })
      .then(response => response.json())
      .then(resData => {
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = originalBtnText;

        if (resData.success === 'true' || resData.success === true) {
          // Success Toast
          toast.textContent = 'Message sent successfully! ✨';
          toast.style.backgroundColor = 'var(--accent-cyan)';
          toast.classList.add('show');
          contactForm.reset();
        } else {
          // Error Toast
          toast.textContent = 'Failed to send message. Please try again.';
          toast.style.backgroundColor = 'var(--accent-pink)';
          toast.classList.add('show');
        }

        setTimeout(() => {
          toast.classList.remove('show');
        }, 4000);
      })
      .catch(error => {
        console.error('FormSubmit Error:', error);
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = originalBtnText;
        
        toast.textContent = 'Error sending message. Please try again.';
        toast.style.backgroundColor = 'var(--accent-pink)';
        toast.classList.add('show');

        setTimeout(() => {
          toast.classList.remove('show');
        }, 4000);
      });
    });
  }

  // --- PROJECT FILTERING LOGIC ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons and add to clicked
      filterButtons.forEach(button => button.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        // Remove animation class first
        card.classList.remove('show-anim');
        
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.classList.remove('hide');
          // Trigger reflow to restart CSS keyframe animation
          void card.offsetWidth;
          card.classList.add('show-anim');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // --- PROJECT DETAILS DATA ---
  const projectsData = {
    'do-daily': {
      title: 'DO DAILY - Task Manager',
      tags: ['Flask', 'SQLAlchemy', 'PostgreSQL', 'JWT', 'Bcrypt'],
      image: 'assets/do_daily_preview.png',
      description: 'A comprehensive task and productivity management system built with Python and Flask. Designed to streamline workflow organization, Do Daily allows users to manage, search, and synchronize tasks securely with robust JWT authentication and local SQLite database support.',
      features: [
        'Secure token-based JWT authentication with password hashing using Bcrypt.',
        'Dynamic synchronization engine that allows SQLite offline caching to sync to remote PostgreSQL databases.',
        'Interactive dashboard featuring search queries, tag filtering, and real-time status updates.',
        'Session security and route protection built directly on Flask backend decorators.'
      ],
      repoLink: 'https://github.com/rahil-0726/do-daily',
      liveLink: '#'
    },
    'portfolio': {
      title: 'Developer Portfolio',
      tags: ['HTML5', 'Vanilla CSS', 'JavaScript'],
      image: 'assets/portfolio_preview.png',
      description: 'A premium, single-page, responsive portfolio site designed to showcase engineering skills. This website utilizes smooth glassmorphism effects, fluid animations, custom-engineered scrollbars, and scroll-spying navbar tracking.',
      features: [
        'Pure CSS styling without bulky frameworks, optimized for loading speeds and fluid 60fps animations.',
        'Typewriter logic built from scratch in vanilla JS with dynamic word loops.',
        'Asynchronous, real-time contact form validation and submission handled via Fetch API.',
        'Fully responsive layouts engineered with modern CSS Grid and Flexbox mechanics.'
      ],
      repoLink: 'https://github.com/rahil-0726/portfolio',
      liveLink: '#'
    },
    'sql-explorer': {
      title: 'SQL Schema Explorer',
      tags: ['Python', 'PostgreSQL', 'SQLite', 'SQLAlchemy'],
      image: 'assets/sql_explorer_preview.png',
      description: 'An advanced database structure visualizer. Connects locally or remotely to SQLite/PostgreSQL instances to map relational foreign key tables, query statistics, and generate responsive query visualization tables.',
      features: [
        'Automated database inspection to dynamically generate structure and relationship map tables.',
        'Interactive SQL command editor allowing users to execute queries directly and view performance metadata.',
        'Clean tabular representation of custom query execution logs and result tables.',
        'Secure SQLite and PostgreSQL connection handler using SQLAlchemy ORM inspect helpers.'
      ],
      repoLink: 'https://github.com/rahil-0726',
      liveLink: '#'
    }
  };

  // --- PROJECT DETAILS MODAL LOGIC ---
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const detailButtons = document.querySelectorAll('.btn-details');

  const modalImg = document.getElementById('modalImg');
  const modalTags = document.getElementById('modalTags');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalRepo = document.getElementById('modalRepo');
  const modalLive = document.getElementById('modalLive');

  function openModal(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    // Populate Modal Content
    modalImg.src = project.image;
    modalImg.alt = project.title;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;

    // Tags
    modalTags.innerHTML = '';
    project.tags.forEach(tag => {
      const tagSpan = document.createElement('span');
      tagSpan.className = 'project-tag';
      tagSpan.textContent = tag;
      modalTags.appendChild(tagSpan);
    });

    // Features
    modalFeatures.innerHTML = '';
    project.features.forEach(feat => {
      const li = document.createElement('li');
      li.textContent = feat;
      modalFeatures.appendChild(li);
    });

    // Links
    modalRepo.href = project.repoLink;
    if (project.liveLink && project.liveLink !== '#') {
      modalLive.href = project.liveLink;
      modalLive.style.display = 'inline-flex';
    } else {
      modalLive.style.display = 'none';
    }

    // Open Modal
    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Disable scroll under modal
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = 'auto'; // Re-enable scroll
  }

  detailButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      openModal(projectId);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  // Close when clicking overlay
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Close with Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
});
