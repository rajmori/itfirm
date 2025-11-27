// Simple interactions: tabs, modals, metrics counter, mobile menu

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    panels.forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

const modals = document.querySelectorAll(".modal");
document.querySelectorAll(".more").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.modal).classList.add("active");
  });
});
modals.forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target.classList.contains("close") || e.target === modal) {
      modal.classList.remove("active");
    }
  });
});

// Animated counters for hero metrics
const counters = document.querySelectorAll(".metric");
const animateCounters = () => {
  counters.forEach((counter) => {
    const target = parseFloat(counter.dataset.target);
    let current = 0;
    const step = target / 60; // ~1s animation
    const update = () => {
      current += step;
      if (current >= target) {
        counter.textContent = target;
      } else {
        counter.textContent = current.toFixed(target % 1 === 0 ? 0 : 1);
        requestAnimationFrame(update);
      }
    };
    requestAnimationFrame(update);
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    });
  },
  { threshold: 0.4 }
);

const hero = document.querySelector(".hero");
if (hero) observer.observe(hero);

// Mobile menu toggling
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav nav");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.style.display === "flex";
    navLinks.style.display = isOpen ? "none" : "flex";
    navLinks.style.flexDirection = "column";
    navLinks.style.gap = "0.75rem";
    navLinks.style.background = "rgba(11,27,58,0.95)";
    navLinks.style.padding = "1rem";
    navLinks.style.borderRadius = "12px";
    navLinks.style.position = "absolute";
    navLinks.style.top = "60px";
    navLinks.style.right = "0";
    navLinks.style.boxShadow = "0 10px 30px rgba(0,0,0,0.35)";
  });
}
