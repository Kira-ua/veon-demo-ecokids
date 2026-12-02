// One-shot in-view hooks. Content is visible without JS and with prefers-reduced-motion.
//  [data-reveal] — base fade (unused on this page, kept for the base);
//  [data-inview] — format bars draw from the left (effect 1);
//  [data-open]   — prostir photo and park band open their clip (effect 3).
const items = document.querySelectorAll<HTMLElement>("[data-reveal], [data-inview], [data-open]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.15 });
  items.forEach((el) => io.observe(el));
}
