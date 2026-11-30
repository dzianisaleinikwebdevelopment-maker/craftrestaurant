document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const header = document.getElementById("navbar");
  const topbar = document.querySelector(".topbar");

  // Ensure initial state is transparent
  header.classList.remove("scrolled");

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Smooth scroll for same-page internal links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      const target = document.querySelector(href);
      if (target && href !== "#") {
        e.preventDefault();
        navLinks.classList.remove("open");
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Sticky header style: keep transparent on hero, add background after passing it
  const hero = document.querySelector(".hero");
  if (hero) {
    const handleScroll = () => {
      const threshold = hero.offsetHeight * 0.35;
      const scrolledPast = window.scrollY >= threshold;
      header.classList.toggle("scrolled", scrolledPast);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
  } else {
    // Fallback if hero not found
    header.classList.add("scrolled");
  }

  // Hide topbar after user scrolls a little
  const handleTopbar = () => {
    if (!topbar) return;
    if (window.scrollY > 10) {
      topbar.classList.add("hidden");
      header.classList.add("without-top");
    } else {
      topbar.classList.remove("hidden");
      header.classList.remove("without-top");
    }
  };
  handleTopbar();
  window.addEventListener("scroll", handleTopbar, { passive: true });

  // Testimonial rotator
  const testimonials = Array.from(document.querySelectorAll(".testimonial"));
  if (testimonials.length > 1) {
    let activeIndex = 0;
    setInterval(() => {
      testimonials[activeIndex].classList.remove("active");
      activeIndex = (activeIndex + 1) % testimonials.length;
      testimonials[activeIndex].classList.add("active");
    }, 4200);
  }

  // Counter animation
  const counters = document.querySelectorAll(".stat__number");
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 60));
    const tick = () => {
      current += step;
      if (current >= target) {
        el.textContent = target;
      } else {
        el.textContent = current;
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  };

  if (counters.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.dataset.played) {
            entry.target.dataset.played = true;
            animateCount(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => observer.observe(c));
  }

  // 3D bottle rotation synced to scroll (About)
  const bottle3D = document.getElementById("aboutBottle");
  const aboutSection = document.querySelector(".about.section");
  if (bottle3D && aboutSection) {
    let ticking = false;
    const updateBottle = () => {
      const rect = aboutSection.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, 1 - rect.bottom / total));
      const orbit = progress * 220; // start front, rotate with scroll
      bottle3D.setAttribute("camera-orbit", `${orbit}deg 75deg 1.8m`);
      ticking = false;
    };
    const onScrollBottle = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateBottle);
        ticking = true;
      }
    };
    updateBottle();
    window.addEventListener("scroll", onScrollBottle, { passive: true });
    window.addEventListener("resize", updateBottle);
  }

  // Simple reservation submit handling
  const form = document.querySelector(".form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.reset();
      alert("Grazie! Ti contatteremo per confermare la prenotazione.");
    });
  }
});
