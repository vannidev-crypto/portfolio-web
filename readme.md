# 👨‍💻 Giovanni Hernández — Portafolio Web

Portafolio personal de **Giovanni Hernández**, Ingeniero en Sistemas Computacionales y desarrollador web y móvil. Reúne mis proyectos, habilidades, certificaciones y formas de contacto en un sitio estático con estética _cyber / neón_.

🔗 **Demo en vivo:** [portfolio-vxnninndev-glitch.netlify.app](https://portfolio-vxnninndev-glitch.netlify.app)

---

## ✨ Características

- **Fondo 3D animado** con Three.js.
- **Diseño responsive** con menú hamburguesa para móvil.
- **Proyectos filtrables por tecnología**, con tarjetas y ventana modal que incluye descripción, retos, aprendizajes, enlaces y botón de descarga.
- **43 proyectos** clasificados como Solo, Equipo, Escolar o Cliente, con insignia de destacado.
- **Habilidades con barras de progreso** y nube de badges generadas desde un archivo de datos.
- **Sección de formación** con certificaciones de AWS Skill Builder y Udemy en PDF.
- **Contadores y animaciones** al hacer scroll.
- **Sin build ni dependencias que instalar**: HTML, CSS y JavaScript puro.

## 🛠️ Tecnologías

| Área                | Herramientas                           |
| ------------------- | -------------------------------------- |
| Estructura y lógica | HTML5, JavaScript (ES6+)               |
| Estilos             | Tailwind CSS (CDN) + CSS personalizado |
| Gráficos 3D         | Three.js r128                          |
| Tipografías         | Orbitron y Fira Code (Google Fonts)    |
| Hosting             | Netlify                                |

## 📁 Estructura del proyecto

```
portfolio-vxnninndev-glitch/
├── index.html              # Página principal (todas las secciones)
├── css/
│   └── styles.css          # Estilos personalizados
├── js/
│   ├── data.js             # Lista de proyectos (editar aquí)
│   ├── skills-data.js      # Habilidades y badges (editar aquí)
│   ├── certs.js            # Certificaciones AWS
│   ├── projects.js         # Render, filtros y modal de proyectos
│   ├── skills.js           # Render de habilidades
│   ├── three-bg.js         # Fondo 3D con Three.js
│   ├── animations.js       # Animaciones y contadores
│   └── main.js             # Navegación y comportamiento general
├── assets/
│   └── img/
│       ├── certificaciones aws/     # Certificados AWS (PDF)
│       └── certificaciones udemy/   # Certificados Udemy (PDF)
└── downloads/              # Archivos .zip / .rar de cada proyecto
    └── leeme.txt           # Cómo funciona el botón de descarga
```

## 🚀 Ejecutar en local

No necesitas instalar nada. Clona el repositorio y abre el sitio:

```bash
git clone https://github.com/vannidev-crypto/portfolio-vxnninndev-glitch.git
cd portfolio-vxnninndev-glitch
```

Luego abre `index.html` en tu navegador, o, si prefieres un servidor local:

```bash
# con Python
python -m http.server 8000

# o con Node.js
npx serve
```

y entra a `http://localhost:8000`.

> Tailwind, Three.js y las fuentes se cargan por CDN, así que necesitas conexión a internet.

## ✏️ Cómo actualizar el contenido

| Quiero...                                 | Edito...                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| Agregar o modificar un proyecto           | `js/data.js`                                                              |
| Cambiar habilidades, porcentajes o badges | `js/skills-data.js`                                                       |
| Agregar certificaciones AWS               | `js/certs.js` + el PDF en `assets/img/`                                   |
| Activar o quitar un botón de descarga     | campo `download` del proyecto en `js/data.js` (ver `downloads/leeme.txt`) |
| Cambiar colores del tema                  | configuración de Tailwind en `index.html`                                 |

Ejemplo de un proyecto en `js/data.js`:

```js
{
  id: 44,
  emoji: "🚀",
  title: "Nombre del proyecto",
  short: "Descripción corta para la tarjeta.",
  full: "Descripción completa para el modal.",
  techs: ["react", "node"],
  tags: ["React", "Node.js"],
  type: "solo",          // solo | team | school | client
  featured: false,
  github: "https://github.com/vannidev-crypto",
  live: null,
  download: "downloads/mi-proyecto.zip",
  challenges: "Retos que enfrenté.",
  learned: "Lo que aprendí."
}
```

## ☁️ Despliegue

El sitio está publicado en **Netlify**. Al ser estático, no requiere comando de build:

- **Build command:** _(vacío)_
- **Publish directory:** `/` (raíz del repositorio)

Con el repositorio vinculado, cada `git push` a la rama `main` dispara un nuevo deploy automático.

## 📬 Contacto

- 🐙 GitHub: [@vannidev-crypto](https://github.com/vannidev-crypto)
- 🌐 Portafolio: [portfolio-vxnninndev-glitch.netlify.app](https://portfolio-vxnninndev-glitch.netlify.app)
- 📍 Zitácuaro, Michoacán, México

---

⭐ Si te gustó el portafolio, deja una estrella al repositorio.
