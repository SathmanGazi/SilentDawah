(function () {
  function init(root) {
    if (!root) return;

    const slides = Array.from(root.querySelectorAll(".image-slideshow__slide"));
    const dots = Array.from(root.querySelectorAll(".image-slideshow__dot"));
    const btnPrev = root.querySelector('[data-action="prev"]');
    const btnNext = root.querySelector('[data-action="next"]');

    if (slides.length <= 1) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let current = 0;
    let timer = null;

    const setActive = (idx) => {
      idx = (idx + slides.length) % slides.length;

      slides[current].classList.remove("is-active");
      slides[idx].classList.add("is-active");

      if (dots.length) {
        dots[current]?.classList.remove("is-active");
        dots[idx]?.classList.add("is-active");
      }

      current = idx;
    };

    const next = () => setActive(current + 1);
    const prev = () => setActive(current - 1);

    const autoplayEnabled = root.getAttribute("data-autoplay") === "true";
    const interval = parseInt(root.getAttribute("data-interval") || "5000", 10);

    const stop = () => {
      if (timer) window.clearInterval(timer);
      timer = null;
    };

    const start = () => {
      stop();
      if (!autoplayEnabled || prefersReduced) return;
      timer = window.setInterval(next, Math.max(1000, interval));
    };

    btnPrev?.addEventListener("click", () => { prev(); start(); });
    btnNext?.addEventListener("click", () => { next(); start(); });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.getAttribute("data-index"), 10);
        if (!Number.isNaN(idx)) setActive(idx);
        start();
      });
    });

    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", start);

    start();
  }

  // init all slideshows on the page
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".image-slideshow").forEach(init);
  });
})();