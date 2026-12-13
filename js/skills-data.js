// =====================================================
//  GIOVANNI HERNÁNDEZ — skills-data.js
//  Edita este archivo para agregar o modificar las HABILIDADES
//  (secciones, porcentajes y badges). El HTML se genera solo
//  desde aquí (ver js/skills.js).
//
//  ── CÓMO AGREGAR UNA HABILIDAD ──
//  Busca la sección (por ejemplo "Backend & Frameworks") y agrega
//  una línea dentro de su arreglo `items`:
//      { name: "NestJS", level: "basico" },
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
//  ── NIVELES ──
//  `level` puede ser: "basico", "intermedio" o "avanzado".
//  Para marcar algo que estás estudiando, agrega `learning: true`:
//      { name: "Docker", level: "basico", learning: true },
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
      { name: "HTML5", level: "avanzado" },
      { name: "JavaScript (ES6+)", level: "intermedio" },
      { name: "TypeScript", level: "intermedio" },
      { name: "Java", level: "intermedio" },
      { name: "Python", level: "intermedio" },
      { name: "PHP", level: "basico" },
    ],
  },

  {
    icon: "🖥️",
    title: "Frameworks Frontend",
    color: "",
    items: [
      { name: "Angular", level: "basico" },
      { name: "React", level: "basico" },
      { name: "Vue", level: "basico" },
      { name: "Astro", level: "basico", learning: true },
    ],
  },

  {
    icon: "🎨",
    title: "CSS & Build Tools",
    color: "hot",
    items: [
      { name: "CSS3", level: "avanzado" },
      { name: "Tailwind CSS", level: "avanzado" },
      { name: "Bootstrap", level: "avanzado" },
      { name: "Sass", level: "avanzado" },
      { name: "Gulp", level: "avanzado" },
    ],
  },

  {
    icon: "✨",
    title: "Librerías de Diseño y Animación",
    color: "",
    items: [
      { name: "Three.js (escenas 3D)", level: "intermedio" },
      { name: "Anime.js", level: "basico" },
      { name: "Animate.css", level: "intermedio" },
      { name: "Material Icons / Symbols", level: "intermedio" },
    ],
  },

  {
    icon: "⚙️",
    title: "Backend & Frameworks",
    color: "neon",
    items: [
      { name: "Node.js", level: "basico" },
      { name: "Express", level: "basico" },
      // { name: "NestJS", level: "basico" },
      { name: "Flask", level: "basico" },
      { name: "Django", level: "basico" },
      { name: "FastAPI", level: "basico" },
      { name: "Spring Boot / Hibernate", level: "basico" },
      { name: "Laravel", level: "basico" },
      { name: "Prisma (ORM)", level: "basico" },
    ],
  },

  {
    icon: "📱",
    title: "Móvil",
    color: "hot",
    items: [
      { name: "Ionic", level: "basico" },
      { name: "React Native", level: "basico" },
      { name: "Android (Java / Kotlin)", level: "basico" },
      // { name: "Fragments · Compose · Retrofit · RecyclerView · MVVM", level: "intermedio" },
    ],
  },

  {
    icon: "🗄️",
    title: "Bases de Datos",
    color: "neon",
    items: [
      { name: "MySQL", level: "intermedio" },
      { name: "MongoDB", level: "basico" },
      { name: "PostgreSQL", level: "basico" },
      { name: "SQL Server", level: "basico" },
      { name: "Oracle", level: "basico" },
    ],
  },

  {
    icon: "📊",
    title: "Data Science & ML",
    color: "",
    items: [
      { name: "Estructuras de Datos y Algoritmos", level: "basico" },
      { name: "NumPy / Pandas", level: "basico" },
      { name: "Matplotlib / SciPy", level: "basico" },
      { name: "Machine Learning", level: "basico" },
    ],
  },

  {
    icon: "🖧",
    title: "Infraestructura, Cloud & Redes",
    color: "",
    items: [
      { name: "Git / GitHub", level: "intermedio" },
      // { name: "Flujo con Ramas y Pull Requests", level: "intermedio" },
      { name: "Ubuntu (Apache)", level: "intermedio" },
      { name: "Soporte Técnico y Redes", level: "intermedio" },
      { name: "Kali Linux", level: "basico" },
      { name: "Firebase", level: "basico" },
      { name: "Google Cloud Platform", level: "basico" },
      { name: "Amazon Web Services", level: "basico" },
      { name: "Render", level: "basico" },
      { name: "Supabase", level: "basico" },
      { name: "Vercel", level: "basico" },
      { name: "Netlify", level: "basico" },
      { name: "Neon (PostgreSQL en la nube)", level: "basico" },
      { name: "Cloudinary", level: "basico" },
    ],
  },

  {
    icon: "🛠️",
    title: "IDEs & Herramientas",
    color: "",
    items: [
      { name: "VS Code", level: "intermedio" },
      { name: "PyCharm", level: "intermedio" },
      { name: "Android Studio", level: "intermedio" },
      { name: "IntelliJ IDEA", level: "intermedio" },
      { name: "Postman", level: "intermedio" },
    ],
  },

  {
    icon: "🧭",
    title: "Metodologías & Patrones",
    color: "",
    items: [
      { name: "Scrum / Metodologías Ágiles", level: "basico" },
      { name: "Clean Code / Buenas Prácticas", level: "basico" },
      { name: "MVC", level: "basico" },
      { name: "MVVM", level: "basico" },
    ],
  },

  {
    icon: "🔗",
    title: "APIs & Arquitectura",
    color: "",
    items: [
      { name: "APIs REST", level: "intermedio" },
      { name: "Consumo de APIs (JSON)", level: "intermedio" },
      { name: "Autenticación (JWT / OAuth)", level: "intermedio" },
      { name: "Arquitectura de Software Básica", level: "intermedio" },
    ],
  },

  {
    icon: "🖼️",
    title: "Diseño, Video y Ofimática",
    color: "",
    items: [
      { name: "Generación de Imágenes con IA", level: "avanzado" },
      { name: "Canva", level: "avanzado" },
      { name: "Microsoft Office", level: "avanzado" },
      { name: "CapCut", level: "intermedio" },
    ],
  },

  {
    icon: "🤖",
    title: "Agentes de IA",
    color: "neon",
    items: [
      {
        name: "Vibe Coding (agente de IA para programar)",
        level: "basico",
      },
      { name: "ChatGPT", level: "basico", learning: true },
      { name: "Cursor", level: "basico", learning: true },
      { name: "DeepSeek", level: "basico", learning: true },
      { name: "Qwen", level: "basico", learning: true },
      { name: "Kimi", level: "basico", learning: true },
      { name: "Claude Code", level: "basico", learning: true },
      { name: "Claude Cowork", level: "basico", learning: true },
      { name: "Gemini", level: "basico", learning: true },
      { name: "OpenCode", level: "basico", learning: true },
      { name: "Muse AI", level: "basico", learning: true },
    ],
  },
];

