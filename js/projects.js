// =====================================================
//  PROJECTS — Render · Filtros · Búsqueda · Paginación · Modal
//  Los datos viven en js/data.js (no se modifican aquí).
// =====================================================
(function () {
  "use strict";

  const grid = document.getElementById("proj-grid");
  if (!grid || !window.PROJECTS) return;

  const noResults = document.getElementById("no-results");
  const filterWrap = document.getElementById("filters");
  const searchEl = document.getElementById("proj-search");
  const featBtn = document.getElementById("only-featured");
  const countEl = document.getElementById("proj-count");
  const moreBtn = document.getElementById("load-more");
  const moreWrap = moreBtn ? moreBtn.parentElement : null;
  const modal = document.getElementById("modal");
  const modalBox = document.getElementById("modal-box");
  const backdrop = document.getElementById("modal-backdrop");

  const PAGE = 9;
  const esc = U.esc;
  const state = { filter: "all", query: "", onlyFeatured: false, shown: PAGE };
  let lastFocus = null;

  const TECH_LABELS = {
    java: "Java", javascript: "JavaScript", html: "HTML", css: "CSS", react: "React",
    angular: "Angular", vue: "Vue", ionic: "Ionic", nodejs: "Node.js", python: "Python",
    php: "PHP", mysql: "MySQL", mobile: "Móvil", linux: "Linux / Redes",
  };
  const TYPE_ICON = { solo: "user", team: "users", school: "graduation-cap", client: "briefcase" };
  const GH_SVG =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>';

  /* Etiqueta sin el emoji inicial de TYPE_META ("👤 Solo" → "Solo") */
  function typeInfo(p) {
    const meta = window.TYPE_META[p.type] || window.TYPE_META.solo;
    const key = window.TYPE_META[p.type] ? p.type : "solo";
    return {
      cls: meta.cls,
      key,
      label: meta.label.replace(/^[^\p{L}\p{N}]+/u, "").trim(),
    };
  }

  /* Destacados primero; dentro de cada grupo se respeta el orden de data.js */
  const SORTED = PROJECTS.map((p, i) => ({ p, i }))
    .sort((a, b) => Number(!!b.p.featured) - Number(!!a.p.featured) || a.i - b.i)
    .map((x) => x.p);

  function matches(p) {
    if (state.filter !== "all" && !p.techs.includes(state.filter)) return false;
    if (state.onlyFeatured && !p.featured) return false;
    if (state.query) {
      const hay = `${p.title} ${p.short} ${p.tags.join(" ")}`.toLowerCase();
      if (!hay.includes(state.query)) return false;
    }
    return true;
  }

  /* ── FILTROS: se generan solo con tecnologías que tienen proyectos ── */
  function buildFilters() {
    const counts = {};
    PROJECTS.forEach((p) => p.techs.forEach((t) => (counts[t] = (counts[t] || 0) + 1)));
    const techs = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    const btn = (f, label, n, active) =>
      `<button type="button" class="fbtn${active ? " active" : ""}" data-f="${esc(f)}" aria-pressed="${!!active}">${esc(label)} <small>${n}</small></button>`;
    filterWrap.innerHTML =
      btn("all", "Todos", PROJECTS.length, true) +
      techs.map((t) => btn(t, TECH_LABELS[t] || t, counts[t], false)).join("");
  }

  /* ── TARJETA ── */
  function cardHTML(p) {
    const t = typeInfo(p);
    const tags = p.tags.slice(0, 4).map((x) => `<span class="ptag">${esc(x)}</span>`).join("");
    const gh = p.github
      ? `<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" title="Ver código" aria-label="Ver código de ${esc(p.title)}">${GH_SVG}</a>`
      : "";
    return `
      <article class="pcard showing" data-id="${p.id}" role="button" tabindex="0" aria-label="Ver proyecto: ${esc(p.title)}">
        <div class="pcard-top">
          <span class="ptile t-${t.key}">${U.icon(p.emoji)}</span>
          <span class="flex items-center gap-2">
            ${p.featured ? '<i data-lucide="star" class="star" aria-label="Destacado"></i>' : ""}
            <span class="mbadge ${t.cls}">${esc(t.label)}</span>
          </span>
        </div>
        <h3 class="pcard-title">${p.title}</h3>
        <p class="pcard-desc">${p.short}</p>
        <div class="pcard-tags">${tags}</div>
        <div class="pcard-foot">
          <button class="btn-view open-modal" data-id="${p.id}" type="button">Ver detalles <i data-lucide="arrow-right"></i></button>
          ${gh}
        </div>
      </article>`;
  }

  /* ── RENDER ── */
  function render() {
    const list = SORTED.filter(matches);
    const visible = list.slice(0, state.shown);

    noResults.classList.toggle("hidden", list.length > 0);
    grid.innerHTML = visible.map(cardHTML).join("");
    countEl.textContent = list.length
      ? `Mostrando ${visible.length} de ${list.length} proyectos`
      : "";
    if (moreWrap) moreWrap.classList.toggle("hidden", visible.length >= list.length);
    U.refreshIcons();
  }

  function reset() {
    state.shown = PAGE;
    render();
  }

  /* ── EVENTOS: filtros, búsqueda, destacados, ver más ── */
  filterWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".fbtn");
    if (!btn || btn.dataset.f === state.filter) return;
    state.filter = btn.dataset.f;
    filterWrap.querySelectorAll(".fbtn").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
    reset();
  });

  let timer;
  searchEl?.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.query = searchEl.value.trim().toLowerCase();
      reset();
    }, 180);
  });

  featBtn?.addEventListener("click", () => {
    state.onlyFeatured = !state.onlyFeatured;
    featBtn.setAttribute("aria-pressed", state.onlyFeatured);
    reset();
  });

  moreBtn?.addEventListener("click", () => {
    state.shown += PAGE;
    render();
  });

  /* ── MODAL ── */
  function openModal(id) {
    const p = PROJECTS.find((x) => x.id === +id);
    if (!p) return;
    const t = typeInfo(p);
    const tags = p.tags.map((x) => `<span class="ptag">${esc(x)}</span>`).join("");
    const siteUrl = (p.url && p.url.trim()) || p.live || null;
    const dl = U.dl(p.download);

    const buttons = [
      p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" class="modal-btn">${GH_SVG} Ver código</a>` : "",
      siteUrl ? `<a href="${esc(siteUrl)}" target="_blank" rel="noopener noreferrer" class="modal-btn live"><i data-lucide="external-link"></i> Ver en vivo</a>` : "",
      dl ? `<a href="${dl}" download class="modal-btn dl"><i data-lucide="download"></i> Descargar</a>` : "",
    ].join("");

    modalBox.innerHTML = `
      <div class="modal-hd">
        <div>
          <span class="ptile t-${t.key}" style="width:52px;height:52px;font-size:1.5rem">${U.icon(p.emoji)}</span>
          <h2 id="modal-title" class="font-bold text-white text-2xl leading-snug mt-4">${p.title}</h2>
          <div class="flex flex-wrap gap-2 mt-3">
            <span class="mbadge ${t.cls}">${esc(t.label)}</span>
            ${p.featured ? '<span class="mbadge client"><i data-lucide="star" class="star"></i> Destacado</span>' : ""}
          </div>
        </div>
        <button class="modal-close" id="mclose" type="button" aria-label="Cerrar"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-bd">
        <p class="text-fog leading-relaxed">${p.full}</p>
        <div>
          <p class="modal-section-title text-white">Tecnologías</p>
          <div class="flex flex-wrap gap-2">${tags}</div>
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="p-4 rounded-xl bg-dim border border-border">
            <p class="modal-section-title text-cyber">Retos</p>
            <p class="text-fog text-sm leading-relaxed">${p.challenges}</p>
          </div>
          <div class="p-4 rounded-xl bg-dim border border-border">
            <p class="modal-section-title text-neon">Aprendizajes</p>
            <p class="text-fog text-sm leading-relaxed">${p.learned}</p>
          </div>
        </div>
        ${buttons ? `<div class="flex gap-3 flex-wrap">${buttons}</div>` : ""}
      </div>`;

    lastFocus = document.activeElement;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
    U.refreshIcons();
    const close = document.getElementById("mclose");
    close.addEventListener("click", closeModal);
    setTimeout(() => close.focus(), 60);
  }

  function closeModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  grid.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const card = e.target.closest(".pcard");
    if (card) openModal(card.dataset.id);
  });
  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".pcard");
    if (card && e.target === card) { e.preventDefault(); openModal(card.dataset.id); }
  });
  backdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
    /* Mantiene el foco dentro del modal */
    if (e.key === "Tab" && !modal.classList.contains("hidden")) {
      const f = modalBox.querySelectorAll("a[href], button");
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ── INIT ── */
  buildFilters();
  render();
})();
