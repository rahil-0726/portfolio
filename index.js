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

  // --- CONTACT FORM SUBMISSION TOAST ---
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  if (contactForm && toast) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Mock submit processing
      const nameVal = document.getElementById('form-name').value;
      const emailVal = document.getElementById('form-email').value;
      const messageVal = document.getElementById('form-message').value;

      if (nameVal && emailVal && messageVal) {
        // Show Success Toast
        toast.classList.add('show');

        // Reset the form fields
        contactForm.reset();

        // Hide Toast after 3 seconds
        setTimeout(() => {
          toast.classList.remove('show');
        }, 3000);
      }
    });
  }
});
