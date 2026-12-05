/* =========================================================
   RUWWAD — SITE SCRIPT (all pages)
   1. mobile menu   2. current page highlight
   3. Words of Wisdom slider   4. scroll reveal + progress bar
   5. drawing ridge line behind inner-page headings
   ========================================================= */

/* 1. Mobile navigation */
const menuButton = document.querySelector(".menu");
const navLinks = document.querySelector(".navlinks");
if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    menuButton.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", isOpen);
  });
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuButton.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

/* 2. Highlight the current page (event pages light up "Activities") */
const currentPage = location.pathname.split("/").pop() || "index.html";
const activeMap = currentPage.startsWith("activity-") ? "activities.html" : currentPage;
document.querySelectorAll(".navlinks a").forEach(link => {
  if (link.getAttribute("href") === activeMap) link.classList.add("active");
});

/* 3. Words of Wisdom slider */
document.querySelectorAll(".wisdom-slider").forEach(slider => {
  const track = slider.querySelector(".wisdom-track");
  const cards = [...slider.querySelectorAll(".wisdom-card")];
  const next = slider.querySelector(".wisdom-next");
  const prev = slider.querySelector(".wisdom-prev");
  const counter = slider.parentElement.querySelector(".wisdom-counter");
  let current = 0;
  if (!track || cards.length === 0 || !next || !prev) return;

  function updateSlider() {
    const maxIndex = cards.length - 1;
    current = Math.max(0, Math.min(current, maxIndex));
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    track.style.transform = `translateX(-${current * (cardWidth + gap)}px)`;
    if (counter) {
      counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    }
    prev.disabled = current === 0;
    next.disabled = current === maxIndex;
  }
  next.addEventListener("click", () => { if (current < cards.length - 1) { current++; updateSlider(); } });
  prev.addEventListener("click", () => { if (current > 0) { current--; updateSlider(); } });
  window.addEventListener("resize", updateSlider);
  updateSlider();
});

/* 4 + 5. Scroll reveal, progress bar, drawing ridge */
document.addEventListener("DOMContentLoaded", () => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  document.body.appendChild(progress);

  if (!reduce && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(
      ".section .wrap, .explore-heading, .explore-card, .wisdom-heading, .wisdom-slider, .wisdom-bottom, " +
      ".mission-heading, .mission-card, .office-intro, .office-card, .event, .about-text, .about-image, " +
      ".college-image, .college-content, .event-detail .wrap > *"
    );
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
          if (entry.target.style.transitionDelay) {
            setTimeout(() => { entry.target.style.transitionDelay = ""; }, 1500);
          }
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    targets.forEach((element, i) => {
      element.classList.add("scroll-reveal");
      if (element.matches(".explore-card, .office-card, .mission-card")) {
        element.style.transitionDelay = `${(i % 4) * 90}ms`;
      }
      observer.observe(element);
    });
  }

  let ticking = false;
  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* Ridge line that draws itself behind inner-page headings */
  document.querySelectorAll(".pagehero").forEach(hero => {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "ridge");
    svg.setAttribute("viewBox", "0 0 900 360");
    svg.setAttribute("preserveAspectRatio", "xMaxYMax meet");
    svg.setAttribute("aria-hidden", "true");
    [
      "M0 360 L180 250 L250 290 L380 150 L450 200 L580 40 L690 190 L750 160 L900 330",
      "M120 360 L260 300 L320 330 L430 240",
      "M580 40 L545 170 L610 360",
      "M580 40 L650 200 L690 360"
    ].forEach(d => {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", d); p.setAttribute("pathLength", "1");
      svg.appendChild(p);
    });
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", 790); c.setAttribute("cy", 80); c.setAttribute("r", 30); c.setAttribute("pathLength", "1");
    svg.appendChild(c);
    hero.insertBefore(svg, hero.firstChild);
    requestAnimationFrame(() => setTimeout(() => svg.classList.add("go"), 120));
    if (!reduce) {
      window.addEventListener("scroll", () => {
        svg.style.transform = `translateY(${Math.min(window.scrollY, 600) * .18}px)`;
      }, { passive: true });
    }
  });
});
