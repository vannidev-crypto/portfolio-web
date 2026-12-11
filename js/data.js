// =====================================================
//  GIOVANNI HERNÁNDEZ — data.js
//  Edita este archivo para agregar o modificar proyectos
// =====================================================

const PROJECTS = [
  {
    id: 1,
    emoji: "🧮",
    title: "Calculadora en Consola — Java",
    short:
      "Calculadora de operaciones básicas ejecutada por consola, primer proyecto formal con Java.",
    full: "Programa de consola en Java que realiza operaciones aritméticas básicas a partir de la entrada del usuario. Proyecto introductorio para practicar sintaxis de Java, estructuras de control, manejo de excepciones simples y lectura de datos por teclado (Scanner).",
    techs: ["java"],
    tags: ["Java", "Consola", "Estructuras de Control"],
    type: "school",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/java-calculadora.zip",
    challenges:
      "Validar correctamente la entrada del usuario y manejar división entre cero y otros casos límite sin que el programa se cayera.",
    learned:
      "Sintaxis base de Java, manejo de Scanner para entrada de datos, estructuras condicionales y control de excepciones básico.",
  },
  {
    id: 2,
    emoji: "🏧",
    title: "Cajero Automático en Consola — Java (POO)",
    short:
      "Simulador de cajero automático por consola aplicando Programación Orientada a Objetos.",
    full: "Simulación de un cajero automático desarrollada en Java aplicando Programación Orientada a Objetos. Incluye operaciones como consulta de saldo, retiro y depósito, modelando cuentas y transacciones como clases independientes.",
    techs: ["java"],
    tags: ["Java", "POO", "Consola"],
    type: "school",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/java-cajeroAutomatico.rar",
    challenges:
      "Modelar correctamente las clases (Cuenta, Cliente, Transacción) y mantener el saldo consistente entre operaciones.",
    learned:
      "Fundamentos de POO en Java: clases, objetos, encapsulamiento y separación de responsabilidades entre entidades.",
  },
  {
    id: 3,
    emoji: "🎮",
    title: "Juegos con POO — Java",
    short:
      "Colección de mini-juegos de consola desarrollados para practicar Programación Orientada a Objetos.",
    full: "Proyecto escolar enfocado en reforzar los principios de Programación Orientada a Objetos (herencia, polimorfismo, encapsulamiento) mediante la construcción de varios mini-juegos ejecutados en consola con Java.",
    techs: ["java"],
    tags: ["Java", "POO", "Consola"],
    type: "school",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/Programacion Orientada a Objetos.rar",
    challenges:
      "Aplicar herencia y polimorfismo de forma correcta entre las distintas clases de juegos sin duplicar lógica.",
    learned:
      "Herencia, polimorfismo y encapsulamiento en Java aplicados a un caso práctico distinto al típico ejemplo de clase.",
  },
  {
    id: 4,
    emoji: "🧾",
    title: "Sistema de Ventas — Java Server Faces",
    short:
      "Sistema de ventas web construido con JavaServer Faces (JSF) conectado a una base de datos MySQL.",
    full: "Aplicación web de gestión de ventas desarrollada con JavaServer Faces (JSF) sobre Java EE, con persistencia en MySQL. Proyecto escolar orientado a practicar el patrón de componentes de JSF, el ciclo de vida de la página y la conexión a base de datos relacional desde el backend Java.",
    techs: ["java", "mysql"],
    tags: ["Java", "JavaServer Faces", "JSF", "MySQL", "Java EE"],
    type: "school",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/javajsf-proyectoFinal.rar",
    challenges:
      "Entender el ciclo de vida de JSF y mantener sincronizados los managed beans con los datos de la base de datos.",
    learned:
      "JavaServer Faces (componentes, managed beans), conexión Java-MySQL y estructura de una aplicación Java EE.",
  },
  {
    id: 5,
    emoji: "🏋️",
    title: "Zona Fit Gym — Consola Java",
    short:
      "Sistema de gestión para un gimnasio ficticio, ejecutado por consola, como proyecto de práctica.",
    full: "Proyecto de práctica personal: sistema por consola para gestionar información de un gimnasio (Zona Fit), como registro de miembros y control básico de datos. Desarrollado en Java como ejercicio para reforzar lógica de programación fuera del salón de clases.",
    techs: ["java"],
    tags: ["Java", "Consola"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/java-gym-ZonaFit-java.rar",
    challenges:
      "Organizar el código en un proyecto más grande que los ejercicios de clase, sin una guía paso a paso.",
    learned:
      "Práctica autodirigida de Java, estructuración de un proyecto de mayor tamaño por cuenta propia.",
  },
  {
    id: 6,
    emoji: "💪",
    title: "Zona Fit Gym — Java con Spring Boot",
    short:
      "Segunda versión del sistema de gestión del gimnasio, esta vez migrado a Spring Boot.",
    full: "Evolución del proyecto Zona Fit Gym: la misma idea del sistema de gestión de gimnasio, reconstruida con Spring Boot para aprender el framework por cuenta propia — pasando de una app de consola a una arquitectura basada en Spring.",
    techs: ["java"],
    tags: ["Java", "Spring Boot"],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/java-gym-ZonaFit-spring.rar",
    challenges:
      "Entender la configuración inicial de Spring Boot, inyección de dependencias y la estructura de un proyecto Spring por primera vez.",
    learned:
      "Fundamentos de Spring Boot: inyección de dependencias, estructura de proyecto y diferencias frente a Java 'puro'.",
  },
  {
    id: 7,
    emoji: "🌐",
    title: "Página Web Responsive I",
    short:
      "Landing page responsive construida con HTML y CSS puro como práctica de diseño adaptable.",
    full: "Primer ejercicio de práctica enfocado en maquetación responsive usando solo HTML5 y CSS3: Flexbox/Grid, media queries y diseño mobile-first para que la página se vea bien en distintos tamaños de pantalla.",
    techs: [],
    tags: ["HTML5", "CSS3", "Responsive Design"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/maquetacion-1.rar",
    challenges:
      "Lograr que el diseño se adaptara correctamente entre escritorio, tablet y móvil sin romper el layout.",
    learned:
      "Media queries, Flexbox/Grid y principios de diseño mobile-first con CSS puro.",
  },
  {
    id: 8,
    emoji: "🖥️",
    title: "Página Web Responsive II",
    short:
      "Segunda práctica de maquetación responsive, reforzando HTML y CSS con una estructura distinta.",
    full: "Segundo ejercicio de práctica de diseño responsive con HTML5 y CSS3, con una estructura de página distinta a la anterior para practicar distintos patrones de maquetación adaptable.",
    techs: [],
    tags: ["HTML5", "CSS3", "Responsive Design"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/maquetacion-2.rar",
    challenges:
      "Probar un enfoque de maquetación distinto al primer ejercicio para ampliar el repertorio de patrones CSS.",
    learned:
      "Reforzamiento de Flexbox/Grid y organización de estilos CSS en un proyecto independiente.",
  },
  {
    id: 9,
    emoji: "📄",
    title: "Página Web Responsive III",
    short: "Tercera práctica de maquetación responsive con HTML y CSS.",
    full: "Tercer ejercicio de la serie de prácticas de diseño responsive, con HTML5 y CSS3, cerrando el bloque de fundamentos de maquetación adaptable antes de pasar a proyectos con JavaScript y consumo de APIs.",
    techs: [],
    tags: ["HTML5", "CSS3", "Responsive Design"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/maquetacion-3.rar",
    challenges:
      "Consolidar los conceptos de las dos prácticas anteriores en un layout más completo.",
    learned:
      "Cierre del bloque de fundamentos de CSS responsive antes de avanzar a proyectos con JavaScript.",
  },
  {
    id: 10,
    emoji: "🍳",
    title: "Buscador de Recetas — API",
    short:
      "Buscador de recetas de cocina que consume una API pública de recetas.",
    full: "Aplicación web que permite buscar recetas de cocina consumiendo una API pública de recetas, mostrando resultados dinámicamente en pantalla. Proyecto de práctica para trabajar fetch, manejo del DOM y renderizado dinámico de resultados con JavaScript.",
    techs: [],
    tags: ["HTML5", "CSS3", "JavaScript", "REST API", "Fetch API"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/37-PROYECTO-BuscadorRecetas.rar",
    challenges:
      "Manejar las respuestas de la API y renderizar los resultados en el DOM de forma dinámica sin frameworks.",
    learned:
      "Consumo de APIs REST con fetch, manipulación del DOM y manejo básico de estados de carga/error.",
  },
  {
    id: 11,
    emoji: "🖼️",
    title: "Buscador de Imágenes — API Pixabay",
    short:
      "Buscador de imágenes que consume la API pública de Pixabay para mostrar resultados en tiempo real.",
    full: "Aplicación con HTML, CSS y JavaScript que consume la API de Pixabay para buscar y mostrar imágenes según lo que escribe el usuario. Proyecto de práctica de consumo de APIs y manejo del DOM.",
    techs: [],
    tags: ["HTML5", "CSS3", "JavaScript", "Pixabay API", "Fetch API"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/38-PROYECTO-PixabayImagenes.rar",
    challenges:
      "Manejar correctamente las peticiones a la API y mostrar los resultados de imágenes de forma ordenada en la interfaz.",
    learned:
      "Consumo de una API externa con parámetros de búsqueda y renderizado dinámico de resultados con JavaScript.",
  },
  {
    id: 12,
    emoji: "🪙",
    title: "Cotizador de Criptomonedas — API",
    short:
      "Cotizador que consulta el precio actual de distintas criptomonedas mediante una API pública.",
    full: "Aplicación web que consume una API pública para mostrar la cotización actual de criptomonedas seleccionadas por el usuario. Proyecto de práctica de consumo de APIs con JavaScript.",
    techs: [],
    tags: ["HTML5", "CSS3", "JavaScript", "REST API"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/39-PROYECTO-Criptomonedas.rar",
    challenges:
      "Interpretar la estructura de datos de la API de criptomonedas y actualizar la cotización en pantalla correctamente.",
    learned:
      "Consumo de APIs financieras públicas y manejo de datos numéricos/formato de moneda en JavaScript.",
  },
  {
    id: 13,
    emoji: "💵",
    title: "Calculadora de Propinas — JSON Server",
    short: "Calculadora de propinas con backend simulado usando JSON Server.",
    full: "Aplicación para calcular propinas según el total de la cuenta y el porcentaje deseado, usando JSON Server como API simulada para practicar operaciones CRUD básicas sin un backend real.",
    techs: [],
    tags: ["HTML5", "CSS3", "JavaScript", "JSON Server", "REST API"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download:
      "downloads/40-PROYECTO-Calculadora de Propinas con JSON-Server.rar",
    challenges:
      "Configurar JSON Server como API simulada y conectar las operaciones del frontend a esos endpoints.",
    learned:
      "Simulación de una API REST con JSON Server y consumo de endpoints CRUD desde JavaScript.",
  },
  {
    id: 14,
    emoji: "📸",
    title: "Buscador de Imágenes — Pixabay (Async/Await)",
    short:
      "Segunda versión del buscador de imágenes de Pixabay, reescrita con async/await.",
    full: "Versión mejorada del buscador de imágenes con la API de Pixabay, reescribiendo el manejo de peticiones con async/await en lugar de promesas encadenadas, para practicar un código más legible y manejo de errores con try/catch.",
    techs: [],
    tags: ["HTML5", "CSS3", "JavaScript", "Async/Await", "Pixabay API"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/42-PROYECTO-AsyncAwait-Pixabay.rar",
    challenges:
      "Migrar la lógica de promesas encadenadas a async/await manteniendo el mismo comportamiento de la app.",
    learned:
      "Sintaxis async/await, manejo de errores con try/catch y código asíncrono más legible en JavaScript.",
  },
  {
    id: 15,
    emoji: "📈",
    title: "Cotizador de Criptomonedas (Async/Await)",
    short:
      "Segunda versión del cotizador de criptomonedas, reescrita con async/await.",
    full: "Versión mejorada del cotizador de criptomonedas, migrando el consumo de la API a async/await para un manejo más claro del código asíncrono y de posibles errores en la petición.",
    techs: [],
    tags: ["HTML5", "CSS3", "JavaScript", "Async/Await", "REST API"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/43-PROYECTO-AsyncAwait-Criptomonedas.rar",
    challenges:
      "Aplicar async/await de forma consistente y manejar los casos en que la API no responde correctamente.",
    learned:
      "Reforzamiento de async/await y manejo de errores en peticiones HTTP desde JavaScript.",
  },
  {
    id: 16,
    emoji: "📇",
    title: "Sistema CRM de Clientes",
    short:
      "Sistema básico de gestión de clientes (CRM) construido con HTML, CSS y JavaScript.",
    full: "Sistema CRM simple para registrar y gestionar información de clientes desde el navegador, construido con HTML, CSS y JavaScript. Proyecto de práctica enfocado en operaciones CRUD y manejo de datos en el cliente.",
    techs: [],
    tags: ["HTML5", "CSS3", "JavaScript", "CRUD"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/44-PROYECTO-CRM-CRUD-REST.rar",
    challenges:
      "Estructurar las operaciones CRUD (crear, leer, actualizar, eliminar) de forma ordenada solo con JavaScript en el cliente.",
    learned:
      "Manejo de estructuras de datos en JavaScript para simular una base de datos de clientes en el navegador.",
  },
  {
    id: 17,
    emoji: "✈️",
    title: "Sistema de Agencia de Viajes",
    short:
      "Sistema web para una agencia de viajes con backend en Node.js, Express y SequelizePug.",
    full: "Aplicación web para una agencia de viajes ficticia, con backend en Node.js y Express, ORM Sequelize para la persistencia de datos, y frontend estilizado con Bootstrap. Proyecto de práctica para trabajar una arquitectura backend más formal que en ejercicios anteriores.",
    techs: ["nodejs"],
    tags: ["Node.js", "Express", "SequelizePug", "Bootstrap"],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download:
      "downloads/54-agenciaViajesNode-Express-SequelizePug-Bootstrap.rar",
    challenges:
      "Modelar las relaciones de datos con Sequelize y estructurar las rutas de Express de forma organizada.",
    learned:
      "ORM Sequelize, arquitectura de rutas/controladores en Express y consumo de esos endpoints desde el frontend.",
  },
  {
    id: 18,
    emoji: "💳",
    title: "Cotizador de Préstamos — React",
    short: "Cotizador de préstamos construido con React, Vite y Tailwind CSS.",
    full: "Aplicación que calcula la cotización de un préstamo según monto, plazo y tasa de interés, construida con React y Vite, y estilizada con Tailwind CSS. Proyecto de práctica para trabajar componentes, estado y estilos utilitarios.",
    techs: ["react"],
    tags: ["React", "Vite", "Tailwind CSS"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/55-cotizador-prestamos-react.rar",
    challenges:
      "Manejar el estado del formulario y los cálculos derivados de forma reactiva con los hooks de React.",
    learned:
      "Componentes funcionales y hooks de React, configuración de Vite y estilos utilitarios con Tailwind CSS.",
  },
  {
    id: 19,
    emoji: "📊",
    title: "Cotizador de Préstamos — Vue",
    short:
      "La misma app de cotización de préstamos, reconstruida con Vue, Vite y Tailwind CSS.",
    full: "Misma idea que el cotizador de préstamos en React, pero reconstruida en Vue con Vite y Tailwind CSS, para comparar ambos frameworks resolviendo el mismo problema.",
    techs: ["vue"],
    tags: ["Vue", "Vite", "Tailwind CSS"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/56-cotizador-prestamos-vue.rar",
    challenges:
      "Adaptar la misma lógica de React al modelo de reactividad y componentes de Vue.",
    learned:
      "Fundamentos de Vue (reactividad, componentes de un solo archivo) y comparación práctica frente a React.",
  },
  {
    id: 20,
    emoji: "🗂️",
    title: "Aplicación Web de Gestión de Clientes — Flask",
    short:
      "Aplicación web para gestión de clientes con backend en Flask y base de datos MySQL.",
    full: "Aplicación web para administrar información de clientes, con backend en Python (Flask), frontend con HTML/CSS y Bootstrap, y persistencia en MySQL. Proyecto de práctica para trabajar Flask como framework backend en Python.",
    techs: ["python", "mysql"],
    tags: ["Python", "Flask", "Bootstrap", "MySQL"],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download:
      "downloads/seccion17_aplicaciones_web_flask_html_css_bootstrap.rar",
    challenges:
      "Estructurar las rutas de Flask y la conexión a MySQL de forma clara para las operaciones CRUD de clientes.",
    learned:
      "Fundamentos de Flask (rutas, templates), conexión a MySQL desde Python y renderizado de vistas con Bootstrap.",
  },
  {
    id: 21,
    emoji: "🧑‍💼",
    title: "Gestión de RH Fullstack — Angular + Flask",
    short:
      "Aplicación fullstack de gestión de recursos humanos con frontend en Angular y backend en Flask.",
    full: "Aplicación fullstack para gestión de recursos humanos: frontend en Angular consumiendo una API construida con Flask (Python), con MySQL como base de datos. Proyecto de práctica para conectar un frontend basado en componentes con un backend Python.",
    techs: ["angular", "python", "mysql"],
    tags: ["Angular", "Flask", "Python", "MySQL"],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/seccion18-rh-fullstack-angular.zip",
    challenges:
      "Conectar correctamente el frontend en Angular con una API en Flask, incluyendo manejo de CORS y formato de datos.",
    learned:
      "Comunicación frontend/backend entre Angular y Flask, servicios HTTP en Angular y diseño de API REST en Python.",
  },
  {
    id: 22,
    emoji: "👥",
    title: "Gestión de RH Fullstack — React + Django",
    short:
      "Misma aplicación de gestión de RH, esta vez con frontend en React y backend en Django.",
    full: "Segunda versión del sistema de gestión de recursos humanos: frontend en React consumiendo una API construida con Django (Python), con MySQL como base de datos. Proyecto de práctica para comparar Django frente a Flask en el mismo caso de uso.",
    techs: ["react", "python", "mysql"],
    tags: ["React", "Django", "Python", "MySQL"],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/seccion21-rh-fullstack-react.zip",
    challenges:
      "Adaptar el mismo dominio de RH a la estructura de Django (modelos, vistas, serializers) frente a Flask.",
    learned:
      "Fundamentos de Django (ORM, vistas, serializers) y diferencias prácticas frente a Flask para construir APIs.",
  },
  {
    id: 23,
    emoji: "📱",
    title: "App Android — Calculadora con Login",
    short:
      "Aplicación Android nativa con pantalla de login y calculadora, usando Room para persistencia local.",
    full: "Aplicación Android desarrollada en Java, con una pantalla de inicio de sesión y una calculadora, usando Room para guardar datos de forma local en el dispositivo. Proyecto visto en clase para introducir desarrollo móvil nativo en Android.",
    techs: ["java", "mobile"],
    tags: ["Java", "Android", "Room", "SQLite"],
    type: "school",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/android-calculadora.zip",
    challenges:
      "Configurar Room correctamente para persistir datos localmente y manejar el ciclo de vida de las Activities de Android.",
    learned:
      "Fundamentos de desarrollo Android nativo en Java, persistencia local con Room y manejo de pantallas (Activities).",
  },
  {
    id: 24,
    emoji: "📰",
    title: "App de Noticias — Ionic + Capacitor",
    short:
      "Aplicación móvil de noticias con Ionic y Capacitor, consumiendo una API pública de noticias.",
    full: "Aplicación móvil híbrida de noticias construida con Ionic y Capacitor, consumiendo una API pública para mostrar artículos actualizados. Proyecto visto en clase para introducir desarrollo móvil híbrido con tecnologías web.",
    techs: ["ionic", "mobile"],
    tags: ["Ionic", "Capacitor", "REST API", "Mobile"],
    type: "school",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/08-Aplicacion-De-Noticias-ionic.rar",
    challenges:
      "Configurar Capacitor para empaquetar la app como aplicación móvil y consumir la API de noticias correctamente.",
    learned:
      "Desarrollo híbrido con Ionic y Capacitor, y consumo de APIs REST en un contexto de aplicación móvil.",
  },
  {
    id: 25,
    emoji: "☀️",
    title: "Aplicación Web de Clima",
    short:
      "Aplicación web para consultar el clima de diferentes países y estados, consumiendo una API pública de clima.",
    full: "Aplicación web construida con HTML, CSS y JavaScript que permite consultar el clima actual de distintos países y estados en tiempo real. Utiliza async/await para el manejo de peticiones asíncronas y consume una API pública de clima para obtener y mostrar la información meteorológica al usuario.",
    techs: ["html", "css", "javascript"],
    tags: ["HTML", "CSS", "JavaScript", "REST API", "Async/Await"],
    type: "school",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/36-PROYECTO-Clima.rar",
    challenges:
      "Manejar correctamente las peticiones asíncronas con async/await y estructurar la respuesta de la API para mostrar el clima de distintos países y estados de forma clara.",
    learned:
      "Consumo de APIs REST con async/await, manejo de promesas en JavaScript, y manipulación del DOM para mostrar datos dinámicos en tiempo real.",
  },
  {
    id: 26,
    emoji: "🧾",
    title: "FacturaMax — SaaS de Facturación Electrónica CFDI 4.0",
    short:
      "SaaS de facturación electrónica para México, cumpliendo la especificación CFDI 4.0 del SAT.",
    full: "Plataforma SaaS de facturación electrónica orientada al mercado mexicano, cubriendo la especificación CFDI 4.0 del SAT: emisión y cancelación de comprobantes, manejo de Certificado de Sello Digital (CSD) y timbrado a través de un PAC. Backend en Node.js/Express con MongoDB, autenticación JWT con lista negra en Redis, control de acceso por roles y soporte multiempresa. Generación de XML (xmlbuilder2) y PDF (PDFKit) con código QR de verificación, notificaciones en tiempo real con Socket.io y despliegue containerizado con Docker.",
    techs: ["nodejs"],
    tags: [
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Redis",
      "Docker",
      "CFDI 4.0",
    ],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/facturamax.zip",
    challenges:
      "Cubrir correctamente la especificación técnica del SAT (comprobantes, cancelaciones, CSD y timbrado vía PAC) y mantener la seguridad del sistema con soporte multiempresa.",
    learned:
      "Integración con especificaciones fiscales normativas (CFDI 4.0), manejo de certificados digitales, autenticación robusta con JWT + Redis y arquitectura multiempresa.",
  },
  {
    id: 27,
    emoji: "🧑‍💼",
    title: "ZitaJobs — Plataforma de Empleo Version 1",
    short:
      "Plataforma de empleo inspirada en Indeed, enfocada en Zitácuaro, Michoacán.",
    full: "Plataforma web de búsqueda de empleo tipo Indeed, pensada para conectar buscadores de empleo y empresas en Zitácuaro, Michoacán. Incluye roles diferenciados para candidatos y empresas, carga de CV, publicación de vacantes y seguimiento del estatus de las postulaciones. Backend en Node.js/Express con autenticación JWT, y frontend con animaciones en Three.js.",
    techs: ["nodejs"],
    tags: ["Node.js", "Express", "JWT", "Three.js"],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "https://zitajobs.netlify.app/",
    download: "downloads/zitajobs-v1.zip",
    challenges:
      "Diseñar un flujo claro con dos tipos de usuario (candidatos y empresas) y mantener sincronizado el estatus de las postulaciones entre ambos roles.",
    learned:
      "Diseño de plataformas con múltiples tipos de usuario, autenticación JWT y manejo de subida de archivos (CV) en Node.js/Express.",
  },
  {
    id: 28,
    emoji: "🏗️",
    title: "Aguilar Construction — Rediseño de Sitio Web",
    short:
      "Rediseño completo de sitio web para una empresa de construcción en Austin, Texas.",
    full: "Rediseño integral del sitio web de una empresa de construcción radicada en Austin, Texas, con un tema de lujo en tono dorado oscuro y cinco animaciones interactivas con Three.js. Incluye datos estructurados (Schema.org) y optimización de SEO local (meta tags de geolocalización, Open Graph, sitemap y robots.txt) pensada para posicionar el sitio en búsquedas locales desde México hacia el mercado de Austin.",
    techs: ["html", "css", "javascript"],
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Three.js",
      "SEO Local",
      "Schema.org",
    ],
    type: "client",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "https://aguilar-constructionss.netlify.app/",
    download: "downloads/aguilar-construction-redesign.zip",
    challenges:
      "Lograr un diseño de lujo visualmente sólido con animaciones 3D sin sacrificar el rendimiento, y estructurar el SEO local para un negocio que opera en otro país.",
    learned:
      "Estrategias de SEO local (geo meta tags, Open Graph, Schema.org) y diseño de animaciones Three.js orientadas a marca, aplicadas a un cliente real.",
  },
  {
    id: 29,
    emoji: "🔌",
    title: "Electro3D — Explorador de Componentes Electrónicos",
    short:
      "Explorador interactivo de componentes electrónicos con visualización 3D construida desde cero.",
    full: "Aplicación web para explorar y comprender componentes electrónicos (pasivos, activos, semiconductores y conectores) mediante modelos interactivos en 3D, descripciones técnicas y ejemplos de uso real. El motor de renderizado 3D fue construido desde cero en JavaScript puro sobre Canvas 2D (proyección, rotación, luz e interacción), sin depender de librerías como Three.js. Incluye filtros por categoría y buscador de componentes.",
    techs: ["javascript", "html", "css"],
    tags: ["JavaScript", "Canvas 2D", "Motor 3D propio", "HTML5", "CSS3"],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/electro3d.zip",
    challenges:
      "Construir un motor de renderizado 3D propio (proyección, rotación, iluminación) usando únicamente Canvas 2D, sin apoyarse en librerías gráficas existentes.",
    learned:
      "Fundamentos de gráficos 3D (matrices de rotación, proyección, sombreado básico) implementados manualmente en JavaScript, y diseño de una arquitectura de renderizado reutilizable.",
  },
  {
    id: 30,
    emoji: "🎧",
    title: "vxnniSpot — Plataforma de Música y Video (PWA)",
    short:
      "Plataforma de música y video estilo Spotify, construida como PWA con estética cyberpunk.",
    full: "Progressive Web App de música y video con estética cyberpunk, que permite buscar, reproducir y organizar contenido en playlists. Usa la YouTube Data API v3 para búsqueda y la YouTube IFrame API para reproducción legal de audio/video, autenticación propia con contraseñas hasheadas (PBKDF2 vía Web Crypto API) e IndexedDB como base de datos local para usuarios, playlists, likes e historial. Funciona offline mediante Service Worker y Cache API, con Three.js para las animaciones de fondo (partículas y anillos) y Tailwind CSS para la interfaz.",
    techs: ["javascript", "html", "css"],
    tags: [
      "JavaScript",
      "PWA",
      "IndexedDB",
      "Service Worker",
      "Three.js",
      "Tailwind CSS",
      "YouTube API",
    ],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/vxnnispot.zip",
    challenges:
      "Implementar autenticación segura en el cliente (hash de contraseñas con Web Crypto API) y sincronizar la reproducción, cola y estado offline usando IndexedDB y Service Worker.",
    learned:
      "Construcción de una PWA completa (manifest, Service Worker, Cache API), consumo de la YouTube Data API v3 y persistencia local avanzada con IndexedDB.",
  },
  {
    id: 31,
    emoji: "🎓",
    title: "UniVex SaaS v2 — Gestión Universitaria Multi-Tenant",
    short:
      "SaaS multi-tenant listo para producción para la gestión de instituciones educativas.",
    full: "Plataforma SaaS multi-tenant para la administración integral de instituciones educativas: calificaciones con cálculo automático de promedio final mediante triggers de base de datos, control de asistencia, reportes de conducta, citatorios a padres, grupos, materias, inscripciones, dashboards por rol y bitácora de auditoría. Incluye un panel de plataforma ('God Mode') para administrar todos los tenants, facturación por suscripción con Stripe, notificaciones por correo con Nodemailer y aislamiento estricto entre inquilinos (sin fugas de branding ni datos entre escuelas). Backend en Node.js/Express sobre PostgreSQL con autenticación JWT triple (tenant / plataforma / refresh), desplegado con Nginx y PM2 en modo cluster, con script automatizado de instalación para Ubuntu y respaldos programados.",
    techs: ["nodejs"],
    tags: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT",
      "Stripe",
      "Nginx",
      "PM2",
      "Multi-Tenant",
    ],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/univex-saas-production-v2.zip",
    challenges:
      "Garantizar el aislamiento total entre tenants (evitar fugas de datos y branding entre escuelas) y manejar tres tipos de token JWT sin contaminación entre los clientes de la API de plataforma y de tenant.",
    learned:
      "Arquitectura multi-tenant en PostgreSQL, triggers de base de datos para lógica de negocio, integración de pagos recurrentes con Stripe y despliegue en producción con Nginx + PM2.",
  },
  {
    id: 32,
    emoji: "🛒",
    title: "NexusPOS — Punto de Venta SaaS Multi-Tenant",
    short:
      "Sistema de punto de venta y gestión de inventario SaaS, con roles y aislamiento por negocio.",
    full: "Sistema SaaS de punto de venta e inventario para pequeños comercios, con arquitectura multi-tenant y aislamiento de datos por negocio. Incluye caja registradora con múltiples formas de pago (efectivo, tarjeta, transferencia), gestión de inventario por categorías, reportes de ventas con gráficas, generación de tickets y reportes en PDF, y tres niveles de acceso: superadministrador (gestión de todos los negocios), administrador y cajero. Construido con JavaScript vanilla en arquitectura modular (router propio, store, capa de datos), con Tailwind CSS, Chart.js para visualización, jsPDF para documentos y Three.js para el fondo animado.",
    techs: ["javascript"],
    tags: [
      "JavaScript",
      "Tailwind CSS",
      "Chart.js",
      "jsPDF",
      "Three.js",
      "Multi-Tenant",
      "POS",
    ],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/saas-ventas-nexuspos.zip",
    challenges:
      "Construir una arquitectura SPA modular (router, store, capa de datos) sin frameworks, manteniendo el aislamiento de datos entre negocios y la coherencia del inventario tras cada venta.",
    learned:
      "Diseño de una arquitectura frontend modular desde cero, modelado de datos multi-tenant y generación de documentos PDF y reportes gráficos en el navegador.",
  },
  {
    id: 33,
    emoji: "💸",
    title: "¿En qué se me fue el dinero? — App Android de Finanzas",
    short:
      "App Android nativa de finanzas personales, offline-first y con asistente de IA on-device.",
    full: "Aplicación Android nativa de finanzas personales enfocada en registrar gastos en segundos y entender a dónde se va el dinero. Incluye registro inteligente por texto libre (parser local), registro por voz, OCR de tickets on-device con ML Kit, presupuestos con alertas, metas de ahorro, detección heurística de gastos recurrentes y suscripciones, comparativas mensuales y proyecciones. Desarrollada en Kotlin con Jetpack Compose y Material 3, bajo Clean Architecture (presentation/domain/data) con MVVM, Room para persistencia local, Hilt para inyección de dependencias, WorkManager para alertas en segundo plano y Android Keystore para el resguardo de secretos. Diseñada con enfoque offline-first y privacy by design: los datos financieros nunca salen del dispositivo.",
    techs: ["mobile"],
    tags: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Room",
      "Hilt",
      "WorkManager",
      "ML Kit",
      "Clean Architecture",
    ],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/dinero-app-fase3.zip",
    challenges:
      "Diseñar la app como offline-first sin sacrificar funcionalidad, y construir un parser de texto libre y OCR de tickets que funcionaran totalmente en el dispositivo, sin enviar datos financieros a servidores externos.",
    learned:
      "Desarrollo Android moderno con Kotlin y Jetpack Compose, aplicación de Clean Architecture y MVVM en un proyecto real, persistencia con Room y procesamiento on-device con ML Kit.",
  },
  {
    id: 34,
    emoji: "🩺",
    title: "NursingCalc Pro — PWA de Cálculos de Enfermería",
    short:
      "PWA con calculadoras clínicas para personal de enfermería, funcional 100% offline.",
    full: "Progressive Web App con calculadoras clínicas para personal de enfermería: goteo intravenoso, microgotero, tensión arterial (clasificación AHA), presión arterial media, dosificación de insulina, superficie corporal (Mosteller, DuBois y Boyd), clasificación de fiebre, pérdidas insensibles con balance de 24 h e IMC con peso ideal y ajustado. Incluye dashboard con estadísticas, historial de cálculos y sección de referencia de fórmulas y valores normales. Construida con JavaScript vanilla en módulos, Tailwind CSS y Three.js para animaciones de fondo, usando SQLite en el navegador vía sql.js (WebAssembly) como base de datos local y Service Worker para funcionamiento offline completo.",
    techs: ["javascript"],
    tags: [
      "JavaScript",
      "PWA",
      "SQLite (sql.js)",
      "WebAssembly",
      "Service Worker",
      "Tailwind CSS",
      "Three.js",
    ],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/nursingcalc-pro.zip",
    challenges:
      "Implementar correctamente las fórmulas clínicas con validación estricta de los datos de entrada, y ejecutar SQLite dentro del navegador mediante WebAssembly manteniendo la persistencia entre sesiones.",
    learned:
      "Arquitectura modular en JavaScript vanilla, uso de SQLite en el navegador con sql.js/WebAssembly, y desarrollo de PWAs con Service Worker y funcionamiento offline.",
  },
  {
    id: 35,
    emoji: "🏥",
    title: "UACI CALC Pro — Calculadora Clínica PWA",
    short:
      "Segunda versión de la calculadora clínica, empaquetada como PWA instalable de un solo archivo.",
    full: "Variante de la calculadora clínica enfocada en distribución simple: toda la aplicación (interfaz, lógica y módulos de cálculo) vive en un único archivo HTML, lo que permite desplegarla en cualquier hosting estático o incluso abrirla directamente desde el dispositivo. Incluye los mismos módulos de cálculo (goteo, microgotero, tensión arterial, PAM, insulina, superficie corporal, fiebre, pérdidas insensibles e IMC) con tema Medical Dark, sidebar colapsable, indicadores visuales (gauge de fiebre, escala de IMC, zonas de presión arterial) y animación de doble hélice de ADN con Three.js. Persistencia con localStorage limitada a los registros más recientes y Service Worker con estrategia cache-first para funcionar sin conexión.",
    techs: ["javascript"],
    tags: [
      "JavaScript",
      "PWA",
      "Service Worker",
      "localStorage",
      "Three.js",
      "HTML5",
      "CSS3",
    ],
    type: "solo",
    featured: false,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/uaci-clinic.rar",
    challenges:
      "Comprimir una aplicación completa (SPA con múltiples módulos de cálculo) en un solo archivo HTML sin perder mantenibilidad, y manejar el límite de almacenamiento de localStorage sin romper la app.",
    learned:
      "Empaquetado de una SPA autocontenida, estrategias de caché con Service Worker (cache-first y stale-while-revalidate) y manejo defensivo de los límites de almacenamiento del navegador.",
  },
  {
    id: 36,
    emoji: "👗",
    title: "LunaRosa Closet — Catálogo de Tienda de Ropa",
    short:
      "Sitio web de catálogo para una tienda de ropa en Zitácuaro, con pedidos por WhatsApp.",
    full: "Sitio web de catálogo para LunaRosa Closet, una tienda de ropa en Zitácuaro, Michoacán. Permite explorar el catálogo con búsqueda y filtros, ver el detalle de cada prenda en un modal y generar el pedido directamente por WhatsApp con la información del producto precargada. El catálogo se administra desde un solo archivo de datos, soportando precio por prenda o por conjunto (con número de piezas), estado de disponibilidad que marca automáticamente las prendas como vendidas y deshabilita su botón de compra, condición y descripción. Construido como sitio estático con HTML, CSS y JavaScript, sin backend, para que la dueña pueda actualizarlo y publicarlo sin costos de servidor.",
    techs: ["html", "css", "javascript"],
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "WhatsApp API"],
    type: "client",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "https://lunarosacloset-zitacuaro.netlify.app/",
    download: "downloads/LunaRosa_Closet_Web_v3_1.zip",
    challenges:
      "Diseñar un catálogo que la clienta pudiera actualizar por sí misma editando un solo archivo, cubriendo casos reales como precios por conjunto de varias piezas y prendas ya vendidas.",
    learned:
      "Modelado de datos pensado para usuarios no técnicos, integración de pedidos vía WhatsApp e implementación de búsqueda y filtros en el cliente para un proyecto con cliente real.",
  },
  {
    id: 37,
    emoji: "🏥",
    title: "MediCore — SaaS de Gestión Hospitalaria Multi-Tenant",
    short:
      "SaaS multi-tenant de gestión hospitalaria para el mercado mexicano, con 25 roles y 28 módulos.",
    full: "Plataforma SaaS multi-tenant para la administración integral de hospitales y clínicas en México, orientada al cumplimiento normativo (NOM-024, NOM-004, CFDI 4.0 y estándares de interoperabilidad HL7/FHIR). Incluye 25 roles de usuario y 28 módulos sobre un esquema PostgreSQL de 26 tablas. Los documentos y archivos clínicos se almacenan en MinIO con cifrado AES-256-GCM, la comunicación en tiempo real se maneja con Socket.io, Redis se usa para sesiones y caché, y se generan documentos PDF con código QR mediante PDFKit y QRCode.",
    techs: ["nodejs"],
    tags: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "MinIO",
      "Socket.io",
      "AES-256-GCM",
      "Multi-Tenant",
      "NOM-024",
      "HL7/FHIR",
    ],
    type: "solo",
    featured: true,
    github: "https://github.com/vannidev-crypto",
    live: null,
    url: "",
    download: "downloads/medicore_saas_v1.0.0.zip",
    challenges:
      "Modelar 25 roles y 28 módulos con aislamiento estricto entre hospitales (tenants), proteger los archivos clínicos con cifrado AES-256-GCM y alinear el sistema con normativas mexicanas de expediente clínico y facturación.",
    learned:
      "Diseño de arquitectura multi-tenant con PostgreSQL, cifrado de archivos en almacenamiento de objetos (MinIO), control de acceso basado en roles a gran escala y requisitos normativos del sector salud en México.",
  },
  {
    id: 38,

    emoji: "💼",

    title: "ZitaJobs — Plataforma de Empleo Local",

    short:
      "Plataforma web full-stack para conectar candidatos y empresas con oportunidades laborales en H. Zitácuaro, Michoacán.",

    full: "Plataforma web full-stack desarrollada para facilitar la búsqueda y publicación de oportunidades laborales en H. Zitácuaro, Michoacán. El sistema permite gestionar perfiles de candidatos y empresas, así como administrar información relacionada con oportunidades de empleo. El frontend fue desarrollado utilizando HTML5, CSS3 y JavaScript, mientras que el backend utiliza Node.js y Express para proporcionar la lógica de negocio y las APIs REST. La persistencia de datos se implementa mediante PostgreSQL y el proyecto fue preparado para funcionar en un entorno de producción utilizando Supabase como servicio de base de datos, Vercel para el despliegue del frontend y Render para el backend. El código fuente y el control de versiones se gestionan mediante Git y GitHub.",

    techs: ["nodejs"],

    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase",
      "Vercel",
      "Render",
      "Git",
      "GitHub",
      "REST API",
      "Full-Stack",
      "Responsive Design",
      "Cloud Deployment",
    ],

    type: "solo",

    featured: true,

    github: "https://github.com/vannidev-crypto/zitajobs",

    live: "https://zitajobs-frontend.vercel.app/",

    url: "https://zitajobs-frontend.vercel.app/",

    download: "",

    challenges:
      "Llevar una aplicación web desarrollada inicialmente en un entorno local hasta un entorno de producción, separando correctamente el frontend, backend y base de datos. El proceso implicó configurar el despliegue del frontend en Vercel, alojar el backend de Node.js en Render, conectar la aplicación con PostgreSQL mediante Supabase, configurar variables de entorno y resolver las diferencias entre el entorno de desarrollo local y producción.",

    learned:
      "Experiencia práctica en el ciclo completo de desarrollo y deployment de una aplicación web full-stack, incluyendo desarrollo con JavaScript, construcción de APIs con Node.js y Express, trabajo con PostgreSQL, control de versiones con Git y GitHub, configuración de variables de entorno y despliegue de servicios independientes mediante Vercel, Render y Supabase.",
  },
  {
    id: 39,

    emoji: "📡",

    title: "NetGlass Pro — Analizador de Red en Tiempo Real",

    short:
      "Aplicación de escritorio para Windows que analiza tu red local en tiempo real: dispositivos conectados, tráfico, WiFi y velocidad de internet.",

    full: "Aplicación de escritorio para Windows que analiza la red local en tiempo real, con una interfaz tipo Liquid Glass y fondo animado con Three.js. El backend está construido en Node.js puro (sin frameworks), con una arquitectura modular separada en colectores, parsers y una capa de seguridad propia: valida las cabeceras Host y Origin contra DNS rebinding, ejecuta los comandos del sistema sin pasar por una shell (evitando inyección de comandos) y sirve los archivos estáticos con cabeceras de seguridad (CSP, X-Frame-Options, nosniff). El descubrimiento de dispositivos combina la tabla ARP de Windows con un escaneo activo de la subred: consultas NetBIOS para equipos Windows, consultas mDNS unicast para iPhones, Android, Chromecasts y dispositivos IoT, DNS inverso como respaldo, y una lista curada de fabricantes por prefijo de MAC cuando no hay nombre disponible. La comunicación en tiempo real entre backend y frontend se maneja con WebSockets, y se incluye un test de velocidad de internet (ping, bajada y subida) que mide la conexión real del usuario. El proyecto cuenta con más de 35 pruebas automatizadas (node:test) que cubren los parsers, la seguridad del servidor y la lógica de descubrimiento de dispositivos.",

    techs: ["nodejs"],

    tags: [
      "Node.js",
      "WebSocket",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Three.js",
      "UDP Sockets",
      "mDNS",
      "NetBIOS",
      "Networking",
      "Security",
      "Real-Time",
      "Desktop App",
      "Windows",
    ],

    type: "solo",

    featured: false,

    github: "",

    live: "",

    url: "",

    download: "downloads/netglass-pro.zip",

    challenges:
      "Reorganizar un proyecto monolítico (todo el frontend en un solo archivo HTML, sin separación de responsabilidades en el backend) en una arquitectura modular y mantenible, sin romper la funcionalidad existente. El mayor reto técnico fue implementar un descubrimiento de dispositivos confiable: la tabla ARP de Windows por sí sola no muestra todos los equipos de la red, así que fue necesario implementar desde cero un cliente NetBIOS y un cliente mDNS (incluyendo descompresión de nombres DNS comprimidos) sobre sockets UDP crudos, además de cerrar varias vulnerabilidades de seguridad reales: inyección de comandos a través del SSID de WiFi, exposición de la contraseña WiFi a cualquier sitio web abierto en el navegador, y un path traversal en el servidor de archivos estáticos.",

    learned:
      "Experiencia práctica en programación de redes de bajo nivel con Node.js: sockets UDP crudos, implementación de protocolos (NetBIOS Node Status, mDNS/DNS con compresión de nombres), y ejecución segura de comandos del sistema con execFile. También en hardening de aplicaciones web locales: Content Security Policy, protección contra DNS rebinding, validación de Origin en WebSockets y prevención de path traversal. Además, diseño de arquitecturas en tiempo real con WebSockets, testing con node:test (incluyendo pruebas de red reales contra respondedores UDP simulados) y refactorización de un proyecto existente hacia una estructura modular por capas (colectores, parsers, seguridad, servidor).",
  },
  {
    id: 40,

    emoji: "👗",

    title: "Shop SA&MA — Catálogo Web para Tienda de Ropa (Demo v1)",

    short:
      "Versión de muestra (v1) de un catálogo web para una tienda de ropa en H. Zitácuaro, Michoacán, con pedidos por WhatsApp y fondo 3D interactivo, construida como propuesta para el cliente.",

    full: "Versión de muestra (v1) desarrollada como propuesta para Shop SA&MA, un local de venta de ropa para mujer en H. Zitácuaro, Michoacán. Esta primera versión fue construida para que el cliente pudiera ver cómo quedaría su presencia en línea antes de definir los detalles finales, por lo que las prendas, fotos y datos de contacto son de ejemplo. La página presenta la marca con una identidad visual basada en su logo (rosa, dorado y negro) y muestra un catálogo de prendas con galería de fotos, tallas, precio y estado (disponible o vendido), con filtros para consultar cada categoría. Cada prenda incluye un botón que abre WhatsApp con un mensaje prellenado, de modo que la clienta pueda preguntar por disponibilidad en un solo toque. El frontend fue construido con HTML5, Tailwind CSS y JavaScript puro, y el hero incorpora una escena 3D de corazones flotantes con Three.js que se desactiva automáticamente si el dispositivo no lo soporta o si el usuario prefiere menos movimiento. El catálogo se alimenta de un archivo JSON, lo que permitiría a la dueña del negocio agregar o marcar prendas como vendidas sin tocar el código, y los datos del negocio (WhatsApp, redes, dirección y horario) se configuran en un solo archivo. El sitio es responsive, accesible y sigue buenas prácticas de seguridad en el navegador, como Content Security Policy, renderizado sin innerHTML y validación de datos y enlaces. Tras la retroalimentación del cliente, se planean ajustes y una versión final con su contenido real.",

    techs: ["javascript"],

    tags: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "JavaScript",
      "Three.js",
      "JSON",
      "WhatsApp API",
      "Responsive Design",
      "Accesibilidad",
      "Content Security Policy",
      "E-commerce",
      "Landing Page",
      "Demo",
      "v1",
    ],

    type: "solo",

    featured: false,

    github: "",

    live: "https://shop-sa-ma.netlify.app/",

    url: "https://shop-sa-ma.netlify.app/",

    download: "downloads/shop-sama.zip",

    challenges:
      "Crear una propuesta visual atractiva y fiel a la identidad de la marca antes de contar con el contenido real del negocio, de modo que el cliente pudiera imaginar el resultado final. Esto implicó diseñar una estructura fácil de personalizar, con catálogo y datos del negocio separados del código, cargar y validar los productos desde un JSON, renderizar la interfaz de manera segura sin innerHTML, mantener un buen rendimiento en celulares con la escena 3D y garantizar que la página siguiera funcionando aunque WebGL no estuviera disponible.",

    learned:
      "Experiencia práctica en el desarrollo de una demo para un cliente real: presentar una propuesta funcional en una primera versión, construir un catálogo dinámico con JavaScript puro, integrar pedidos por WhatsApp mediante enlaces con mensaje prellenado, usar Three.js con degradación elegante, aplicar Tailwind CSS con una paleta personalizada derivada de un logo, implementar medidas de seguridad en el frontend (CSP y validación de datos) y organizar el proyecto para poder iterar fácilmente con la retroalimentación del cliente.",
  },
  {
    id: 41,

    emoji: "⭐",

    title:
      "Brillo de Estrellas — Catálogo Web para Tienda de Ropa y Accesorios (Demo v1)",

    short:
      "Versión de muestra (v1) de un catálogo web para una tienda de ropa, cosméticos, bisutería y accesorios en H. Zitácuaro, Michoacán, con pedidos por WhatsApp y estrellas 3D interactivas, construida como propuesta para el cliente.",

    full: "Versión de muestra (v1) desarrollada como propuesta para Brillo de Estrellas, un negocio de ropa, cosméticos, bisutería y accesorios con dos sucursales en H. Zitácuaro, Michoacán. Esta primera versión fue construida para que el cliente pudiera ver cómo quedaría su presencia en línea antes de definir los detalles finales, por lo que las prendas y fotos son de ejemplo. La página presenta la marca con una identidad visual rosa, lila y dorada, y muestra un catálogo de prendas con galería de fotos, tallas, precio y estado (disponible o vendido), con filtros para consultar cada categoría. Cada prenda incluye un botón que abre WhatsApp con un mensaje prellenado con el nombre, precio y talla, para que la clienta pregunte por disponibilidad en un solo toque, además de accesos al grupo de ventas y a las redes sociales. Incluye una sección con la ubicación de ambas sucursales, enlaces a Google Maps y horarios de atención. El frontend fue construido con HTML5, Tailwind CSS y JavaScript puro, y el hero incorpora una escena 3D de estrellas flotantes con Three.js que se desactiva automáticamente si el dispositivo no lo soporta o si el usuario prefiere menos movimiento. El catálogo se alimenta de un archivo JSON, lo que permitiría al negocio agregar o marcar prendas como vendidas sin tocar el código, y los números y enlaces se configuran en un solo archivo. El sitio es responsive, accesible y sigue buenas prácticas de seguridad en el navegador, como Content Security Policy, renderizado sin innerHTML y validación de datos y enlaces, e incluye un script opcional para ofuscar el JavaScript antes de publicar. Tras la retroalimentación del cliente, se planean ajustes y una versión final con su contenido real.",

    techs: ["javascript"],

    tags: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "JavaScript",
      "Three.js",
      "JSON",
      "WhatsApp API",
      "Responsive Design",
      "Accesibilidad",
      "Content Security Policy",
      "E-commerce",
      "Landing Page",
      "Demo",
      "v1",
    ],

    type: "solo",

    featured: false,

    github: "",

    live: "https://brillo-de-estrellas.netlify.app/",

    url: "https://brillo-de-estrellas.netlify.app/",

    download: "downloads/brillo-de-estrellas.zip",

    challenges:
      "Crear una propuesta visual atractiva y fiel a la identidad de la marca antes de contar con el contenido real del negocio, de modo que el cliente pudiera imaginar el resultado final. Esto implicó diseñar una estructura fácil de personalizar, con catálogo y datos del negocio separados del código, cargar y validar los productos desde un JSON, renderizar la interfaz de manera segura sin innerHTML, mantener un buen rendimiento en celulares con la escena 3D y garantizar que la página siguiera funcionando aunque WebGL no estuviera disponible.",

    learned:
      "Experiencia práctica en el desarrollo de una demo para un cliente real: presentar una propuesta funcional en una primera versión, construir un catálogo dinámico con JavaScript puro, integrar pedidos por WhatsApp mediante enlaces con mensaje prellenado, usar Three.js con degradación elegante, aplicar Tailwind CSS con una paleta personalizada, implementar medidas de seguridad en el frontend (CSP, validación de datos y ofuscación opcional) y organizar el proyecto para poder iterar fácilmente con la retroalimentación del cliente.",
  },
  {
    id: 42,

    emoji: "🚀",

    title: "vanninndev-web — Landing Page de Servicios de Desarrollo Web",

    short:
      "Landing page responsive para ofrecer mis servicios de páginas web y sistemas a la medida, con escena 3D en Three.js, modo oscuro y claro, y vistas previas en vivo de mis proyectos desplegados.",

    full: "Landing page de servicios construida para presentar y ofrecer mi trabajo como desarrollador: desde páginas web y catálogos hasta sistemas completos, apps móviles y PWA. El hero incorpora una escena 3D con Three.js (red de nodos, ventanas de navegador y símbolos de código flotando) que reacciona al mouse, se pausa cuando no es visible y se desactiva si el dispositivo no soporta WebGL o si el usuario prefiere menos movimiento. La página incluye secciones de servicios, proyectos, proceso de trabajo, tecnologías, seguridad, paquetes, preguntas frecuentes y contacto, con animaciones de entrada con Animate.css, contadores, efecto de escritura y un marquee de tecnologías. Soporta modo oscuro y claro, respeta la preferencia del sistema y evita el parpadeo de tema al cargar. La sección de proyectos muestra la vista previa real de cada sitio desplegado mediante iframes escalados, sin imágenes de relleno, y permite abrirlos en un modal con selector de tamaño (escritorio, tablet y móvil); los sistemas sin demo pública se muestran con una tarjeta de arquitectura. Todo el contenido editable (contacto, estadísticas y proyectos) vive en un solo archivo de configuración. Está hecha con HTML5, CSS3 y JavaScript puro, sin proceso de build, con Material Symbols y Bootstrap Icons para la iconografía. En seguridad aplica Content-Security-Policy y cabeceras HTTP (X-Frame-Options, nosniff, HSTS, Referrer-Policy, Permissions-Policy), renderizado sin innerHTML, aceptación únicamente de URLs https, iframes con sandbox, y un formulario con validación, límites de longitud, honeypot anti-spam y enfriamiento entre envíos que abre el cliente de correo del usuario. Incluye SEO técnico (etiquetas Open Graph, canonical, sitemap, robots.txt y security.txt), accesibilidad (enlace para saltar al contenido, foco visible, trampa de foco en el modal y soporte de prefers-reduced-motion) y despliegue continuo en Netlify conectado a GitHub.",

    techs: ["javascript", "html", "css"],

    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Three.js",
      "Animate.css",
      "Material Symbols",
      "Bootstrap Icons",
      "Dark / Light Mode",
      "Responsive Design",
      "Accesibilidad",
      "Content Security Policy",
      "SEO",
      "Landing Page",
      "Netlify",
      "GitHub",
    ],

    type: "solo",

    featured: true,

    github: "https://github.com/vannidev-crypto/vanninndev-web",

    live: "https://vanninndev-web.netlify.app/",

    url: "https://vanninndev-web.netlify.app/",

    download: "downloads/landing-dev.zip",

    challenges:
      "Mostrar mis proyectos reales sin usar capturas de relleno, incrustando sitios en vivo como vista previa y escalándolos correctamente en tarjetas de distintos tamaños, cuidando que cargaran solo al acercarse a la pantalla para no afectar el rendimiento. Integrar una escena 3D llamativa que se mantuviera fluida en celulares, se pausara fuera de pantalla y degradara con elegancia sin WebGL. Además, hacer que el sitio fuera seguro aun siendo estático: definir una Content-Security-Policy compatible con las librerías externas, generar todo el contenido dinámico sin innerHTML, restringir los iframes con sandbox y proteger el formulario sin depender de un backend.",

    learned:
      "Diseño de una landing orientada a conversión con una paleta y un sistema de temas oscuro/claro basado en variables CSS, y uso de Three.js con pausa por visibilidad y degradación elegante. Aprendí a incrustar sitios externos de forma segura con iframes y sandbox, a definir cabeceras de seguridad y CSP para hosting estático, a construir interfaces con textContent en lugar de innerHTML, y a aplicar buenas prácticas de accesibilidad y SEO técnico. También practiqué el flujo completo de publicación con Git y GitHub y despliegue continuo en Netlify.",
  },
  {
    id: 43,

    emoji: "🌸",

    title: "LunaRosa Closet — Tienda Online con Panel Administrativo",

    short:
      "Plataforma de comercio electrónico para una boutique de ropa, con catálogo dinámico, panel administrativo privado, gestión de prendas, fotografías, precios, tallas e inventario individual. Integración con Supabase y despliegue continuo mediante GitHub y Vercel.",

    full: "Plataforma web de comercio electrónico desarrollada para LunaRosa Closet, diseñada para digitalizar la exhibición y administración de un catálogo de prendas de vestir. El proyecto conserva la identidad visual y el diseño original de la boutique, transformando una página de catálogo estático en una tienda dinámica conectada a una infraestructura backend en la nube. Incluye una tienda pública donde los visitantes pueden explorar las prendas, consultar fotografías, precios, tallas, descripciones y disponibilidad, además de contactar directamente con la boutique mediante WhatsApp para realizar sus compras. Incorpora un panel administrativo privado con autenticación mediante Supabase Auth, desde el cual un administrador puede registrar nuevas prendas, editar información, actualizar precios, administrar tallas, controlar la disponibilidad, marcar productos como vendidos y gestionar fotografías. Implementa un modelo de inventario individual para administrar prendas como piezas únicas, junto con una nomenclatura comercial personalizada mediante códigos secuenciales RL-001, RL-002, RL-003, manteniendo UUID independientes como identificadores internos de la base de datos. La persistencia de información se realiza mediante PostgreSQL en Supabase, mientras que Supabase Storage almacena las fotografías de los productos. Se implementan políticas de seguridad Row Level Security (RLS) para restringir las operaciones administrativas y permitir la consulta pública del catálogo. También incorpora un mecanismo de importación para migrar el catálogo original, incluyendo productos, información comercial y fotografías, hacia la nueva infraestructura. El frontend está desarrollado con HTML5, CSS3 y JavaScript, sin requerir un proceso de compilación. El control de versiones se realiza mediante Git y GitHub, con despliegue continuo en Vercel. La arquitectura separa la presentación pública, la administración y los servicios de datos, facilitando el mantenimiento y la incorporación de futuras funcionalidades comerciales.",

    techs: ["javascript", "html", "css"],

    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Supabase",
      "PostgreSQL",
      "Supabase Auth",
      "Supabase Storage",
      "Row Level Security",
      "CRUD",
      "Panel Administrativo",
      "E-commerce",
      "Gestión de Inventario",
      "Catálogo Dinámico",
      "Carga de Imágenes",
      "Integración con WhatsApp",
      "Autenticación",
      "Git",
      "GitHub",
      "Vercel",
      "Responsive Design",
      "Cloud Deployment",
    ],

    type: "solo",

    featured: true,

    github: "https://github.com/vannidev-crypto/lunarosa-closet",

    live: "https://lunarosa-closet.vercel.app/",

    url: "https://lunarosa-closet.vercel.app/",

    download: "",

    challenges:
      "Transformar una tienda originalmente estática en una plataforma administrable sin perder su identidad visual, catálogo ni fotografías existentes. Diseñar una arquitectura que permitiera gestionar prendas individuales con identificadores comerciales personalizados, manteniendo separados los UUID internos de la base de datos. Implementar la autenticación del administrador y políticas RLS para proteger las operaciones de escritura, además de integrar la carga y almacenamiento de fotografías en Supabase Storage. Otro desafío fue desarrollar un mecanismo de importación para migrar el catálogo anterior a la nueva estructura de datos, conservando la información comercial, las imágenes y la disponibilidad de los productos. Finalmente, conectar el repositorio de GitHub con Vercel para automatizar el despliegue de las actualizaciones del frontend.",

    learned:
      "Adquirí experiencia práctica en la transformación de un sitio estático en una aplicación web dinámica conectada a servicios backend administrados. Fortalecí mis conocimientos de PostgreSQL, diseño de tablas, relaciones, funciones y triggers, así como autenticación con Supabase Auth y políticas de seguridad Row Level Security. Aprendí a integrar almacenamiento de archivos en la nube mediante Supabase Storage, implementar operaciones CRUD, gestionar inventarios de piezas individuales y diseñar mecanismos de migración de catálogos existentes. También reforcé mis habilidades en arquitectura frontend, integración de servicios mediante JavaScript, control de versiones con Git y GitHub y despliegue continuo en Vercel.",
  },
];

// Type labels
const TYPE_META = {
  solo: { label: "👤 Solo", cls: "solo" },
  team: { label: "👥 Equipo", cls: "team" },
  school: { label: "🎓 Escolar", cls: "school" },
  client: { label: "💼 Cliente", cls: "client" },
};

window.PROJECTS = PROJECTS;
window.TYPE_META = TYPE_META;
