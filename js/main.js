// =====================================================
//  MAIN.JS — Navbar · Mobile menu · Form · Misc
// =====================================================
(function () {
  "use strict";

  /* ════════════════════════════════════════
     NAVBAR — scroll class
  ════════════════════════════════════════ */
  const navbar = document.getElementById("navbar");

  function updateNavbar() {
    navbar?.classList.toggle("scrolled", window.scrollY > 60);
  }
  window.addEventListener("scroll", updateNavbar, { passive: true });
  updateNavbar(); // run once on load

  /* ════════════════════════════════════════
     ACTIVE NAV LINK — Intersection Observer
  ════════════════════════════════════════ */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nlink");

  const secIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((a) => {
          const matches = a.getAttribute("href") === `#${id}`;
          a.classList.toggle("active", matches);
        });
      });
    },
    { threshold: 0.45, rootMargin: "-72px 0px 0px 0px" },
  );
  sections.forEach((s) => secIO.observe(s));

  /* ════════════════════════════════════════
     MOBILE MENU
  ════════════════════════════════════════ */
  const hamBtn = document.getElementById("ham-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const hamOpen = document.getElementById("ham-open");
  const hamClose = document.getElementById("ham-close");

  let menuOpen = false;

  function setMenu(open) {
    menuOpen = open;
    mobileNav.classList.toggle("hidden", !open);
    hamOpen.classList.toggle("hidden", open);
    hamClose.classList.toggle("hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  hamBtn?.addEventListener("click", () => setMenu(!menuOpen));

  // Close on mobile link click
  document
    .querySelectorAll(".mob-link")
    .forEach((l) => l.addEventListener("click", () => setMenu(false)));

  // Close on outside tap
  document.addEventListener("click", (e) => {
    if (
      menuOpen &&
      !mobileNav.contains(e.target) &&
      !hamBtn.contains(e.target)
    ) {
      setMenu(false);
    }
  });

  /* ════════════════════════════════════════
     SMOOTH SCROLL (anchor links)
  ════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ════════════════════════════════════════
     CONTACT FORM
  ════════════════════════════════════════ */
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  const fName = document.getElementById("f-name");
  const fEmail = document.getElementById("f-email");
  const fMsg = document.getElementById("f-msg");

  function showFeedback(msg, ok) {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.className = `text-center text-xs font-mono pt-1 ${ok ? "ok" : "err"}`;
    feedback.classList.remove("hidden");
    setTimeout(() => feedback.classList.add("hidden"), 5500);
  }

  function isValidEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = fName?.value.trim() || "";
    const email = fEmail?.value.trim() || "";
    const msg = fMsg?.value.trim() || "";

    // ── Validate ──
    if (name.length < 2) {
      showFeedback("⚠️ Ingresa tu nombre (mín. 2 caracteres).", false);
      fName?.focus();
      return;
    }
    if (!isValidEmail(email)) {
      showFeedback("⚠️ El email no parece válido.", false);
      fEmail?.focus();
      return;
    }
    if (msg.length < 10) {
      showFeedback("⚠️ El mensaje debe tener al menos 10 caracteres.", false);
      fMsg?.focus();
      return;
    }

    // ── Submit ──
    const btn = form.querySelector("button[type='submit']");
    const origText = btn.textContent;
    btn.textContent = "Enviando...";
    btn.disabled = true;

    // Simulate (replace body with real fetch to Formspree / your API)
    setTimeout(() => {
      btn.textContent = origText;
      btn.disabled = false;
      form.reset();
      showFeedback("✅ ¡Mensaje enviado! Te responderé pronto.", true);
    }, 1600);

    /*
    // ── Real Formspree example ──
    fetch("https://formspree.io/f/YOUR_ID", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, message: msg }),
    })
      .then((res) => {
        btn.textContent = origText;
        btn.disabled = false;
        if (res.ok) { form.reset(); showFeedback("✅ ¡Mensaje enviado!", true); }
        else showFeedback("❌ Error al enviar. Intenta de nuevo.", false);
      })
      .catch(() => {
        btn.textContent = origText;
        btn.disabled = false;
        showFeedback("❌ Error de red. Intenta de nuevo.", false);
      });
    */
  });

  /* ════════════════════════════════════════
     GLOW CURSOR (desktop only)
  ════════════════════════════════════════ */
  if (
    window.innerWidth > 1024 &&
    !window.matchMedia("(pointer: coarse)").matches
  ) {
    const glow = document.createElement("div");
    Object.assign(glow.style, {
      position: "fixed",
      pointerEvents: "none",
      zIndex: "9999",
      width: "22px",
      height: "22px",
      borderRadius: "50%",
      background:
        "radial-gradient(circle, rgba(0,255,209,.18) 0%, transparent 70%)",
      transform: "translate(-50%,-50%)",
      transition: "width .18s, height .18s, opacity .18s",
      opacity: "0",
    });
    document.body.appendChild(glow);

    document.addEventListener("mousemove", (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
      glow.style.opacity = "1";
    });
    document.addEventListener("mouseleave", () => {
      glow.style.opacity = "0";
    });

    const interactSel =
      "a, button, .pcard, .fbtn, .mini-card, .skill-card, .badge";
    document.addEventListener("mouseover", (e) => {
      const big = !!e.target.closest(interactSel);
      glow.style.width = big ? "44px" : "22px";
      glow.style.height = big ? "44px" : "22px";
    });
  }

  /* ════════════════════════════════════════
     CONSOLE EASTER EGG
  ════════════════════════════════════════ */
  console.log(
    "%c[GH] Giovanni Hernández",
    "color:#00FFD1;font-family:monospace;font-size:18px;font-weight:bold;",
  );
  console.log(
    "%cING. Sistemas Computacionales · Junior Developer\ngiovxnnihernxdez@gmail.com",
    "color:#5A7FA8;font-family:monospace;",
  );
})();
