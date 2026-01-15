const textElement = document.getElementById("typed");
const words = ["Web Designer", "Web Developer", "Freelancer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const currentWord = words[wordIndex];

  if (isDeleting) {
    textElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    textElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 100 : 200;

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    typeSpeed = 2000; // Pause at end
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typeSpeed = 500;
  }

  setTimeout(type, typeSpeed);
}

document.addEventListener("DOMContentLoaded", type);

// Intersection Observer to trigger skill bar animation
const observerOptions = {
  threshold: 0.5,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const progressBars = entry.target.querySelectorAll(".progress-line span");
      progressBars.forEach((bar) => {
        // The width is already set in HTML, but we could trigger it here
        bar.style.opacity = "1";
      });
    }
  });
}, observerOptions);

const skillsSection = document.querySelector(".skills-column");
if (skillsSection) {
  observer.observe(skillsSection);
}

// Function to reveal cards on scroll
const revealServices = () => {
  const cards = document.querySelectorAll(".service-card");
  const triggerBottom = window.innerHeight * 0.8;

  cards.forEach((card) => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < triggerBottom) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }
  });
};

// Initial state for animation
document.querySelectorAll(".service-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "all 0.6s ease-out";
});

window.addEventListener("scroll", revealServices);

// Simple Fade-in effect for portfolio items on scroll
const portfolioItems = document.querySelectorAll(".portfolio-item");

const fadeOptions = {
  threshold: 0.2,
};

const portfolioObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      portfolioObserver.unobserve(entry.target);
    }
  });
}, fadeOptions);

portfolioItems.forEach((item) => {
  // Set initial state
  item.style.opacity = "0";
  item.style.transform = "translateY(20px)";
  item.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
  portfolioObserver.observe(item);
});

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Visual feedback
    const btn = contactForm.querySelector(".submit-btn");
    const originalText = btn.innerText;

    btn.innerText = "Message Sent!";
    btn.style.backgroundColor = "#4BB543"; // Green for success

    contactForm.reset();

    setTimeout(() => {
      btn.innerText = originalText;
      btn.style.backgroundColor = "var(--accent-color)";
    }, 3000);
  });
}
