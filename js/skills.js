// =====================================================
//  SKILLS — Render from skills-data.js + build bars + animate on scroll
// =====================================================
(function () {
  "use strict";

  /* Escapa texto para insertarlo de forma segura en el HTML */
  function esc(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[ch]));
  }

  /* Genera las tarjetas de habilidades desde js/skills-data.js */
  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid || !window.SKILLS) return;

    grid.innerHTML = window.SKILLS.map((sec, i) => {
      // Retraso escalonado (igual que antes: 0.05s, 0.10s ... máx. 0.6s)
      const delay = Math.min(0.05 + i * 0.05, 0.6).toFixed(2);
      const rows = (sec.items || [])
        .map((it) => {
          const color = it.color !== undefined ? it.color : sec.color || "";
          const cls = color ? `skill-row ${esc(color)}` : "skill-row";
          return `
              <div class="${cls}" data-pct="${esc(it.pct)}">
                <span>${esc(it.name)}</span>
              </div>`;
        })
        .join("");

      return `
          <div class="skill-card reveal-up" style="--d: ${delay}s">
            <div class="skill-card-header">
              <span class="skill-icon">${esc(sec.icon || "")}</span>
              <h3 class="skill-card-title">${esc(sec.title)}</h3>
            </div>
            <div class="skill-list">${rows}
            </div>
          </div>`;
    }).join("");
  }

  /* Genera la nube de badges desde js/skills-data.js */
  function renderBadges() {
    const cloud = document.getElementById("skill-badges");
    if (!cloud || !window.SKILL_BADGES) return;
    cloud.innerHTML = window.SKILL_BADGES.map(
      (b) => `<span class="badge">${esc(b)}</span>`
    ).join("\n");
  }

  /* Build bar markup inside each .skill-row */
  function buildBars() {
    document.querySelectorAll(".skill-row").forEach((row) => {
      // Clamp to 0-100 so a typo in data-pct can't break the layout
      const raw = parseInt(row.dataset.pct, 10);
      const pct = Number.isFinite(raw) ? Math.max(0, Math.min(100, raw)) : 50;
      const isHot  = row.classList.contains("hot");
      const isNeon = row.classList.contains("neon");
      const fillCls = isHot ? "hot" : isNeon ? "neon" : "";

      // Append bar markup (label span already in HTML)
      const bar = document.createElement("div");
      bar.className = "skill-bar-bg";
      bar.innerHTML = `<div class="skill-bar-fill ${fillCls}" data-pct="${pct}"></div>`;
      row.appendChild(bar);
    });
  }

  /* Animate fills when visible.
     Each .skill-card is observed on its own, and the bars inside it are
     staggered relative to THAT card only (not the whole page). This is
     what previously made cards further down the page take seconds to
     animate: the old code staggered every bar using its position across
     the entire page, so a card near the bottom could wait 2-3+ seconds
     before its bars moved. */
  function animateBars() {
    const cards = document.querySelectorAll(".skill-card");
    if (!cards.length) return;

    const STAGGER_MS = 70;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const card = entry.target;
          const fills = card.querySelectorAll(".skill-bar-fill");
          fills.forEach((el, i) => {
            const pct = el.dataset.pct;
            setTimeout(() => {
              el.style.width = pct + "%";
            }, i * STAGGER_MS);
          });
          io.unobserve(card);
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((c) => io.observe(c));
  }

  renderSkills();
  renderBadges();
  buildBars();
  animateBars();
})();
