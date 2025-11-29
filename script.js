const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll("[data-scroll]");
const exploreBtn = document.getElementById("exploreBtn");
const scrollDownBtn = document.getElementById("scrollDownBtn");
const backToTop = document.getElementById("backToTop");
const contactForm = document.getElementById("fakeContactForm");
const formSuccess = document.getElementById("formSuccess");
const cards = document.querySelectorAll("[data-tilt]");

// ---------- SCROLL REVEAL ----------
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.25
  }
);

sections.forEach(sec => observer.observe(sec));

// ---------- SMOOTH SCROLL ----------
function smoothScrollTo(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      smoothScrollTo(href);
    }
  });
});

if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    addPressAnimation(exploreBtn);
    smoothScrollTo("#s2");
  });
}

if (scrollDownBtn) {
  scrollDownBtn.addEventListener("click", () => {
    addPressAnimation(scrollDownBtn);
    smoothScrollTo("#s2");
  });
}

// ---------- BACK TO TOP ----------
window.addEventListener("scroll", () => {
  if (window.scrollY > window.innerHeight * 0.6) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", () => {
  addPressAnimation(backToTop);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- BUTTON PRESS ANIMATION ----------
function addPressAnimation(btn) {
  btn.classList.add("btn-pressed");
  setTimeout(() => btn.classList.remove("btn-pressed"), 220);
}

// ---------- FAKE CONTACT FORM ----------
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector(".btn-primary");
    addPressAnimation(submitBtn);

    formSuccess.classList.add("visible");

    setTimeout(() => {
      formSuccess.classList.remove("visible");
    }, 2500);
  });
}

// ---------- CARD TILT / 3D HOVER ----------
cards.forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = (-y / rect.height) * 6;
    const rotateY = (x / rect.width) * 6;

    card.style.transform = `translateY(-4px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) rotateX(0) rotateY(0)";
  });

  card.addEventListener("mousedown", () => {
    card.style.transform += " scale(0.97)";
  });

  card.addEventListener("mouseup", () => {
    card.style.transform = card.style.transform.replace(" scale(0.97)", "");
  });
});