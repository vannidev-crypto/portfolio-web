// =====================================================
//  SKILLS — Render por niveles (básico / intermedio / avanzado)
//  Los datos viven en js/skills-data.js
// =====================================================
(function () {
  "use strict";

  const esc = U.esc;
  const LEVELS = {
    basico: { n: 1, label: "Básico" },
    intermedio: { n: 2, label: "Intermedio" },
    avanzado: { n: 3, label: "Avanzado" },
  };

  /* Acepta level: "basico|intermedio|avanzado" (con o sin acento).
     Si algún item aún trae `pct`, lo convierte: 70+ avanzado, 35-69 intermedio. */
  function levelOf(it) {
    const raw = String(it.level || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (LEVELS[raw]) return raw;
    const p = parseInt(it.pct, 10);
    if (Number.isFinite(p)) return p >= 70 ? "avanzado" : p >= 35 ? "intermedio" : "basico";
    return "basico";
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid || !window.SKILLS) return;

    grid.innerHTML = window.SKILLS.map((sec, i) => {
      const delay = Math.min(0.05 + i * 0.05, 0.6).toFixed(2);
      const rows = (sec.items || []).map((it) => {
        const color = it.color !== undefined ? it.color : sec.color || "";
        const key = levelOf(it);
        const lv = LEVELS[key];
        return `
          <div class="skill-row ${esc(color)}" data-n="${lv.n}">
            <div class="skill-row-top">
              <span class="skill-name">${esc(it.name)}</span>
              ${it.learning ? '<span class="learn-tag">aprendiendo</span>' : ""}
              <span class="skill-level lv-${key}">${lv.label}</span>
            </div>
            <div class="skill-pips" role="img" aria-label="Nivel ${lv.label.toLowerCase()}">
              <b></b><b></b><b></b>
            </div>
          </div>`;
      }).join("");

      return `
        <div class="skill-card reveal-up" style="--d: ${delay}s">
          <div class="skill-card-header">
            <span class="skill-icon">${U.icon(sec.icon)}</span>
            <h3 class="skill-card-title">${esc(sec.title)}</h3>
          </div>
          <div class="skill-list">${rows}</div>
        </div>`;
    }).join("");
  }

  function renderBadges() {
    const cloud = document.getElementById("skill-badges");
    if (!cloud || !window.SKILL_BADGES) return;
    cloud.innerHTML = window.SKILL_BADGES.map((b) => `<span class="badge">${esc(b)}</span>`).join("\n");
  }

  /* Al entrar cada tarjeta en pantalla, se encienden sus 1-3 segmentos */
  function animatePips() {
    const cards = document.querySelectorAll(".skill-card");
    const light = (card) => card.querySelectorAll(".skill-row").forEach((row, r) => {
      const n = +row.dataset.n;
      row.querySelectorAll(".skill-pips b").forEach((b, k) => {
        if (k < n) setTimeout(() => b.classList.add("on"), r * 60 + k * 90);
      });
    });
    if (!("IntersectionObserver" in window)) return cards.forEach(light);
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      light(en.target);
      io.unobserve(en.target);
    }), { threshold: 0.2 });
    cards.forEach((c) => io.observe(c));
  }

  renderSkills();
  renderBadges();
  animatePips();
  U.refreshIcons();
})();
