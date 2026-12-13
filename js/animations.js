// =====================================================
//  ANIMATIONS — Reveal · Contadores reales · Escritura
// =====================================================
(function () {
  "use strict";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── REVEAL AL HACER SCROLL (solo fundido) ── */
  const targets = document.querySelectorAll(".reveal, .tl-item, .skill-card");
  if (targets.length && "IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add("in"));
  }

  /* ── CIFRAS DEL HERO: salen de los datos, no escritas a mano ── */
  const sum = (arr, fn) => (arr || []).reduce((n, x) => n + fn(x), 0);
  const values = {
    projects: () => (window.PROJECTS || []).length,
    aws: () => sum(window.AWS_CERTS, (g) => g.items.length),
    udemy: () => document.querySelectorAll(".course-card").length,
    techs: () => new Set((window.PROJECTS || []).flatMap((p) => p.techs)).size,
  };
  document.querySelectorAll(".counter").forEach((el) => {
    const fn = values[el.dataset.source];
    const n = fn ? fn() : parseInt(el.dataset.target, 10);
    el.textContent = n;
  });

  /* ── ESCRITURA DEL ROL (frases en js/config.js) ── */
  const typedEl = document.getElementById("typed");
  if (!typedEl) return;
  const phrases = (window.SITE && window.SITE.typedPhrases) || ["Junior Developer"];
  if (reduce) { typedEl.textContent = phrases[0]; return; }

  let pi = 0, ci = 0, del = false;
  function type() {
    const phrase = phrases[pi];
    ci += del ? -1 : 1;
    typedEl.textContent = phrase.slice(0, ci);

    if (!del && ci === phrase.length) return void setTimeout(() => { del = true; type(); }, 2000);
    if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; }
    setTimeout(type, del ? 38 : 68);
  }
  type();
})();
