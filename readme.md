# 👨‍💻 Giovanni Hernández — Portafolio Web

Portafolio personal de **Giovanni Hernández**, Ingeniero en Sistemas Computacionales y desarrollador web y móvil. Reúne mis proyectos, habilidades, certificaciones y formas de contacto en un sitio estático con estética _cyber / neón_.

🔗 **Demo en vivo:** [portfolio-vxnninndev-glitch.netlify.app](https://portfolio-vxnninndev-glitch.netlify.app)

---

## ✨ Características

- **Fondo 3D animado** con Three.js.
- **Diseño responsive** con menú hamburguesa para móvil.
- **Proyectos filtrables por tecnología**, con tarjetas y ventana modal que incluye descripción, retos, aprendizajes, enlaces y botón de descarga.
- **Proyectos** clasificados como Solo, Equipo, Escolar o Cliente, con destacados primero, búsqueda, filtros con conteo y botón "Ver más".
- **Iconos Lucide** en lugar de emojis; los emojis de `data.js` se traducen al renderizar.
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
| Tipografías         | Bricolage Grotesque y Fira Code (Google Fonts) |
| Iconos              | Lucide 0.469 (CDN)                     |
| Hosting             | Netlify                                |

## 📁 Estructura del proyecto

```
portfolio-vxnninndev-glitch/
├── index.html              # Página principal (todas las secciones)
├── css/
│   └── styles.css          # Tokens de diseño y estilos
├── js/
│   ├── config.js           # Ajustes: correo, formulario, frases del hero
│   ├── utils.js            # Helpers: rutas, escape de texto, iconos
│   ├── data.js             # Lista de proyectos (editar aquí)
│   ├── skills-data.js      # Habilidades y badges (editar aquí)
│   ├── certs.js            # Certificaciones AWS
│   ├── projects.js         # Filtros, búsqueda, paginación y modal
│   ├── skills.js           # Render de habilidades
│   ├── three-bg.js         # Fondo 3D con Three.js
│   ├── animations.js       # Reveal, cifras del hero y escritura
│   └── main.js             # Navegación y formulario
├── assets/img/             # Certificados AWS y Udemy (PDF, nombres en minúsculas)
└── downloads/              # Archivos .zip / .rar de cada proyecto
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

> Tailwind, Three.js, Lucide y las fuentes se cargan por CDN, así que necesitas conexión a internet.

## ✏️ Cómo actualizar el contenido

| Quiero...                                 | Edito...                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| Agregar o modificar un proyecto           | `js/data.js`                                                              |
| Cambiar habilidades, porcentajes o badges | `js/skills-data.js`                                                       |
| Agregar certificaciones AWS               | `js/certs.js` + el PDF en `assets/img/`                                   |
| Activar o quitar un botón de descarga     | campo `download` del proyecto en `js/data.js` (ver `downloads/leeme.txt`) |
| Cambiar colores del tema                  | variables `:root` en `css/styles.css` y config de Tailwind en `index.html` |
| Conectar el formulario de contacto        | `formEndpoint` en `js/config.js` (Formspree) o déjalo vacío para usar el correo |
| Cambiar las frases del hero               | `typedPhrases` en `js/config.js`                                          |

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

## ⚠️ Mayúsculas en nombres de archivo

Git en Windows ignora mayúsculas/minúsculas, pero Netlify y GitHub no. Todos los archivos de `assets/` y `downloads/` están en **minúsculas** y el sitio convierte las rutas de `data.js` y `certs.js` a minúsculas al renderizar (`U.assetUrl` y `U.dl` en `js/utils.js`). Si agregas un archivo, nómbralo en minúsculas.
