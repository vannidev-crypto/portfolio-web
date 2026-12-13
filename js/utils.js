// =====================================================
//  utils.js — Helpers compartidos (escape, rutas, iconos)
//  Cárgalo ANTES que data.js / certs.js / skills.js / projects.js
// =====================================================
(function () {
  "use strict";

  /* Escapa texto para atributos / HTML seguro */
  function esc(str) {
    return String(str ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }

  /* Los archivos del repo están en minúsculas (git: ignorecase=true en Windows
     oculta el problema, pero Netlify/GitHub Pages distinguen mayúsculas).
     Esta función normaliza cualquier ruta de data.js / certs.js. */
  function assetUrl(path) {
    return encodeURI(String(path).toLowerCase());
  }

  /* Descargas: alias para nombres que cambiaron y archivos que no existen */
  const DL_ALIAS = {
    "downloads/java-gym-zonafit-java.rar": "downloads/java-gym-zonafit.rar",
  };
  const DL_MISSING = ["downloads/aguilar-construction-redesign.zip"];

  function dl(path) {
    if (!path) return null;
    const k = String(path).toLowerCase();
    if (DL_MISSING.includes(k)) return null;
    return encodeURI(DL_ALIAS[k] || k);
  }

  /* Emoji (de data.js / skills-data.js / certs.js) → icono Lucide.
     Los datos no se tocan: el emoji se traduce al renderizar. */
  const ICONS = {
    "🧾": "receipt",
    "🧑‍💼": "user-round",
    "👗": "shirt",
    "🏥": "hospital",
    "🪙": "coins",
    "🩺": "stethoscope",
    "🧮": "calculator",
    "🛒": "shopping-cart",
    "🚀": "rocket",
    "🗂": "folders",
    "🖼": "image",
    "🖥": "monitor",
    "🔌": "plug",
    "📸": "camera",
    "📱": "smartphone",
    "📰": "newspaper",
    "📡": "radio-tower",
    "📊": "activity",
    "📈": "trending-up",
    "📇": "contact",
    "📄": "file-text",
    "💼": "briefcase",
    "💸": "banknote",
    "💵": "banknote",
    "💳": "credit-card",
    "💪": "dumbbell",
    "🏋": "dumbbell",
    "👥": "users",
    "🏧": "landmark",
    "🏗": "hard-hat",
    "🎮": "gamepad-2",
    "🎧": "headphones",
    "🎓": "graduation-cap",
    "🍳": "chef-hat",
    "🌸": "flower-2",
    "🌐": "globe",
    "⭐": "star",
    "✈": "plane",
    "☀": "sun",
    "💻": "code",
    "🎨": "palette",
    "⚙": "settings",
    "🗄": "database",
    "🖧": "network",
    "🛠": "wrench",
    "🧭": "compass",
    "🔗": "link",
    "🤖": "bot",
    "☁": "cloud",
    "🧠": "brain",
    "🛡": "shield",
    "🔧": "wrench",
    "🏅": "award",
    "✨": "sparkles",
  };

  function icon(emoji, fallback) {
    const key = String(emoji || "")
      .replace(/\uFE0F/g, "")
      .trim();
    return `<i data-lucide="${ICONS[key] || fallback || "folder-code"}" aria-hidden="true"></i>`;
  }

  function refreshIcons() {
    if (window.lucide) window.lucide.createIcons();
  }

  window.U = { esc, assetUrl, dl, icon, refreshIcons };
})();
