/*
 * Story sections: fade each section's content in as it scrolls into view.
 *
 * Content is only hidden once this script runs, so it stays visible
 * without JavaScript. Nothing animates when the visitor has asked for
 * reduced motion. Sections already on screen show right away, and a
 * section shows as soon as keyboard focus moves into it.
 */
(function () {
  var sections = document.querySelectorAll(".story-section");
  if (!sections.length || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function show(section) {
    section.classList.add("is-visible");
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -15% 0px" }
  );

  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top < window.innerHeight) {
      show(section);
      return;
    }
    observer.observe(section);
    section.addEventListener("focusin", function () {
      show(section);
    });
  });

  // Turn on the hidden starting state last, so nothing on screen flashes.
  document.documentElement.classList.add("story-reveal");
})();
