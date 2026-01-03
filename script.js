// -----------------------
// Modal Functionality
// -----------------------
const modal = document.getElementById("contactModal");
const closeModalBtn = document.getElementById("closeModal");
const openModalBtns = document.querySelectorAll(".open-contact-modal");
const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");
const form = document.getElementById("growthPlanForm");
const submitBtn = document.getElementById("submitBtn");

// Open modal
openModalBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

// Close modal
function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
  setTimeout(() => {
    contactForm.style.display = "block";
    successMessage.classList.remove("active");
    form.reset();
  }, 300);
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
});

// -----------------------
// Form Submission
// -----------------------
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Sending...";
  submitBtn.disabled = true;

  const formData = new FormData(form);
  formData.append("access_key", "695169e7-dccf-486e-90ce-2bbbaf5ff18c");
  formData.append("subject", "New Growth Strategy Call Request");

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (response.ok && data.success) {
      contactForm.style.display = "none";
      successMessage.classList.add("active");
      form.reset();
    } else {
      alert("Error: " + (data.message || "Please try again later."));
    }
  } catch (error) {
    alert("Network error. Please check your connection and try again.");
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});

// -----------------------
// Smooth Scroll for Navigation Links
// -----------------------
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    if (this.classList.contains("open-contact-modal")) return;
    const href = this.getAttribute("href");
    if (href === "#") {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const navHeight = document.querySelector(".nav").offsetHeight;
      const targetPosition = target.offsetTop - navHeight - 20;
      window.scrollTo({ top: targetPosition, behavior: "smooth" });
    }
  });
});

// -----------------------
// Scroll Animations
// -----------------------
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document
  .querySelectorAll(
    ".pain-card, .service-card, .upsell-card, .portfolio-card, .pricing-card, .authority-card, .principle-card"
  )
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
  });

// -----------------------
// Navigation Scroll & Highlight
// -----------------------
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".nav");
  if (window.scrollY > 100) {
    nav.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.3)";
  } else {
    nav.style.boxShadow = "none";
  }

  const sections = document.querySelectorAll('section[id], div[id="results"]');
  const navLinks = document.querySelectorAll(".nav-link");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const scrollPosition = window.scrollY;

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${section.id}`) {
          link.classList.add("active");
        }
      });
    }
  });
});

// -----------------------
// Hamburger Menu
// -----------------------
const hamburger = document.getElementById("hamburger");
const navLinksContainer = document.getElementById("navLinks");

hamburger.addEventListener("click", (e) => {
  e.stopPropagation();
  hamburger.classList.toggle("active");
  navLinksContainer.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinksContainer.classList.remove("active");
  });
});

document.addEventListener("click", (e) => {
  if (
    navLinksContainer.classList.contains("active") &&
    !navLinksContainer.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    hamburger.classList.remove("active");
    navLinksContainer.classList.remove("active");
  }
});