// Nube de badges (se muestran en este orden)
const SKILL_BADGES = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "Sass",
  "Gulp",
  "React",
  "Angular",
  "Vue",
  "React Native",
  "Ionic",
  "Node.js",
  "Express",
  "Python",
  "Flask",
  "Django",
  "FastAPI",
  "Java",
  "Spring Boot",
  "Hibernate",
  "PHP",
  "Laravel",
  "Kotlin",
  "Android",
  "MySQL",
  "PostgreSQL",
  "SQL Server",
  "Oracle",
  "MongoDB",
  "NumPy",
  "Pandas",
  "Matplotlib",
  "SciPy",
  "Machine Learning",
  "Tailwind",
  "Bootstrap",
  "Git",
  "GitHub",
  "Apache",
  "Ubuntu",
  "Kali Linux",
  "GCP",
  "Firebase",
  "MVC",
  "MVVM",
  "APIs REST",
  "JSON",
  "JWT / OAuth",
  "Scrum",
  "Clean Code",
  "VS Code",
  "PyCharm",
  "Android Studio",
  "IntelliJ IDEA",
  "Postman",
  "Pull Requests",
  "IA Tools",
  "AWS",
  "Render",
  "Supabase",
  "Vercel",
  "Three.js",
  "Prisma",
  "Netlify",
  "Neon",
  "Cloudinary",
  "Astro",
  "ChatGPT",
  "Cursor",
  "DeepSeek",
  "Qwen AI",
  "Kimi AI",
  "Claude Code",
  "Claude Cowork",
  "Gemini",
  "OpenCode",
  "Muse AI",
];

window.SKILLS = SKILLS;
window.SKILL_BADGES = SKILL_BADGES;
