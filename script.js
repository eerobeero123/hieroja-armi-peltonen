// --- Mobiilivalikko (Hamburger) ---
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Sulje valikko linkkiä klikattaessa
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// --- Interaktiivinen UKK (FAQ) -haitari ---
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const questionButton = item.querySelector('.faq-question');
  
  questionButton.addEventListener('click', () => {
    const isAlreadyActive = item.classList.contains('active');

    // Sulje kaikki muut haitarin osiot
    faqItems.forEach(otherItem => {
      otherItem.classList.remove('active');
      const otherBtn = otherItem.querySelector('.faq-question');
      if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
    });

    // Jos ei ollut ennestään auki, avaa tämä
    if (!isAlreadyActive) {
      item.classList.add('active');
      questionButton.setAttribute('aria-expanded', 'true');
    }
  });
});

// --- Sujuva siirtyminen (Smooth scroll fix for fixed header) ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      const headerOffset = 85;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});
