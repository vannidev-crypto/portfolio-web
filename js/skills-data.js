// =====================================================
//  GIOVANNI HERNÁNDEZ — skills-data.js
//  Edita este archivo para agregar o modificar las HABILIDADES
//  (secciones, porcentajes y badges). El HTML se genera solo
//  desde aquí (ver js/skills.js).
//
//  ── CÓMO AGREGAR UNA HABILIDAD ──
//  Busca la sección (por ejemplo "Backend & Frameworks") y agrega
//  una línea dentro de su arreglo `items`:
//      { name: "NestJS", pct: 25 },
//
//  ── CÓMO AGREGAR UNA SECCIÓN NUEVA ──
//  Copia un bloque completo { icon, title, color, items } y pégalo
//  donde quieras que aparezca (el orden del arreglo es el orden
//  en pantalla). Los retrasos de animación se calculan solos.
//
//  ── COLORES (campo `color`) ──
//      ""      → cyan (por defecto)
//      "hot"   → rosa
//      "neon"  → morado
//  El color puede ir en la sección (aplica a todas sus barras)
//  o en una habilidad suelta (`color` en el item tiene prioridad).
//
//  ── PORCENTAJES ──
//  `pct` va de 0 a 100 (si pones otro valor se ajusta solo).
//
//  ── BADGES ──
//  La nube de badges de abajo se edita en SKILL_BADGES.
// =====================================================

const SKILLS = [
  {
    icon: "💻",
    title: "Lenguajes de Programación",
    color: "",
    items: [
      { name: "HTML5 / CSS3", pct: 100 },
      { name: "JavaScript (ES6+)", pct: 45 },
      { name: "TypeScript", pct: 45 },
      { name: "Java", pct: 50 },
      { name: "Python", pct: 50 },
      { name: "PHP", pct: 15 },
    ],
  },

  {
    icon: "🖥️",
    title: "Frameworks Frontend",
    color: "",
    items: [
      { name: "Angular", pct: 30 },
      { name: "React", pct: 30 },
      { name: "Vue", pct: 20 },
    ],
  },

  {
    icon: "🎨",
    title: "CSS & Build Tools",
    color: "hot",
    items: [
      { name: "Tailwind CSS", pct: 80 },
      { name: "Bootstrap", pct: 80 },
      { name: "Sass", pct: 80 },
      { name: "Gulp", pct: 80 },
    ],
  },

  {
    icon: "⚙️",
    title: "Backend & Frameworks",
    color: "neon",
    items: [
      { name: "Node.js", pct: 30 },
      { name: "Express", pct: 30 },
      // { name: "NestJS", pct: 0 },
      { name: "Flask / Django", pct: 30 },
      { name: "Spring Boot / Hibernate", pct: 30 },
      { name: "Laravel", pct: 20 },
    ],
  },

  {
    icon: "📱",
    title: "Móvil",
    color: "hot",
    items: [
      { name: "Ionic", pct: 30 },
      { name: "React Native", pct: 30 },
      { name: "Android (Java / Kotlin)", pct: 30 },
      // { name: "Fragments · Compose · Retrofit · RecyclerView · MVVM", pct: 35 },
    ],
  },

  {
    icon: "🗄️",
    title: "Bases de Datos",
    color: "neon",
    items: [
      { name: "MySQL", pct: 50 },
      { name: "MongoDB", pct: 30 },
      { name: "PostgreSQL", pct: 30 },
      { name: "SQL Server", pct: 30 },
      { name: "Oracle", pct: 30 },
    ],
  },

  {
    icon: "📊",
    title: "Data Science & ML",
    color: "",
    items: [
      { name: "Estructuras de Datos y Algoritmos", pct: 30 },
      { name: "NumPy / Pandas", pct: 30 },
      { name: "Matplotlib / SciPy", pct: 30 },
      { name: "Machine Learning", pct: 20 },
    ],
  },

  {
    icon: "🖧",
    title: "Infraestructura, Cloud & Redes",
    color: "",
    items: [
      { name: "Git / GitHub", pct: 40 },
      // { name: "Flujo con Ramas y Pull Requests", pct: 45 },
      { name: "Ubuntu (Apache)", pct: 40 },
      { name: "Soporte Técnico y Redes", pct: 45 },
      { name: "Kali Linux", pct: 30 },
      { name: "Firebase", pct: 10 },
      { name: "Google Cloud Platform", pct: 10 },
      { name: "Amazon Web Services", pct: 20 },
      { name: "Render", pct: 15 },
      { name: "Supabase", pct: 15 },
      { name: "Vercel", pct: 15 },
    ],
  },

  {
    icon: "🛠️",
    title: "IDEs & Herramientas",
    color: "",
    items: [
      { name: "VS Code", pct: 50 },
      { name: "PyCharm", pct: 50 },
      { name: "Android Studio", pct: 50 },
      { name: "IntelliJ IDEA", pct: 50 },
      { name: "Postman", pct: 50 },
    ],
  },

  {
    icon: "🧭",
    title: "Metodologías & Patrones",
    color: "",
    items: [
      { name: "Scrum / Metodologías Ágiles", pct: 30 },
      { name: "Clean Code / Buenas Prácticas", pct: 30 },
      { name: "MVC", pct: 30 },
      { name: "MVVM", pct: 30 },
    ],
  },

  {
    icon: "🔗",
    title: "APIs & Arquitectura",
    color: "",
    items: [
      { name: "APIs REST", pct: 35 },
      { name: "Consumo de APIs (JSON)", pct: 35 },
      { name: "Autenticación (JWT / OAuth)", pct: 35 },
      { name: "Arquitectura de Software Básica", pct: 35 },
    ],
  },

  {
    icon: "🤖",
    title: "IA & Productividad",
    color: "neon",
    items: [
      { name: "Vibe Coding (ChatGPT, Claude, Cursor, Gemini, DeepSeek, Qwen, Kimi)", pct: 60 },
      { name: "Generación de Imágenes con IA", pct: 80 },
      { name: "Microsoft Office", pct: 90 },
      { name: "CapCut", pct: 40 },
      { name: "Canva", pct: 80 },
    ],
  },
];

// Nube de badges (se muestran en este orden)
const SKILL_BADGES = [
  "HTML5", "CSS3", "JavaScript", "TypeScript", "Sass", "Gulp", "React",
  "Angular", "Vue", "React Native", "Ionic", "Node.js", "Express", "Python",
  "Flask", "Django", "Java", "Spring Boot", "Hibernate", "PHP", "Laravel",
  "Kotlin", "Android", "MySQL", "PostgreSQL", "SQL Server", "Oracle",
  "MongoDB", "NumPy", "Pandas", "Matplotlib", "SciPy", "Machine Learning",
  "Tailwind", "Bootstrap", "Git", "GitHub", "Apache", "Ubuntu", "Kali Linux",
  "GCP", "Firebase", "MVC", "MVVM", "APIs REST", "JSON", "JWT / OAuth",
  "Scrum", "Clean Code", "VS Code", "PyCharm", "Android Studio",
  "IntelliJ IDEA", "Postman", "Pull Requests", "IA Tools", "AWS", "Render",
  "Supabase", "Vercel",
];

window.SKILLS = SKILLS;
window.SKILL_BADGES = SKILL_BADGES;
