// =====================================================
//  PROJECTS — Render · Filter · Modal
// =====================================================
(function () {
  "use strict";

  const grid = document.getElementById("proj-grid");
  const noResults = document.getElementById("no-results");
  const filterWrap = document.getElementById("filters");
  const modal = document.getElementById("modal");
  const modalBox = document.getElementById("modal-box");
  const backdrop = document.getElementById("modal-backdrop");

  if (!grid || !window.PROJECTS) return;

  let activeFilter = "all";

  /* ── BUILD CARD HTML ── */
  function cardHTML(p) {
    const meta = window.TYPE_META[p.type] || window.TYPE_META.solo;
    const tags = p.tags.map((t) => `<span class="ptag">${t}</span>`).join("");
    const ghBtn = p.github
      ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer"
              class="text-fog hover:text-white transition-colors"
              title="Ver código"
              onclick="event.stopPropagation()">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>`
      : "";

    return `
      <article class="pcard showing"
        data-id="${p.id}"
        data-techs="${p.techs.join(" ")}"
        role="button" tabindex="0"
        aria-label="Ver proyecto: ${p.title}">

        <div class="pcard-thumb">${p.emoji}</div>

        <div class="pcard-body">
          <h3 class="pcard-title">${p.title}</h3>
          <p class="pcard-desc">${p.short}</p>
          <div class="pcard-meta">
            <span class="mbadge ${meta.cls}">${meta.label}</span>
            ${p.featured ? '<span class="mbadge solo">⭐ Destacado</span>' : ""}
          </div>
          <div class="pcard-tags">${tags}</div>
        </div>

        <div class="pcard-foot">
          <button class="btn-view open-modal" data-id="${p.id}">
            Ver Proyecto →
          </button>
          <div class="flex items-center gap-3">${ghBtn}</div>
        </div>
      </article>`;
  }

  /* ── RENDER ── */
  function render(filter) {
    const list =
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.techs.includes(filter));

    if (list.length === 0) {
      grid.innerHTML = "";
      noResults.classList.remove("hidden");
      return;
    }
    noResults.classList.add("hidden");
    grid.innerHTML = list.map(cardHTML).join("");
    attachCardEvents();
  }

  /* ── FILTERS ── */
  filterWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".fbtn");
    if (!btn) return;
    const f = btn.dataset.f;
    if (f === activeFilter) return;
    activeFilter = f;

    document
      .querySelectorAll(".fbtn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Hide current cards → re-render
    grid.querySelectorAll(".pcard").forEach((c) => {
      c.classList.remove("showing");
      c.classList.add("hiding");
    });
    setTimeout(() => render(f), 300);
  });

  /* ── MODAL ── */
  function openModal(id) {
    const p = PROJECTS.find((x) => x.id === +id);
    if (!p) return;
    const meta = window.TYPE_META[p.type] || window.TYPE_META.solo;
    const tags = p.tags.map((t) => `<span class="ptag">${t}</span>`).join("");

    const ghLink = p.github
      ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer"
             class="flex-1 flex items-center justify-center gap-2 py-3
                    rounded-lg border border-slate/40 bg-panelLt
                    text-fog hover:text-white hover:border-cyber/50
                    transition-all text-xs font-mono">
             <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
               <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
             </svg>
             Ver Código
           </a>`
      : "";

    const siteUrl = (p.url && p.url.trim()) || p.live || null;

    const liveLink = siteUrl
      ? `<a href="${siteUrl}" target="_blank" rel="noopener noreferrer"
             class="flex-1 flex items-center justify-center gap-2 py-3
                    rounded-lg border border-cyber/40 bg-cyber/10
                    text-cyber hover:bg-cyber hover:text-dim
                    transition-all text-xs font-mono font-bold">
             🌐 Ver en Vivo
           </a>`
      : "";

    const downloadLink = p.download
      ? `<a href="${p.download}" download
             class="flex-1 flex items-center justify-center gap-2 py-3
                    rounded-lg border border-hot/40 bg-hot/10
                    text-hot hover:bg-hot hover:text-dim
                    transition-all text-xs font-mono font-bold">
             ⬇ Descargar Proyecto
           </a>`
      : "";

    modalBox.innerHTML = `
      <div class="modal-hd">
        <div>
          <div class="text-5xl mb-3">${p.emoji}</div>
          <h2 id="modal-title" class="font-display font-bold text-white text-xl leading-snug">${p.title}</h2>
          <div class="flex flex-wrap gap-2 mt-3">
            <span class="mbadge ${meta.cls}">${meta.label}</span>
            ${p.featured ? '<span class="mbadge solo">⭐ Destacado</span>' : ""}
          </div>
        </div>
        <button class="modal-close" id="mclose" aria-label="Cerrar modal">✕</button>
      </div>

      <div class="modal-bd">
        <!-- Description -->
        <p class="text-fog text-sm leading-relaxed">${p.full}</p>

        <!-- Tags -->
        <div>
          <p class="modal-section-title text-hot">// TECNOLOGÍAS</p>
          <div class="flex flex-wrap gap-2">${tags}</div>
        </div>

        <!-- Challenges / Learned -->
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="p-4 rounded-lg bg-dim/60 border border-border">
            <p class="modal-section-title text-cyber">// DESAFÍOS</p>
            <p class="text-fog text-xs leading-relaxed">${p.challenges}</p>
          </div>
          <div class="p-4 rounded-lg bg-dim/60 border border-border">
            <p class="modal-section-title text-neon">// APRENDIZAJES</p>
            <p class="text-fog text-xs leading-relaxed">${p.learned}</p>
          </div>
        </div>

        <!-- Action buttons -->
        ${ghLink || liveLink || downloadLink ? `<div class="flex gap-3 flex-wrap">${ghLink}${liveLink}${downloadLink}</div>` : ""}
      </div>`;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";

    document.getElementById("mclose").addEventListener("click", closeModal);
    // Restore focus guard
    setTimeout(() => document.getElementById("mclose")?.focus(), 80);
  }

  function closeModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }

  /* ── ATTACH EVENTS ── */
  function attachCardEvents() {
    grid.querySelectorAll(".pcard").forEach((card) => {
      // Click on card → open modal (unless clicking a link/button inside)
      card.addEventListener("click", (e) => {
        if (e.target.closest("a, button")) return;
        openModal(card.dataset.id);
      });
      // Keyboard
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(card.dataset.id);
        }
      });
    });

    // "Ver Proyecto" buttons
    grid.querySelectorAll(".open-modal").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openModal(btn.dataset.id);
      });
    });
  }

  /* ── MODAL CLOSE EVENTS ── */
  backdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* ── INIT ── */
  render("all");
})();
