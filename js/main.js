// =====================================================
//  MAIN.JS — Navbar · Menú móvil · Formulario · Varios
// =====================================================
(function () {
  "use strict";

  /* Iconos de lo que ya está en el HTML estático */
  U.refreshIcons();

  /* Año del footer */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ── NAVBAR: fondo al hacer scroll ── */
  const navbar = document.getElementById("navbar");
  const onScroll = () => navbar?.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── ENLACE ACTIVO ── */
  const navLinks = document.querySelectorAll(".nlink");
  const secIO = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
    }),
    { threshold: 0.35, rootMargin: "-72px 0px -30% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => secIO.observe(s));

  /* ── MENÚ MÓVIL ── */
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
    hamBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  hamBtn?.addEventListener("click", () => setMenu(!menuOpen));
  mobileNav?.querySelectorAll("a").forEach((l) => l.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", (e) => {
    if (menuOpen && !mobileNav.contains(e.target) && !hamBtn.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menuOpen) setMenu(false); });

  /* ── FORMULARIO DE CONTACTO ──
     Con endpoint (js/config.js → formEndpoint) se envía por fetch.
     Sin endpoint, abre el correo con el mensaje ya redactado. */
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  let fbTimer;

  function showFeedback(msg, ok) {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.className = `text-center text-sm pt-1 ${ok ? "ok" : "err"}`;
    clearTimeout(fbTimer);
    fbTimer = setTimeout(() => feedback.classList.add("hidden"), 7000);
  }

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.company && form.company.value) return; // trampa para bots

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();

    if (name.length < 2) { showFeedback("Escribe tu nombre (mínimo 2 caracteres).", false); form.name.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showFeedback("Revisa tu correo: no parece válido.", false); form.email.focus(); return; }
    if (msg.length < 10) { showFeedback("El mensaje debe tener al menos 10 caracteres.", false); form.message.focus(); return; }

    const endpoint = window.SITE && window.SITE.formEndpoint;
    const btn = form.querySelector("button[type='submit']");
    const label = btn.textContent;

    if (!endpoint) {
      const to = (window.SITE && window.SITE.email) || "giovxnnihernxdez@gmail.com";
      const subject = encodeURIComponent(`Contacto desde el portafolio — ${name}`);
      const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      showFeedback("Se abrió tu app de correo con el mensaje listo. Solo falta enviarlo.", true);
      return;
    }

    btn.textContent = "Enviando...";
    btn.disabled = true;
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message: msg }),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      showFeedback("Mensaje enviado. Te respondo pronto.", true);
    } catch (err) {
      showFeedback("No se pudo enviar. Inténtalo de nuevo o escríbeme por correo.", false);
    } finally {
      btn.textContent = label;
      btn.disabled = false;
    }
  });

  console.log("%c[GH] Giovanni Hernández", "color:#2EF2D0;font-family:monospace;font-size:18px;font-weight:bold;");
  console.log("%cING. Sistemas Computacionales · Junior Developer\ngiovxnnihernxdez@gmail.com", "color:#A9BAD6;font-family:monospace;");
})();
