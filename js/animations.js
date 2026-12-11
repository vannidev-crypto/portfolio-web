// =====================================================
//  ANIMATIONS — Reveal · Counters · Typing
// =====================================================
(function () {
  "use strict";

  /* ── REVEAL ON SCROLL ── */
  const revealTargets = document.querySelectorAll(
    ".reveal-up, .reveal-left, .reveal-right, " +
      ".skill-card, .tl-item, .course-card, .mini-card",
  );

  if (revealTargets.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          // respect CSS transition-delay already set via --d
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -55px 0px" },
    );
    revealTargets.forEach((el) => io.observe(el));
  }

  /* ── COUNTER ANIMATION ── */
  function runCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const steps = 60;
    const stepTime = duration / steps;
    let current = 0;
    const inc = target / steps;

    const id = setInterval(() => {
      current += inc;
      if (current >= target) {
        el.textContent = target + "+";
        clearInterval(id);
      } else {
        el.textContent = Math.floor(current);
      }
    }, stepTime);
  }

  const counters = document.querySelectorAll(".counter");
  if (counters.length) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 },
    );
    counters.forEach((c) => cio.observe(c));
  }

  /* ── TYPING EFFECT ── */
  const typedEl = document.getElementById("typed");
  if (typedEl) {
    const phrases = [
      "Junior Developer",
      "Recién Egresado ING. Sistemas",
      "React · Angular · Ionic Dev",
      "Python & Node.js Backend",
      "Linux & Servers Enthusiast",
      "AI-Assisted Coder 🤖",
      "En constante capacitación...",
    ];

    let pi = 0,
      ci = 0,
      del = false;

    function type() {
      const phrase = phrases[pi];
      typedEl.textContent = del
        ? phrase.slice(0, ci - 1)
        : phrase.slice(0, ci + 1);

      del ? ci-- : ci++;

      if (!del && ci === phrase.length) {
        setTimeout(() => {
          del = true;
          type();
        }, 2000);
        return;
      }
      if (del && ci === 0) {
        del = false;
        pi = (pi + 1) % phrases.length;
      }
      setTimeout(type, del ? 38 : 68);
    }
    type();
  }
})();
