import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  Rocket,
  Code2,
  Database,
  Palette,
  CreditCard,
  Globe,
  CheckCircle2,
  Circle,
  Copy,
  Check,
  X,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Search,
  Sun,
  Moon,
  BookOpen,
  Wrench,
  Terminal,
  ListChecks,
  Lightbulb,
  AlertTriangle,
  ArrowRight,
  Play,
  Layers,
  Zap,
  Award,
  RotateCcw,
  ShoppingBag,
  Flame,
  Clock,
  ExternalLink,
  Heart,
  Plus,
  Send,
  SearchCheck,
  Download,
  Share2,
  FileCode2,
  ShieldCheck
} from 'lucide-react';

// ============================================================================
// LOGOTIPO OFICIAL SVG DE "VIBECODERS BY LIZ"
// ============================================================================

const OFFICIAL_LOGO_SVG_STRING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
  <defs>
    <linearGradient id="vclGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7C3AED"/>
      <stop offset="55%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="vclInner" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#F5F3FF" stop-opacity="1"/>
    </linearGradient>
  </defs>
  <rect x="6" y="6" width="108" height="108" rx="30" fill="url(#vclGrad)"/>
  <rect x="10" y="10" width="100" height="100" rx="26" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="2"/>
  <path d="M44 45L28 60L44 75" stroke="url(#vclInner)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M76 45L92 60L76 75" stroke="url(#vclInner)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M60 36C60 50 50 60 36 60C50 60 60 70 60 84C60 70 70 60 84 60C70 60 60 50 60 36Z" fill="#FDE68A"/>
  <circle cx="86" cy="34" r="5" fill="#FDE68A"/>
</svg>`;

const BrandLogoMark = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Logotipo oficial de vibecoders by liz"
  >
    <defs>
      <linearGradient id="vclGradUI" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7C3AED" />
        <stop offset="55%" stopColor="#4F46E5" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
      <linearGradient id="vclInnerUI" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#F5F3FF" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="108" height="108" rx="30" fill="url(#vclGradUI)" />
    <rect
      x="10"
      y="10"
      width="100"
      height="100"
      rx="26"
      stroke="#FFFFFF"
      strokeOpacity="0.28"
      strokeWidth="2"
    />
    {/* Corchetes de código */}
    <path
      d="M44 45L28 60L44 75"
      stroke="url(#vclInnerUI)"
      strokeWidth="7.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M76 45L92 60L76 75"
      stroke="url(#vclInnerUI)"
      strokeWidth="7.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Destello central de creatividad IA */}
    <path
      d="M60 36C60 50 50 60 36 60C50 60 60 70 60 84C60 70 70 60 84 60C70 60 60 50 60 36Z"
      fill="#FDE68A"
    />
    <circle cx="86" cy="34" r="5" fill="#FDE68A" />
  </svg>
);

const SEO_HEAD_SNIPPET = `<!-- Meta Etiquetas SEO Principales para vibecoders by liz -->
<title>vibecoders by liz | Aprende Vibe Coding y Crea Apps con IA</title>
<meta name="description" content="Domina el Vibe Coding paso a paso. Aprende a crear páginas web, apps, bases de datos y pagos con Inteligencia Artificial sin barreras técnicas." />
<meta name="keywords" content="vibecoders by liz, vibe coding, crear apps con IA, programar con inteligencia artificial, curso vibe coding en español" />
<meta name="robots" content="index, follow" />

<!-- Open Graph (WhatsApp, Instagram, LinkedIn, Facebook) -->
<meta property="og:type" content="website" />
<meta property="og:title" content="vibecoders by liz | De la idea al producto funcional con IA" />
<meta property="og:description" content="Plataforma interactiva con 6 módulos prácticos y +20 prompts listos para construir productos digitales con IA." />
<meta property="og:site_name" content="vibecoders by liz" />

<!-- Twitter / X Cards -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="vibecoders by liz | Aprende Vibe Coding" />
<meta name="twitter:description" content="Crea proyectos reales con IA paso a paso, sin barreras técnicas." />`;

// ============================================================================
// DATOS EDUCATIVOS COMPLETOS (6 MÓDULOS, DEMOS HERO, PROMPTS Y GLOSARIO)
// ============================================================================

const HERO_DEMOS = [
  {
    id: 'habits',
    label: 'App de Hábitos',
    icon: Flame,
    badge: 'Productividad',
    prompt:
      'Crea una tarjeta minimalista de seguimiento de hábitos diarios para estudiantes. Incluye racha de días con icono de fuego, 3 hábitos interactivos que se puedan marcar y una barra de progreso animada en morado.',
    uiPreview: {
      title: 'Mi Racha Diaria',
      streak: '12 días seguidos',
      items: [
        { id: 'h1', text: 'Leer 20 mins antes de dormir', done: true },
        { id: 'h2', text: 'Practicar Vibe Coding 30 mins', done: true },
        { id: 'h3', text: 'Tomar 2 litros de agua', done: false }
      ]
    }
  },
  {
    id: 'jewelry',
    label: 'Tienda de Joyería',
    icon: ShoppingBag,
    badge: 'E-Commerce',
    prompt:
      'Diseña una tarjeta de producto moderna para una marca juvenil de accesorios hechos a mano. Muestra etiqueta "Nuevo Drop", precio claro, selector de talla y un botón interactivo de añadir al carrito con contador.',
    uiPreview: {
      title: 'Anillo Aura Silver 925',
      subtitle: 'Edición limitada • Envío gratis',
      price: '$24.00 USD',
      sizes: ['S', 'M', 'L'],
      tag: 'Nuevo Drop'
    }
  },
  {
    id: 'study',
    label: 'Tracker de Estudio',
    icon: Clock,
    badge: 'Enfoque',
    prompt:
      'Construye un mini temporizador Pomodoro visual para preparar exámenes. Debe permitir elegir sesiones de 25 o 50 minutos, iniciar/pausar y mostrar el tema actual de estudio con estética limpia.',
    uiPreview: {
      title: 'Sesión de Enfoque',
      topic: 'Diseño de Interfaces con IA',
      presets: [25, 50]
    }
  }
];

const MODULES_DATA = [
  {
    id: 1,
    number: '01',
    title: 'Fundamentos del Vibecoding',
    shortDesc: 'Cambia el chip: piensa como director creativo, aprende cómo se estructura una app real y comunícate con claridad con la IA.',
    duration: '35 min',
    level: 'Principiante',
    iconName: 'Sparkles',
    accentColor: 'from-violet-600 to-indigo-600',
    guide: {
      intro:
        'Hacer Vibe Coding no significa "pedirle algo mágico a la IA y cruzar los dedos". Significa convertirte en el Director Creativo y Arquitecto de tu producto digital, mientras la IA actúa como tu equipo de ingeniería ultrarrápido.',
      concepts: [
        {
          title: 'La regla de las 3 capas de toda App',
          desc: 'Cualquier web o app tiene: 1) Frontend (lo que ves y tocas: botones, colores, textos), 2) Backend (el cerebro invisible que procesa reglas) y 3) Base de Datos (la memoria donde se guardan usuarios, notas o compras).'
        },
        {
          title: 'Contexto antes que código',
          desc: 'La IA no lee tu mente. Si dices "hazme una app de música", hará algo genérico. Si dices "hazme un reproductor lo-fi para estudiar con temporizador y sonidos de lluvia para estudiantes", obtendrás oro puro.'
        },
        {
          title: 'Iteración en bloques pequeños',
          desc: 'Nunca pidas 20 funciones a la vez. Construye primero el esqueleto visual, luego la interactividad básica, después los datos y al final los detalles estéticos.'
        }
      ],
      mistakes: [
        'Pedir cambios gigantes sin probar lo anterior ("agrega login, pagos, chat y modo oscuro todo junto").',
        'Decir "no funciona, arréglalo" sin explicar qué botón presionaste o qué mensaje de error apareció.',
        'Olvidar especificar quién usará la app (niños, gamers, emprendedores, estudiantes).'
      ],
      proTip:
        'Habla con la IA como si le explicaras tu idea a un amigo diseñador muy talentoso en una cafetería: describe qué ve el usuario al entrar y qué pasa cuando hace clic en cada botón.'
    },
    exercise: {
      title: 'Tu Primer Mapa Mental de Producto (Blueprint)',
      objective:
        'Definir con precisión quirúrgica una micro-aplicación web de una sola pantalla antes de escribir una sola línea de código.',
      steps: [
        'Elige una necesidad real tuya o de tus amigos (ej. dividir gastos de una salida, organizar tareas de clase, generador de ideas para TikTok).',
        'Escribe en 3 líneas: ¿Quién la usa?, ¿Qué problema resuelve en 10 segundos? y ¿Cuál es la acción principal de la pantalla?',
        'Abre tu herramienta de IA favorita y pídele que te proponga la estructura visual (wireframe en texto) antes de generar código.',
        'Revisa su propuesta y pídele quitar todo lo que sobre para que sea ultra fácil de usar desde el celular.'
      ],
      deliverable: 'Un esquema claro de 3 secciones (Encabezado, Zona Interactiva Principal y Resumen/Resultado) listo para construir en el Módulo 2.'
    },
    prompts: [
      {
        type: 'Creación',
        title: 'Prompt de Arquitecto de Ideas',
        description: 'Úsalo al inicio de cualquier proyecto para que la IA entienda tu visión y te ayude a estructurarla.',
        code: `Actúa como un diseñador de producto senior y mentor de desarrollo web. Quiero crear una aplicación web llamada "[NOMBRE DE TU IDEA]" pensada para [PÚBLICO OBJETIVO, ej. jóvenes creadores].

El objetivo principal es que el usuario pueda [ACCIÓN PRINCIPAL] en menos de 30 segundos.

Antes de escribir código, respóndeme con:
1. Las 3 funcionalidades esenciales para la primera versión (MVP).
2. Qué secciones visuales tendrá la pantalla principal.
3. Qué datos necesitamos guardar en el navegador.
Mantén todo simple, moderno y enfocado en una gran experiencia móvil.`
      },
      {
        type: 'Debugging',
        title: 'Prompt de Traductor de Errores',
        description: 'Cuando algo se rompa y no entiendas el mensaje técnico, pega esto junto al error.',
        code: `Me apareció este error en mi proyecto y quiero entenderlo sin tecnicismos complicados:
"[PEGA AQUÍ EL MENSAJE DE ERROR]"

Explícame en 3 puntos sencillos:
1. Qué significa este error en español cotidiano.
2. Por qué ocurrió probablemente.
3. El código exacto corregido para solucionarlo sin romper el resto de mi aplicación.`
      }
    ],
    checklist: [
      'Entiendo la diferencia entre Frontend (visual), Backend (lógica) y Base de Datos (memoria).',
      'Tengo definida una idea concreta de proyecto personal para construir durante el curso.',
      'Sé cómo darle contexto claro a la IA (público, objetivo y estilo) antes de pedir código.',
      'Probé pedirle a la IA una estructura previa antes de saltar directo al código.'
    ]
  },
  {
    id: 2,
    number: '02',
    title: 'Del Prompt al Producto',
    shortDesc: 'Redacta un PRD exprés en 5 minutos y transforma tu idea en un primer prototipo funcional e interactivo desde cero.',
    duration: '45 min',
    level: 'Principiante',
    iconName: 'Rocket',
    accentColor: 'from-indigo-600 to-blue-600',
    guide: {
      intro:
        'Un PRD (Documento de Requisitos de Producto) suena muy corporativo, pero en el mundo del Vibe Coding es simplemente tu "receta maestra". Es el documento corto que le das a la IA para que construya exactamente lo que imaginaste.',
      concepts: [
        {
          title: 'Anatomía de un PRD Exprés',
          desc: 'Solo necesita 4 bloques: 1) Nombre y vibra visual, 2) Flujo del usuario paso a paso, 3) Componentes clave (formularios, tarjetas, filtros) y 4) Reglas de negocio (qué pasa si un campo está vacío).'
        },
        {
          title: 'El poder del "First Working Version"',
          desc: 'Tu primera meta no es la perfección estética, es que los botones hagan algo real: agregar elementos, filtrarlos, calcular resultados o cambiar de estado.'
        },
        {
          title: 'Datos de ejemplo realistas (Mock Data)',
          desc: 'Pídele siempre a la IA que rellene tu prototipo con 4 o 5 ejemplos reales en español (nada de "Item 1, Item 2"). Así podrás sentir cómo se ve tu producto con vida.'
        }
      ],
      mistakes: [
        'Dejar campos o botones "de adorno" que no hacen nada al hacer clic.',
        'No pedir persistencia básica (como guardar en el navegador) y perder todo al recargar la página.',
        'Reescribir todo el proyecto desde cero cuando solo querías cambiar un botón.'
      ],
      proTip:
        'Incluye siempre en tu prompt inicial: "Incluye 4 ejemplos precargados realistas en español para que la interfaz se vea viva desde el primer segundo".'
    },
    exercise: {
      title: 'Construye tu Primer Prototipo Funcional (MVP)',
      objective:
        'Generar una aplicación funcional de una página donde el usuario pueda crear, ver, filtrar y eliminar elementos con datos guardados automáticamente.',
      steps: [
        'Toma la idea que definiste en el Módulo 1.',
        'Usa el "Prompt de PRD Exprés" de la pestaña siguiente rellenando los espacios entre corchetes.',
        'Ejecuta el código generado y prueba cada botón como si fueras un usuario nuevo.',
        'Pide una mejora iterativa: agrega un buscador rápido o un contador de estadísticas en la parte superior.'
      ],
      deliverable: 'Un prototipo navegable y funcional en pantalla donde todas las acciones principales responden en tiempo real.'
    },
    prompts: [
      {
        type: 'Creación',
        title: 'Prompt Maestro: PRD Exprés a Código',
        description: 'Genera una primera versión sólida, interactiva y con datos de prueba realistas.',
        code: `Crea una aplicación web completa y responsiva llamada "[NOMBRE]" usando React y Tailwind CSS.

PROPÓSITO:
Una herramienta para [DESCRIPCIÓN BREVE] diseñada para [AUDIENCIA].

FUNCIONALIDADES OBLIGATORIAS:
1. Un formulario limpio para añadir nuevos elementos con: [CAMPO 1], [CAMPO 2] y [CATEGORÍA].
2. Una cuadrícula de tarjetas donde se muestren los elementos creados.
3. Filtros por categoría y un buscador en tiempo real.
4. Botón para marcar como completado/favorito y botón para eliminar.
5. Guarda automáticamente todos los cambios en localStorage para que no se borren al recargar.

DETALLES IMPORTANTES:
- Precarga 4 ejemplos realistas en español para que no se vea vacío al iniciar.
- Asegúrate de que todos los botones funcionen de verdad, sin simulaciones.`
      },
      {
        type: 'Debugging',
        title: 'Prompt de Ajuste Quirúrgico (Sin romper nada)',
        description: 'Ideal para agregar una función nueva manteniendo intacto todo lo que ya funciona bien.',
        code: `La aplicación actual funciona muy bien, NO cambies el diseño general ni borres las funciones existentes.

Quiero hacer únicamente esta mejora puntual:
[DESCRIBE LA MEJORA, ej. "Añadir un contador arriba que muestre cuántos elementos hay en total y cuántos están completados"].

Devuélveme el código completo actualizado asegurándote de mantener intacto el almacenamiento en localStorage y el diseño responsivo.`
      }
    ],
    checklist: [
      'Redacté mi PRD exprés con objetivo, audiencia y funcionalidades claras.',
      'Mi prototipo tiene al menos 3 interacciones reales (crear, filtrar, marcar o borrar).',
      'La aplicación incluye ejemplos precargados en español que muestran su valor al instante.',
      'Los datos permanecen guardados si actualizo la pestaña del navegador.'
    ]
  },
  {
    id: 3,
    number: '03',
    title: 'Datos y Backend sin Dolor',
    shortDesc: 'Conecta bases de datos en la nube, crea cuentas de usuario (login) y maneja información real sin volverte loco con servidores.',
    duration: '50 min',
    level: 'Intermedio',
    iconName: 'Database',
    accentColor: 'from-purple-600 to-violet-600',
    guide: {
      intro:
        'Guardar datos en el navegador (localStorage) es genial para empezar, pero ¿qué pasa si un usuario entra desde su teléfono y luego desde su laptop? Aquí entra el Backend moderno: servicios listos para usar como Supabase o Firebase.',
      concepts: [
        {
          title: 'Tablas: Como hojas de cálculo inteligentes',
          desc: 'Una base de datos no es misteriosa: es igual que una tabla de Excel o Google Sheets. Tienes una tabla "usuarios", otra "proyectos" y otra "comentarios", conectadas por un identificador único (ID).'
        },
        {
          title: 'Autenticación sin reinventar la rueda',
          desc: 'Nunca programes contraseñas desde cero. Usa proveedores modernos (como Supabase Auth o Clerk) que con ayuda de la IA te dan "Iniciar sesión con Google" o correo mágico en minutos.'
        },
        {
          title: 'Variables de entorno (.env) y seguridad',
          desc: 'Tus llaves privadas de base de datos nunca van escritas dentro del código público. Se guardan en un archivo secreto llamado .env y se protegen con reglas de acceso (RLS).'
        }
      ],
      mistakes: [
        'Pegar claves secretas (API Keys privadas) directamente en el código del frontend.',
        'No crear estados de carga ("Cargando datos...") mientras la app consulta la base de datos.',
        'Olvidar manejar qué pasa si no hay internet o si un usuario escribe una contraseña incorrecta.'
      ],
      proTip:
        'Pídele a la IA que diseñe primero el esquema de tus tablas en lenguaje sencillo antes de conectar nada: "Dime qué columnas debe tener mi tabla de tareas en Supabase".'
    },
    exercise: {
      title: 'Modelado de Base de Datos y Flujo CRUD',
      objective:
        'Diseñar la estructura de datos de tu aplicación y preparar las funciones CRUD (Crear, Leer, Actualizar y Borrar) con estados de carga y manejo de errores.',
      steps: [
        'Identifica qué información de tu app debe vivir en la nube (ej. perfil de usuario, publicaciones, pedidos).',
        'Pídele a la IA el código SQL listo para copiar y pegar en Supabase para crear esas tablas.',
        'Implementa en tu app los 4 estados esenciales de datos: Cargando (skeleton/spinner), Éxito (lista de datos), Vacío (invitación a crear el primero) y Error (mensaje amigable).'
      ],
      deliverable: 'Estructura de tablas definida y pantalla capaz de crear, leer, editar y eliminar registros con retroalimentación visual clara.'
    },
    prompts: [
      {
        type: 'Creación',
        title: 'Prompt de Esquema de Base de Datos (Supabase)',
        description: 'Genera las tablas reales y las reglas de seguridad básicas listas para copiar y pegar.',
        code: `Necesito diseñar la base de datos en Supabase (PostgreSQL) para mi aplicación "[NOMBRE DE LA APP]".

Los usuarios podrán:
- [ACCIÓN 1, ej. Crear perfiles con nombre y avatar]
- [ACCIÓN 2, ej. Publicar proyectos con título, descripción y enlace]

Por favor genérame:
1. El código SQL exacto para crear las tablas con sus tipos de datos y relaciones.
2. Políticas básicas de seguridad (Row Level Security) para que cada usuario solo pueda editar o borrar sus propios registros, pero todos puedan ver los públicos.
3. Un ejemplo de cómo leer y guardar estos datos desde React.`
      },
      {
        type: 'Debugging',
        title: 'Prompt para Arreglar Fallos de Conexión o Permisos',
        description: 'Cuando la base de datos devuelve vacío o error 401/403 al guardar información.',
        code: `Estoy intentando guardar/leer datos en mi base de datos pero no aparecen o me da error de permisos.
Aquí está mi código de consulta:
[PEGA AQUÍ EL FRAGMENTO DE CÓDIGO]

Revisa paso a paso:
1. Si estoy manejando correctamente el async/await y los errores con try/catch.
2. Si el problema puede ser una política de seguridad (RLS) bloqueando la lectura/escritura.
3. Dame la versión corregida con console.log claros para verificar dónde se detiene el flujo.`
      }
    ],
    checklist: [
      'Comprendo qué son las operaciones CRUD (Crear, Leer, Actualizar, Eliminar).',
      'Tengo definidas las tablas y columnas que necesita mi aplicación.',
      'Mi interfaz muestra un indicador visual mientras carga información.',
      'Sé que las claves secretas deben guardarse en variables de entorno (.env) y nunca exponerse.'
    ]
  },
  {
    id: 4,
    number: '04',
    title: 'Interfaces que se Sienten Caras',
    shortDesc: 'Eleva tu diseño de "proyecto escolar" a "startup de Silicon Valley": espaciado, jerarquía, móvil perfecto y microinteracciones.',
    duration: '40 min',
    level: 'Intermedio',
    iconName: 'Palette',
    accentColor: 'from-fuchsia-600 to-purple-600',
    guide: {
      intro:
        'La gente juzga si confía en tu producto digital en los primeros 3 segundos. Una interfaz que "se siente cara" no necesita animaciones 3D complejas: necesita aire para respirar, tipografía nítida, contrastes limpios y respuesta inmediata al tacto.',
      concepts: [
        {
          title: 'Espacio en blanco y Jerarquía (60-30-10)',
          desc: 'Usa 60% de fondo neutro limpio, 30% de superficie secundaria (tarjetas con bordes sutiles) y 10% de color de acento vibrante solo para los botones más importantes.'
        },
        {
          title: 'Mobile-First de verdad',
          desc: 'Más del 70% de los jóvenes abrirán tu link desde Instagram o TikTok en su celular. Los botones deben medir al menos 44px de alto y nada debe desbordarse horizontalmente.'
        },
        {
          title: 'Estados Vacíos y Microinteracciones',
          desc: 'Cuando una lista está vacía, muestra un icono bonito y un botón claro ("Crea tu primera nota"). Cuando alguien copia un enlace o guarda algo, muestra una confirmación instantánea (Toast).'
        }
      ],
      mistakes: [
        'Usar 5 colores brillantes distintos al mismo tiempo sin un color principal claro.',
        'Textos gris claro sobre fondo blanco que cuestan trabajo leer.',
        'Olvidar probar cómo se ve la página en pantallas de 375px de ancho (iPhone SE / celulares compactos).'
      ],
      proTip:
        'Pídele a la IA: "Audita el diseño visual de mi código como si fueras el Director de Diseño de Linear o Stripe y mejora el espaciado, bordes y jerarquía tipográfica".'
    },
    exercise: {
      title: 'Rediseño Estético Nivel Startup',
      objective:
        'Transformar una pantalla funcional básica en una interfaz pulida con modo oscuro/claro, estados vacíos diseñados y adaptación total a celulares.',
      steps: [
        'Abre tu prototipo actual y redimensiona la ventana del navegador hasta hacerla angosta como un celular.',
        'Anota qué textos se cortan, qué botones quedan muy pegados o qué elementos se ven amontonados.',
        'Aplica el "Prompt de Pulido Visual" de este módulo para mejorar sombras, bordes, tipografía y responsividad.',
        'Añade una notificación tipo Toast cada vez que el usuario complete una acción importante.'
      ],
      deliverable: 'Una interfaz responsiva, legible, con jerarquía visual clara y microinteracciones suaves en botones y tarjetas.'
    },
    prompts: [
      {
        type: 'Creación',
        title: 'Prompt de Director de Diseño UI/UX',
        description: 'Eleva instantáneamente la calidad visual de cualquier componente o página entera.',
        code: `Actúa como un diseñador UI/UX especialista en productos modernos tipo Apple, Linear y Notion.

Mejora el diseño visual de mi interfaz manteniendo toda su funcionalidad intacta:
1. Paleta luminosa y acogedora con fondos suaves (#FAFAFA), tarjetas blancas con bordes sutiles (#E5E7EB) y acentos en morado vibrante (#7C3AED).
2. Jerarquía tipográfica clara: títulos grandes con tracking ajustado y textos secundarios con buen contraste.
3. Espaciado generoso (padding cómodo en tarjetas y separación uniforme entre elementos).
4. Diseño 100% responsivo (Mobile-First): en celular los elementos se apilan en 1 columna y los botones son fáciles de tocar con el pulgar.
5. Añade transiciones suaves (hover, active:scale-95) y un estado vacío atractivo cuando no haya elementos.`
      },
      {
        type: 'Debugging',
        title: 'Prompt para Arreglar Desbordes en Móvil',
        description: 'Soluciona barras de scroll horizontal indeseadas o botones aplastados en teléfonos.',
        code: `En pantallas de celular (375px de ancho), mi interfaz tiene problemas de ajuste: algunos elementos se salen de la pantalla o se ven aplastados.

Revisa las clases de Tailwind CSS de mi componente y corrige:
- Cualquier ancho fijo (w-[500px], etc.) cambiándolo por anchos fluidos (w-full, max-w-...).
- Cuadrículas (grid) para que empiecen en grid-cols-1 en móvil y pasen a md:grid-cols-2 o lg:grid-cols-3.
- Textos largos para que hagan salto de línea correctamente sin romper el contenedor.`
      }
    ],
    checklist: [
      'Mi diseño respeta una paleta coherente con un color de acento principal claro.',
      'Probé mi app en tamaño móvil y no existe scroll horizontal indeseado.',
      'Todos los botones tienen respuesta visual al pasar el mouse o tocarlos.',
      'Existe un mensaje visual amigable cuando una lista o búsqueda está vacía.'
    ]
  },
  {
    id: 5,
    number: '05',
    title: 'Integraciones y Pagos',
    shortDesc: 'Conecta APIs externas (IA, mapas, correos) y configura pasarelas de pago como Stripe o Lemon Squeezy para monetizar.',
    duration: '45 min',
    level: 'Intermedio - Avanzado',
    iconName: 'CreditCard',
    accentColor: 'from-amber-500 to-orange-600',
    guide: {
      intro:
        'Tu producto cobra superpoderes cuando se conecta con servicios externos mediante APIs y cuando permite que tus usuarios paguen por el valor que les entregas.',
      concepts: [
        {
          title: '¿Qué es una API en palabras simples?',
          desc: 'Es el mesero de un restaurante. Tu app (el cliente) le pide algo a otro sistema (la cocina, por ejemplo OpenAI o Stripe) y el mesero te trae la respuesta lista para mostrar.'
        },
        {
          title: 'Links de Pago vs Checkout Integrado',
          desc: 'Para validar tu primer producto pago, no necesitas programar carritos complejos. Con Stripe Payment Links o Lemon Squeezy puedes generar un enlace seguro de pago en 5 minutos.'
        },
        {
          title: 'Webhooks: Avisos automáticos',
          desc: 'Cuando alguien paga en Stripe, Stripe le envía un aviso secreto (Webhook) a tu backend diciendo: "Oye, Juan ya pagó, actívale su cuenta Pro ahora mismo".'
        }
      ],
      mistakes: [
        'Activar cobros reales sin probar antes en el "Modo de Prueba" (Test Mode) con tarjetas ficticias.',
        'Confiar solo en que el usuario llegó a la página "/gracias" para darle acceso Pro (cualquiera podría escribir esa URL).',
        'No poner límites de uso cuando conectas APIs de pago por consumo (como generación de imágenes o texto con IA).'
      ],
      proTip:
        'Usa siempre primero el "Test Mode" de Stripe o Lemon Squeezy. Te dan números de tarjeta de prueba (como 4242 4242...) para simular compras reales gratis.'
    },
    exercise: {
      title: 'Flujo de Monetización y Enlace de Pago',
      objective:
        'Diseñar una sección de planes/precios clara y conectar un flujo de checkout en modo prueba con pantalla de confirmación.',
      steps: [
        'Define qué ofrecerás gratis en tu app y qué será parte del plan Pro o pago único.',
        'Crea una sección de precios transparente (ej. Plan Gratis vs Plan Creador) con beneficios concretos.',
        'Conecta el botón de compra a un flujo de checkout (simulado o enlace de prueba de Stripe) y crea una vista de bienvenida post-compra.'
      ],
      deliverable: 'Sección de precios persuasiva conectada a un flujo de pago probado y pantalla de confirmación para el comprador.'
    },
    prompts: [
      {
        type: 'Creación',
        title: 'Prompt de Sección de Precios + Checkout',
        description: 'Crea tarjetas de precios claras, honestas y orientadas a conversión con flujo de prueba.',
        code: `Diseña una sección de precios moderna para mi aplicación "[NOMBRE]" con dos opciones:
1. Plan Inicial ($0 / Gratis): Incluye las funciones básicas para empezar hoy.
2. Plan Pro ($9 / pago único o mensual): Desbloquea [BENEFICIO 1], [BENEFICIO 2] y soporte prioritario.

Requisitos funcionales:
- Destaca visualmente el Plan Pro con una insignia "Más popular".
- Al hacer clic en "Obtener Plan Pro", abre un modal de checkout limpio (o redirige a mi enlace de pago [URL_STRIPE]) mostrando el resumen del pedido y un botón de "Confirmar pago de prueba".
- Al completar la prueba, activa el estado "Usuario Pro" en la interfaz con una insignia dorada.`
      },
      {
        type: 'Debugging',
        title: 'Prompt para Depurar Llamadas a APIs Externas',
        description: 'Soluciona errores de CORS, respuestas JSON inesperadas o fallos de red al conectar servicios.',
        code: `Estoy conectando mi aplicación con una API externa y la petición falla o no muestra los datos recibidos.
Aquí está el código de mi fetch / llamada:
[PEGA AQUÍ TU CÓDIGO DE API]

Ayúdame a diagnosticar y corregir:
1. Si hay un error de CORS (bloqueo del navegador por llamar desde el frontend).
2. Si estoy leyendo mal la estructura del objeto JSON de respuesta.
3. Añade un manejo de errores claro que muestre al usuario un mensaje amigable si la API tarda o falla.`
      }
    ],
    checklist: [
      'Entiendo cómo funciona una API (petición y respuesta) y qué es un Webhook.',
      'Tengo clara mi propuesta de valor: qué es gratis y qué es de pago en mi proyecto.',
      'Probé el flujo de compra completo usando tarjetas o entornos de prueba.',
      'Verifiqué que nunca expongo claves privadas de pago en el código del navegador.'
    ]
  },
  {
    id: 6,
    number: '06',
    title: 'Publicar y Vender',
    shortDesc: 'Lleva tu proyecto de tu computadora al mundo real: despliegue en Vercel/Netlify, dominio propio, pruebas finales y lanzamiento.',
    duration: '40 min',
    level: 'Lanzamiento',
    iconName: 'Globe',
    accentColor: 'from-emerald-500 to-teal-600',
    guide: {
      intro:
        'Un proyecto guardado en tu carpeta local no ayuda a nadie. Publicar (hacer Deploy) hoy toma menos de 3 minutos y te convierte oficialmente en un creador con productos reales en internet.',
      concepts: [
        {
          title: 'GitHub + Vercel: El dúo dinámico',
          desc: 'Subes tu código a GitHub (tu caja fuerte en la nube) y lo conectas con Vercel o Netlify. Cada vez que guardes un cambio, tu página web se actualiza sola en segundos.'
        },
        {
          title: 'El Ritual Pre-Lanzamiento',
          desc: 'Antes de compartir tu enlace: prueba todos los botones en incógnito, revisa que el título de la pestaña y la imagen previa al compartir por WhatsApp/Discord se vean bien.'
        },
        {
          title: 'Construir en Público (Build in Public)',
          desc: 'Graba un video corto de 30 segundos mostrando cómo resolviste un problema con tu app y compártelo en TikTok, X, Instagram o comunidades de creadores. Tus primeros 10 usuarios reales te darán el mejor feedback.'
        }
      ],
      mistakes: [
        'Esperar meses a que esté "100% perfecto" antes de enseñárselo a una sola persona.',
        'Olvidar configurar las variables de entorno (.env) en el panel de Vercel antes de publicar.',
        'No poner un botón visible de "Enviar comentarios / Reportar idea" para escuchar a tus primeros usuarios.'
      ],
      proTip:
        'Tus primeros 5 usuarios no necesitan anuncios pagados. Envía el enlace directo a 5 amigos o compañeros que tengan el problema que resuelves y míralos usarla sin ayudarles.'
    },
    exercise: {
      title: 'Lanzamiento Oficial y Kit de Difusión',
      objective:
        'Preparar tu checklist de producción, optimizar los metadatos para redes sociales y redactar tu mensaje de lanzamiento para conseguir tus primeros usuarios.',
      steps: [
        'Pide a la IA que genere las etiquetas SEO y OpenGraph (título, descripción e icono) para que tu enlace se vea profesional al compartirlo.',
        'Publica tu proyecto en Vercel, Netlify o tu plataforma favorita y ábrelo desde tu teléfono móvil usando datos móviles.',
        'Redacta un post corto de lanzamiento explicando el problema, tu solución y pidiendo feedback honesto.',
        'Comparte el enlace con al menos 3 personas reales hoy mismo.'
      ],
      deliverable: 'URL pública en vivo funcionando en móvil y escritorio, junto con tu mensaje listo para compartir con el mundo.'
    },
    prompts: [
      {
        type: 'Creación',
        title: 'Prompt de Optimización SEO y Lanzamiento',
        description: 'Prepara tu aplicación para verse increíble al compartir el link y redacta tu anuncio de lanzamiento.',
        code: `Estoy a punto de lanzar mi aplicación web "[NOMBRE DE LA APP]" que ayuda a [PÚBLICO] a [BENEFICIO PRINCIPAL].

Ayúdame con dos cosas para mi lanzamiento:
1. Genera las etiquetas HTML <title>, <meta description> y OpenGraph (og:title, og:description) optimizadas para que al compartir mi link en WhatsApp, Discord o redes sociales se vea profesional y atractivo.
2. Escribe 2 versiones de texto de lanzamiento:
   - Versión A: Un guion corto de 30 segundos para video vertical (TikTok/Reels) mostrando la app en acción.
   - Versión B: Un mensaje cercano y directo para compartir en comunidades o grupos de amigos pidiendo feedback.`
      },
      {
        type: 'Debugging',
        title: 'Prompt para Resolver Errores de Build / Deploy',
        description: 'Cuando todo funciona en tu computadora pero falla al intentar publicar en Vercel o Netlify.',
        code: `Mi proyecto funciona bien en local, pero al intentar publicarlo (hacer build/deploy) me aparece este error en los logs:
"[PEGA AQUÍ EL LOG DE ERROR DEL DEPLOY]"

Analiza el error y dime:
1. Qué archivo o línea está causando que falle la compilación.
2. Si falta alguna dependencia o variable de entorno.
3. Cómo corregirlo exactamente para que el despliegue pase en verde.`
      }
    ],
    checklist: [
      'Probé mi aplicación publicada desde un celular real y todos los botones funcionan.',
      'Configuré un título claro y descripción atractiva para la pestaña del navegador.',
      'Verifiqué que no haya textos de prueba sin terminar ni errores visibles en pantalla.',
      'Compartí mi proyecto en vivo con al menos una persona real para recibir retroalimentación.'
    ]
  }
];

const PROMPT_BANK = [
  {
    id: 'pb-1',
    category: 'UI/Diseño',
    title: 'Tarjetas Bento Grid Modernas',
    whenToUse: 'Para mostrar características de tu producto o estadísticas de forma visual y ordenada.',
    prompt:
      'Diseña una sección tipo "Bento Grid" moderna con 4 tarjetas de distintos tamaños usando Tailwind CSS. Usa fondos blancos limpios, bordes sutiles (#E5E7EB), esquinas redondeadas (rounded-2xl), iconos de Lucide React en tonos morado e índigo y una animación suave de elevación al pasar el cursor. Asegúrate de que en móvil se apilen en 1 sola columna.'
  },
  {
    id: 'pb-2',
    category: 'UI/Diseño',
    title: 'Sistema de Notificaciones Toast',
    whenToUse: 'Cuando necesites confirmar al usuario que algo se guardó, copió o eliminó sin usar alert().',
    prompt:
      'Crea un componente de notificación flotante (Toast) en React que aparezca en la esquina inferior derecha con animación suave y desaparezca automáticamente tras 3 segundos. Debe aceptar variantes de "éxito" (verde/morado) y "error" (rojo coral), incluir un icono de Lucide y un botón "X" para cerrarlo manualmente.'
  },
  {
    id: 'pb-3',
    category: 'Backend/Datos',
    title: 'Hook de Persistencia en LocalStorage',
    whenToUse: 'Para que cualquier lista, progreso o preferencia del usuario se guarde en el navegador sin errores.',
    prompt:
      'Escribe un custom hook en React llamado useLocalStorage(key, initialValue) con manejo seguro de errores (try/catch) para evitar fallos en navegación privada. Debe sincronizar el estado automáticamente cada vez que cambie el valor y devolver [value, setValue].'
  },
  {
    id: 'pb-4',
    category: 'Backend/Datos',
    title: 'Buscador y Filtro Multi-Criterio',
    whenToUse: 'Cuando tengas una lista de productos, notas o recursos y quieras filtrarlos al instante.',
    prompt:
      'Implementa una barra de búsqueda en tiempo real combinada con botones de filtro por categoría usando useMemo en React. La búsqueda debe ignorar mayúsculas/minúsculas y acentos, buscar tanto en el título como en la descripción, y mostrar un estado vacío amigable con botón "Limpiar filtros" cuando no haya coincidencias.'
  },
  {
    id: 'pb-5',
    category: 'Debugging/Errores',
    title: 'Auditoría Anti-Bugs de Pantalla Blanca',
    whenToUse: 'Cuando tu app se queda en blanco o falla al leer datos que aún no cargan.',
    prompt:
      'Revisa mi código en busca de posibles errores de runtime (como intentar hacer .map() sobre algo undefined o acceder a propiedades anidadas sin verificar). Añade encadenamiento opcional (?.), valores por defecto seguros y bloques try/catch donde sea necesario para garantizar que la interfaz nunca se rompa.'
  },
  {
    id: 'pb-6',
    category: 'Debugging/Errores',
    title: 'Refactorización Limpia sin Perder Funciones',
    whenToUse: 'Cuando el código creció mucho y quieres ordenarlo sin romper nada que ya funcione.',
    prompt:
      'Organiza y limpia este código mejorando los nombres de variables y añadiendo comentarios claros por secciones en español. REGLA ESTRICTA: Mantén el 100% de las funcionalidades actuales, estilos visuales y comportamientos exactamente iguales sin eliminar nada.'
  },
  {
    id: 'pb-7',
    category: 'Lanzamiento',
    title: 'Landing Page de Lista de Espera (Waitlist)',
    whenToUse: 'Para validar si hay interés real en tu idea antes de construir toda la app completa.',
    prompt:
      'Crea una página de lanzamiento minimalista y persuasiva para validar mi idea "[NOMBRE]". Incluye: propuesta de valor clara en el titular, 3 beneficios clave con iconos, una vista previa visual del producto y un formulario de correo electrónico para unirse a la lista de espera con contador de plazas y confirmación inmediata.'
  },
  {
    id: 'pb-8',
    category: 'Lanzamiento',
    title: 'Modal de Feedback Rápido de Usuarios',
    whenToUse: 'Para que tus primeros visitantes puedan reportarte ideas o errores con un solo clic.',
    prompt:
      'Añade un botón discreto de "Enviar sugerencia" en el pie de página que abra un modal compacto donde el usuario pueda elegir entre "Reportar error", "Proponer idea" o "Me encanta", escribir un mensaje breve y enviarlo con confirmación visual.'
  }
];

const GLOSSARY_TERMS = [
  {
    term: 'Vibe Coding',
    category: 'Concepto Base',
    definition:
      'Forma moderna de crear software guiando a una Inteligencia Artificial con lenguaje natural, enfoque en diseño e iteraciones rápidas, actuando tú como director del producto.',
    analogy: 'Es como ser el director de cine: tú defines la historia, las emociones y cada escena, mientras la IA maneja las cámaras, luces y efectos.'
  },
  {
    term: 'PRD (Product Requirements Document)',
    category: 'Planificación',
    definition:
      'Documento corto donde defines qué hace tu producto, quién lo usará, qué pantallas tiene y qué reglas sigue antes de pedirle a la IA que programe.',
    analogy: 'Es el plano de una casa antes de poner el primer ladrillo; evita que construyas el baño dentro de la cocina.'
  },
  {
    term: 'Prompt Iterativo',
    category: 'IA & Prompts',
    definition:
      'Técnica de construir paso a paso mediante instrucciones cortas y específicas, probando cada resultado antes de pedir la siguiente mejora.',
    analogy: 'Como esculpir una figura: primero das la forma general y luego vas detallando los ojos, las manos y las texturas.'
  },
  {
    term: 'Frontend',
    category: 'Arquitectura',
    definition:
      'Toda la parte visual e interactiva de una web o app con la que el usuario interactúa directamente: botones, colores, tipografías, formularios y animaciones.',
    analogy: 'Es el comedor y la decoración de un restaurante: todo lo que el cliente ve, toca y disfruta.'
  },
  {
    term: 'Backend',
    category: 'Arquitectura',
    definition:
      'La lógica oculta que corre en servidores: verifica contraseñas, procesa pagos, envía correos y conecta la interfaz con la base de datos.',
    analogy: 'Es la cocina del restaurante: el cliente no entra ahí, pero es donde se preparan los pedidos según las reglas.'
  },
  {
    term: 'API (Application Programming Interface)',
    category: 'Conexiones',
    definition:
      'Puente estándar que permite que tu aplicación se comunique con otros servicios (como OpenAI, Stripe, Google Maps o Spotify) para intercambiar datos.',
    analogy: 'Es el enchufe de la pared: no necesitas construir una planta eléctrica, solo conectas tu aparato y obtienes energía.'
  },
  {
    term: 'MVP (Producto Mínimo Viable)',
    category: 'Producto',
    definition:
      'La versión más simple pero funcional de tu idea que resuelve el problema principal del usuario, lista para probarse con personas reales lo antes posible.',
    analogy: 'Si quieres resolver transporte rápido, tu MVP es una patineta funcional, no esperar 3 años para construir un auto volador.'
  },
  {
    term: 'Deploy (Despliegue)',
    category: 'Lanzamiento',
    definition:
      'El proceso de subir tu aplicación desde tu computadora a internet (usando plataformas como Vercel o Netlify) para que cualquier persona entre con un enlace.',
    analogy: 'Es el día de inauguración en que abres las puertas de tu tienda al público.'
  },
  {
    term: 'LocalStorage',
    category: 'Datos',
    definition:
      'Pequeña memoria integrada dentro del navegador web del usuario que permite guardar preferencias, tareas o progreso sin necesitar un servidor externo.',
    analogy: 'Es como una libreta que el usuario guarda en su propio bolsillo: siempre está ahí cuando vuelve a abrir la página en ese dispositivo.'
  },
  {
    term: 'Responsive (Diseño Responsivo)',
    category: 'Diseño UI',
    definition:
      'Capacidad de una interfaz para adaptar automáticamente su tamaño, columnas y botones para verse perfecta tanto en un celular como en una tablet o monitor grande.',
    analogy: 'Como el agua que toma exactamente la forma del vaso donde la sirvas.'
  },
  {
    term: 'Debugging (Depuración)',
    category: 'Desarrollo',
    definition:
      'El proceso de investigar, encontrar y corregir errores ("bugs") cuando algo en tu aplicación no se comporta como esperabas.',
    analogy: 'Ser detective: sigues las pistas del mensaje de error hasta descubrir qué pieza estaba fuera de lugar.'
  },
  {
    term: 'Webhook',
    category: 'Conexiones',
    definition:
      'Notificación automática en tiempo real que una plataforma envía a otra cuando ocurre un evento importante (por ejemplo, cuando se completa un pago).',
    analogy: 'Es como pedir comida por app y recibir una notificación instantánea en tu teléfono justo cuando el repartidor toca el timbre.'
  }
];

// Helper para renderizar el icono de cada módulo
const ModuleIcon = ({ name, className = 'w-6 h-6' }) => {
  const icons = {
    Sparkles: Sparkles,
    Rocket: Rocket,
    Database: Database,
    Palette: Palette,
    CreditCard: CreditCard,
    Globe: Globe
  };
  const IconComponent = icons[name] || Sparkles;
  return <IconComponent className={className} />;
};

// ============================================================================
// COMPONENTE PRINCIPAL: App
// ============================================================================

export default function App() {
  // Estado de tema (Claro cálido por defecto, Dark Mode opcional elegante)
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('vcm_dark_mode');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  // Estado de módulos completados persistente en localStorage
  const [completedModules, setCompletedModules] = useState(() => {
    try {
      const saved = localStorage.getItem('vcm_completed_modules');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Estado de checklists por módulo persistente en localStorage
  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('vcm_checked_items');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Estados de navegación e interacción UI
  const [activeModuleId, setActiveModuleId] = useState(null);
  const [activeModalTab, setActiveModalTab] = useState('guide'); // 'guide' | 'exercise' | 'prompts' | 'checklist'
  const [selectedHeroDemo, setSelectedHeroDemo] = useState('habits');

  // Estados interactivos dentro de las vistas previas del Hero
  const [demoHabits, setDemoHabits] = useState(HERO_DEMOS[0].uiPreview.items);
  const [demoSize, setDemoSize] = useState('M');
  const [demoCartCount, setDemoCartCount] = useState(0);
  const [demoPomodoroMins, setDemoPomodoroMins] = useState(25);
  const [demoPomodoroRunning, setDemoPomodoroRunning] = useState(false);

  // Estados del Banco de Prompts y Glosario
  const [promptCategory, setPromptCategory] = useState('Todos');
  const [promptSearch, setPromptSearch] = useState('');
  const [glossarySearch, setGlossarySearch] = useState('');
  const [openGlossaryIndex, setOpenGlossaryIndex] = useState(0);

  // Estado de notificación Toast y confirmación de reinicio
  const [toast, setToast] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showSeoGuideModal, setShowSeoGuideModal] = useState(false);
  const [showBrandKitModal, setShowBrandKitModal] = useState(false);

  // Cargar tipografías de Google Fonts (Plus Jakarta Sans & Inter) e inyectar SEO + JSON-LD + Favicon SVG
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    // 1. Título y Meta Tags SEO en tiempo real
    document.title = 'vibecoders by liz | Aprende Vibe Coding y Crea Apps con IA';

    const setMetaTag = (attrName, attrValue, content) => {
      let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMetaTag(
      'name',
      'description',
      'vibecoders by liz: plataforma interactiva en español para aprender Vibe Coding, diseñar interfaces, conectar bases de datos y lanzar productos digitales con IA.'
    );
    setMetaTag(
      'name',
      'keywords',
      'vibecoders by liz, vibe coding, crear apps con IA, curso inteligencia artificial, desarrollo web con IA, prompts para programar'
    );
    setMetaTag('name', 'robots', 'index, follow');
    setMetaTag('property', 'og:type', 'website');
    setMetaTag(
      'property',
      'og:title',
      'vibecoders by liz | De la idea al producto funcional con IA'
    );
    setMetaTag(
      'property',
      'og:description',
      'Domina el arte de guiar a la IA paso a paso para diseñar interfaces, conectar bases de datos, integrar pagos y lanzar tu web o app.'
    );
    setMetaTag('property', 'og:site_name', 'vibecoders by liz');
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag(
      'name',
      'twitter:title',
      'vibecoders by liz | Aprende Vibe Coding creando proyectos reales'
    );

    // 2. Favicon dinámico usando el logotipo oficial SVG
    let favicon = document.querySelector("link[rel='icon']");
    if (!favicon) {
      favicon = document.createElement('link');
      favicon.setAttribute('rel', 'icon');
      document.head.appendChild(favicon);
    }
    favicon.setAttribute(
      'href',
      `data:image/svg+xml;utf8,${encodeURIComponent(OFFICIAL_LOGO_SVG_STRING)}`
    );

    // 3. Datos Estructurados JSON-LD (Schema.org WebSite + Course) para Google Rich Snippets
    const jsonLdId = 'vibecoders-schema-jsonld';
    let scriptJsonLd = document.getElementById(jsonLdId);
    if (!scriptJsonLd) {
      scriptJsonLd = document.createElement('script');
      scriptJsonLd.id = jsonLdId;
      scriptJsonLd.type = 'application/ld+json';
      document.head.appendChild(scriptJsonLd);
    }
    scriptJsonLd.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: 'vibecoders by liz',
          alternateName: 'Vibecoders by Liz',
          description:
            'Plataforma interactiva de aprendizaje de Vibe Coding para jóvenes y creadores.',
          inLanguage: 'es'
        },
        {
          '@type': 'Course',
          name: 'Ruta Completa de Vibe Coding — vibecoders by liz',
          description:
            'Aprende a crear productos digitales funcionales con IA en 6 módulos prácticos: fundamentos, PRD exprés, bases de datos, diseño UI/UX, pagos y despliegue.',
          provider: {
            '@type': 'Organization',
            name: 'vibecoders by liz'
          },
          inLanguage: 'es',
          numberOfCredits: 6
        }
      ]
    });

    return () => {
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
    };
  }, []);

  // Sincronización con localStorage
  useEffect(() => {
    try {
      localStorage.setItem('vcm_dark_mode', JSON.stringify(darkMode));
    } catch (e) {
      console.error(e);
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('vcm_completed_modules', JSON.stringify(completedModules));
    } catch (e) {
      console.error(e);
    }
  }, [completedModules]);

  useEffect(() => {
    try {
      localStorage.setItem('vcm_checked_items', JSON.stringify(checkedItems));
    } catch (e) {
      console.error(e);
    }
  }, [checkedItems]);

  // Cerrar modal con tecla Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activeModuleId !== null) setActiveModuleId(null);
        if (showSeoGuideModal) setShowSeoGuideModal(false);
        if (showBrandKitModal) setShowBrandKitModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModuleId, showSeoGuideModal, showBrandKitModal]);

  // Descargar logotipo oficial en formato SVG
  const handleDownloadLogoSvg = () => {
    try {
      const blob = new Blob([OFFICIAL_LOGO_SVG_STRING], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'vibecoders-by-liz-logo.svg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('¡Logotipo SVG descargado!', 'success');
    } catch {
      showToast('No se pudo descargar automáticamente. Puedes copiar el código SVG.', 'error');
    }
  };

  // Alternar módulo completado
  const toggleModuleComplete = (moduleId, e) => {
    if (e) e.stopPropagation();
    setCompletedModules((prev) => {
      const exists = prev.includes(moduleId);
      const updated = exists ? prev.filter((id) => id !== moduleId) : [...prev, moduleId];
      if (!exists) {
        showToast(`¡Módulo ${moduleId} completado! Sigue así`, 'success');
      }
      return updated;
    });
  };

  // Alternar ítem de checklist dentro de un módulo
  const toggleChecklistItem = (moduleId, itemIndex) => {
    const key = `${moduleId}-${itemIndex}`;
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Abrir módulo específico
  const openModule = (moduleId, defaultTab = 'guide') => {
    setActiveModuleId(moduleId);
    setActiveModalTab(defaultTab);
  };

  // Botón CTA "Comenzar ahora": abre el primer módulo no completado o el 1
  const handleStartNow = () => {
    const nextPending = MODULES_DATA.find((m) => !completedModules.includes(m.id));
    openModule(nextPending ? nextPending.id : 1, 'guide');
  };

  // Reiniciar todo el progreso
  const handleResetProgress = () => {
    setCompletedModules([]);
    setCheckedItems({});
    setConfirmReset(false);
    showToast('Progreso reiniciado a 0/6 módulos', 'info');
  };

  // Cálculos de progreso
  const totalModules = MODULES_DATA.length;
  const completedCount = completedModules.length;
  const progressPercentage = Math.round((completedCount / totalModules) * 100);

  // Filtrado del Banco de Prompts
  const filteredPrompts = useMemo(() => {
    return PROMPT_BANK.filter((item) => {
      const matchesCategory = promptCategory === 'Todos' || item.category === promptCategory;
      const query = promptSearch.toLowerCase().trim();
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.whenToUse.toLowerCase().includes(query) ||
        item.prompt.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [promptCategory, promptSearch]);

  // Filtrado del Glosario
  const filteredGlossary = useMemo(() => {
    const query = glossarySearch.toLowerCase().trim();
    if (!query) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (item) =>
        item.term.toLowerCase().includes(query) ||
        item.definition.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
    );
  }, [glossarySearch]);

  const activeModule = useMemo(
    () => MODULES_DATA.find((m) => m.id === activeModuleId) || null,
    [activeModuleId]
  );

  const currentHeroDemo = useMemo(
    () => HERO_DEMOS.find((d) => d.id === selectedHeroDemo) || HERO_DEMOS[0],
    [selectedHeroDemo]
  );

  // Progreso de hábitos en la demo interactiva del Hero
  const habitsCompletedCount = demoHabits.filter((h) => h.done).length;
  const habitsProgressPct = Math.round((habitsCompletedCount / demoHabits.length) * 100);

  return (
    <div
      style={{ fontFamily: "'Inter', sans-serif" }}
      className={`min-h-screen transition-colors duration-300 selection:bg-violet-500 selection:text-white ${
        darkMode
          ? 'bg-[#0B0D14] text-slate-100'
          : 'bg-[#FAFAFA] text-slate-900'
      }`}
    >
      {/* Estilos personalizados para tipografía de títulos y scrollbars suaves */}
      <style>{`
        h1, h2, h3, h4, .font-display {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* ====================================================================
          HEADER STICKY CON NAVEGACIÓN, PROGRESO EN VIVO Y MODO OSCURO
      ==================================================================== */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300 ${
          darkMode
            ? 'bg-[#0B0D14]/85 border-slate-800'
            : 'bg-[#FAFAFA]/85 border-[#E5E7EB]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Logo y Marca */}
          <div className="flex items-center gap-2">
            <a
              href="#inicio"
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <BrandLogoMark className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 shadow-md shadow-violet-500/20 rounded-xl group-hover:scale-105 transition-transform" />
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-base sm:text-xl tracking-tight leading-none flex items-baseline gap-1.5">
                  <span>
                    vibe<span className="text-[#7C3AED]">coders</span>
                  </span>
                  <span className="text-xs sm:text-sm font-semibold px-2 py-0.5 rounded-full bg-gradient-to-r from-violet-500/15 to-amber-500/15 text-[#7C3AED] dark:text-violet-300 border border-violet-300/40 dark:border-violet-700/40">
                    by liz
                  </span>
                </span>
                <span
                  className={`text-[11px] font-medium hidden sm:block mt-0.5 ${
                    darkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  Crea con IA sin barreras
                </span>
              </div>
            </a>

            <button
              type="button"
              onClick={() => setShowBrandKitModal(true)}
              title="Ver y descargar logotipo oficial"
              className={`hidden xl:inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-violet-300 hover:border-violet-600/50'
                  : 'bg-white border-[#E5E7EB] text-slate-500 hover:text-[#7C3AED] hover:border-violet-300'
              }`}
            >
              <Download className="w-3 h-3" />
              <span>Logo</span>
            </button>
          </div>

          {/* Enlaces Rápidos (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <a
              href="#ruta-aprendizaje"
              className={`transition-colors hover:text-[#7C3AED] ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Ruta de aprendizaje
            </a>
            <a
              href="#banco-prompts"
              className={`transition-colors hover:text-[#7C3AED] ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Banco de Prompts
            </a>
            <a
              href="#glosario"
              className={`transition-colors hover:text-[#7C3AED] ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Glosario
            </a>
            <button
              type="button"
              onClick={() => setShowSeoGuideModal(true)}
              className={`inline-flex items-center gap-1.5 transition-colors hover:text-[#7C3AED] ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              <SearchCheck className="w-4 h-4 text-emerald-500" />
              <span>Publicar en Google</span>
            </button>
          </nav>

          {/* Controles derechos: Indicador de progreso, Dark Mode y CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Indicador visual de progreso */}
            <a
              href="#ruta-aprendizaje"
              title="Ver tu avance en los 6 módulos"
              className={`flex items-center gap-2.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all ${
                completedCount === totalModules
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400'
                  : darkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-200 hover:border-violet-500/50'
                  : 'bg-[#F5F3FF] border-violet-200 text-violet-900 hover:border-violet-400'
              }`}
            >
              <Award
                className={`w-4 h-4 ${
                  completedCount > 0 ? 'text-amber-500' : 'text-violet-500'
                }`}
              />
              <span>
                {completedCount}/{totalModules}{' '}
                <span className="hidden sm:inline">Módulos</span>
              </span>
              <div className="w-10 sm:w-14 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#7C3AED] to-amber-500 transition-all duration-500 rounded-full"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </a>

            {/* Interruptor Modo Claro / Oscuro */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
              className={`p-2.5 rounded-xl border transition-all active:scale-95 ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800'
                  : 'bg-white border-[#E5E7EB] text-slate-700 hover:bg-slate-50 shadow-sm'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Botón CTA Principal */}
            <button
              onClick={handleStartNow}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:from-violet-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-md shadow-violet-600/20 transition-all active:scale-95"
            >
              <span>{completedCount > 0 ? 'Continuar' : 'Comenzar ahora'}</span>
              <ArrowRight className="w-4 h-4 hidden sm:inline" />
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          SECCIÓN HERO CON VISTA PREVIA INTERACTIVA PROMPT -> INTERFAZ
      ==================================================================== */}
      <section
        id="inicio"
        className={`relative overflow-hidden border-b transition-colors ${
          darkMode
            ? 'border-slate-800/80 bg-gradient-to-b from-[#111424] to-[#0B0D14]'
            : 'border-[#E5E7EB] bg-gradient-to-b from-[#F5F3FF] via-[#FAFAFA] to-[#FAFAFA]'
        }`}
      >
        {/* Decoración ambiental suave */}
        <div className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="pointer-events-none absolute top-32 -left-20 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Columna Izquierda: Propuesta de valor */}
            <div className="lg:col-span-6 space-y-6">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border ${
                  darkMode
                    ? 'bg-violet-950/60 border-violet-700/50 text-violet-300'
                    : 'bg-white border-violet-200 text-[#7C3AED] shadow-sm'
                }`}
              >
                <Zap className="w-4 h-4 text-amber-500" />
                <span>vibecoders by liz • De la idea al producto funcional con IA</span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[52px] tracking-tight leading-[1.12]">
                Aprende{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#4F46E5]">
                  Vibe Coding
                </span>{' '}
                creando proyectos reales, sin barreras técnicas
              </h1>

              <p
                className={`text-base sm:text-lg leading-relaxed max-w-xl ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                Domina el arte de guiar a la IA paso a paso para diseñar interfaces,
                conectar bases de datos, integrar pagos y lanzar tu propia web o app.
              </p>

              {/* Botones Hero */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href="#ruta-aprendizaje"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#7C3AED] hover:bg-violet-700 text-white font-semibold text-sm sm:text-base shadow-lg shadow-violet-600/25 transition-all active:scale-95"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Explorar módulos</span>
                </a>
                <a
                  href="#banco-prompts"
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border font-semibold text-sm sm:text-base transition-all active:scale-95 ${
                    darkMode
                      ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                      : 'bg-white border-[#E5E7EB] text-slate-800 hover:bg-violet-50/60 shadow-sm'
                  }`}
                >
                  <Terminal className="w-5 h-5 text-[#7C3AED]" />
                  <span>Ver prompts de ejemplo</span>
                </a>
              </div>

              {/* Métricas rápidas de confianza */}
              <div
                className={`pt-4 flex flex-wrap items-center gap-6 text-xs sm:text-sm font-medium ${
                  darkMode ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>6 Módulos prácticos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>+20 Prompts copiables</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>100% En español</span>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Simulador Interactivo Prompt -> Producto */}
            <div className="lg:col-span-6">
              <div
                className={`rounded-2xl border p-4 sm:p-6 shadow-xl transition-colors ${
                  darkMode
                    ? 'bg-[#131726] border-slate-800 shadow-black/40'
                    : 'bg-white border-[#E5E7EB] shadow-violet-950/5'
                }`}
              >
                {/* Selector de Mini Proyecto Demo */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200/70 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-400" />
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span
                      className={`ml-2 text-xs font-semibold ${
                        darkMode ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      Prueba el flujo en vivo:
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {HERO_DEMOS.map((demo) => {
                      const DemoIcon = demo.icon;
                      const isSelected = demo.id === selectedHeroDemo;
                      return (
                        <button
                          key={demo.id}
                          onClick={() => setSelectedHeroDemo(demo.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            isSelected
                              ? 'bg-[#7C3AED] text-white shadow-sm'
                              : darkMode
                              ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                              : 'bg-slate-100 text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                          }`}
                        >
                          <DemoIcon className="w-3.5 h-3.5" />
                          <span>{demo.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Paso 1: El Prompt */}
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#7C3AED] flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      1. Tu Prompt a la IA
                    </span>
                    <button
                      onClick={() =>
                        handleCopyText(currentHeroDemo.prompt, '¡Prompt de demo copiado!')
                      }
                      className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md transition-colors ${
                        darkMode
                          ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                          : 'text-slate-500 hover:text-violet-700 hover:bg-violet-50'
                      }`}
                    >
                      <Copy className="w-3 h-3" />
                      <span>Copiar</span>
                    </button>
                  </div>
                  <div
                    className={`p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed border ${
                      darkMode
                        ? 'bg-[#0B0D14] border-slate-800 text-slate-300'
                        : 'bg-[#F5F3FF]/80 border-violet-200/70 text-slate-700'
                    }`}
                  >
                    "{currentHeroDemo.prompt}"
                  </div>
                </div>

                {/* Flecha de transformación */}
                <div className="my-3 flex items-center justify-center">
                  <div
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 border ${
                      darkMode
                        ? 'bg-slate-900 border-slate-800 text-amber-400'
                        : 'bg-amber-50 border-amber-200 text-amber-700'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>2. Interfaz funcional generada (¡Haz clic y pruébala!)</span>
                  </div>
                </div>

                {/* Paso 2: Resultado Interactivo en Vivo */}
                <div
                  className={`rounded-xl border p-4 transition-all ${
                    darkMode
                      ? 'bg-slate-900/90 border-slate-800'
                      : 'bg-gradient-to-br from-white to-slate-50 border-[#E5E7EB] shadow-sm'
                  }`}
                >
                  {selectedHeroDemo === 'habits' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-display font-bold text-base">
                            {currentHeroDemo.uiPreview.title}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Marca tus logros de hoy
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400">
                          <Flame className="w-3.5 h-3.5 fill-current" />
                          {currentHeroDemo.uiPreview.streak}
                        </span>
                      </div>

                      {/* Barra de progreso interactiva */}
                      <div>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span>Progreso diario</span>
                          <span className="text-[#7C3AED]">{habitsProgressPct}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] transition-all duration-300"
                            style={{ width: `${habitsProgressPct}%` }}
                          />
                        </div>
                      </div>

                      {/* Lista de hábitos clicables */}
                      <div className="space-y-2 pt-1">
                        {demoHabits.map((habit) => (
                          <button
                            key={habit.id}
                            onClick={() =>
                              setDemoHabits((prev) =>
                                prev.map((item) =>
                                  item.id === habit.id
                                    ? { ...item, done: !item.done }
                                    : item
                                )
                              )
                            }
                            className={`w-full flex items-center gap-2.5 p-2.5 rounded-lg border text-left text-xs sm:text-sm transition-all ${
                              habit.done
                                ? darkMode
                                  ? 'bg-violet-950/30 border-violet-700/50 text-slate-300 line-through opacity-80'
                                  : 'bg-violet-50/70 border-violet-200 text-slate-600 line-through'
                                : darkMode
                                ? 'bg-slate-800/50 border-slate-700 text-slate-200 hover:border-violet-500'
                                : 'bg-white border-slate-200 text-slate-800 hover:border-violet-400'
                            }`}
                          >
                            {habit.done ? (
                              <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                            )}
                            <span>{habit.text}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedHeroDemo === 'jewelry' && (
                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                      {/* Ilustración estilizada SVG del producto */}
                      <div className="w-full sm:w-32 h-28 rounded-xl bg-gradient-to-br from-violet-100 via-indigo-50 to-amber-50 dark:from-violet-950 dark:to-slate-800 flex flex-col items-center justify-center relative shrink-0 border border-violet-200/50 dark:border-slate-700">
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#7C3AED] text-white">
                          {currentHeroDemo.uiPreview.tag}
                        </span>
                        <Sparkles className="w-9 h-9 text-[#7C3AED]" />
                        <span className="text-[10px] font-semibold text-violet-700 dark:text-violet-300 mt-1">
                          Silver 925
                        </span>
                      </div>

                      <div className="flex-1 w-full space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-display font-bold text-base">
                              {currentHeroDemo.uiPreview.title}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {currentHeroDemo.uiPreview.subtitle}
                            </p>
                          </div>
                          <span className="font-display font-extrabold text-sm sm:text-base text-[#7C3AED]">
                            {currentHeroDemo.uiPreview.price}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs text-slate-500">Talla:</span>
                            {currentHeroDemo.uiPreview.sizes.map((sz) => (
                              <button
                                key={sz}
                                onClick={() => setDemoSize(sz)}
                                className={`w-7 h-7 rounded-lg text-xs font-bold border transition-all ${
                                  demoSize === sz
                                    ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                                    : darkMode
                                    ? 'border-slate-700 text-slate-300 hover:border-slate-500'
                                    : 'border-slate-200 text-slate-700 hover:border-violet-400'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>

                          <button
                            onClick={() => {
                              setDemoCartCount((c) => c + 1);
                              showToast(`Anillo talla ${demoSize} añadido al carrito`, 'success');
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-violet-600 hover:opacity-90 text-white text-xs font-semibold transition-all active:scale-95"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Añadir {demoCartCount > 0 && `(${demoCartCount})`}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedHeroDemo === 'study' && (
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="space-y-1 text-center sm:text-left">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
                          {currentHeroDemo.uiPreview.title}
                        </span>
                        <h4 className="font-display font-bold text-base">
                          {currentHeroDemo.uiPreview.topic}
                        </h4>
                        <div className="flex items-center justify-center sm:justify-start gap-1.5 pt-1">
                          {currentHeroDemo.uiPreview.presets.map((mins) => (
                            <button
                              key={mins}
                              onClick={() => {
                                setDemoPomodoroMins(mins);
                                setDemoPomodoroRunning(false);
                              }}
                              className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                                demoPomodoroMins === mins
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : darkMode
                                  ? 'border-slate-700 text-slate-300'
                                  : 'border-slate-200 text-slate-600'
                              }`}
                            >
                              {mins} min
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="font-display font-extrabold text-2xl sm:text-3xl tabular-nums text-[#7C3AED]">
                          {demoPomodoroMins}:00
                        </div>
                        <button
                          onClick={() => setDemoPomodoroRunning(!demoPomodoroRunning)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-all active:scale-95 ${
                            demoPomodoroRunning
                              ? 'bg-amber-500 hover:bg-amber-600'
                              : 'bg-[#7C3AED] hover:bg-violet-700'
                          }`}
                        >
                          {demoPomodoroRunning ? 'En curso...' : 'Iniciar'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECCIÓN 1: RUTA DE APRENDIZAJE (LOS 6 MÓDULOS)
      ==================================================================== */}
      <section id="ruta-aprendizaje" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Encabezado de sección y barra de progreso global */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#7C3AED]">
                Ruta Paso a Paso
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight">
                De cero a tu primer producto digital lanzado
              </h2>
              <p
                className={`text-sm sm:text-base ${
                  darkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                Haz clic en cualquier módulo para abrir su guía práctica, ejercicio guiado,
                prompts listos para copiar y checklist de validación.
              </p>
            </div>

            {/* Tarjeta de resumen de progreso */}
            <div
              className={`p-4 rounded-2xl border min-w-[260px] sm:min-w-[300px] ${
                darkMode
                  ? 'bg-[#131726] border-slate-800'
                  : 'bg-[#F5F3FF] border-violet-200/80'
              }`}
            >
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold mb-2">
                <span className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>Tu Progreso General</span>
                </span>
                <span className="text-[#7C3AED]">{progressPercentage}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white dark:bg-slate-800 overflow-hidden mb-2 border border-violet-100 dark:border-slate-700">
                <div
                  className="h-full bg-gradient-to-r from-[#7C3AED] via-[#4F46E5] to-amber-500 transition-all duration-500 rounded-full"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <p
                className={`text-xs ${
                  darkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {completedCount === totalModules
                  ? '¡Felicidades! Completaste toda la ruta vibecoders by liz.'
                  : `${completedCount} de ${totalModules} módulos completados`}
              </p>
            </div>
          </div>

          {/* Cuadrícula de 6 Tarjetas de Módulo */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES_DATA.map((mod) => {
              const isCompleted = completedModules.includes(mod.id);
              const totalChecks = mod.checklist.length;
              const doneChecks = mod.checklist.filter(
                (_, idx) => checkedItems[`${mod.id}-${idx}`]
              ).length;

              return (
                <div
                  key={mod.id}
                  onClick={() => openModule(mod.id, 'guide')}
                  className={`group relative rounded-2xl border p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
                    isCompleted
                      ? darkMode
                        ? 'bg-[#131726] border-emerald-500/40 shadow-lg shadow-emerald-950/20'
                        : 'bg-white border-emerald-300 shadow-md shadow-emerald-500/5'
                      : darkMode
                      ? 'bg-[#131726] border-slate-800 hover:border-violet-500/60 shadow-lg shadow-black/20'
                      : 'bg-white border-[#E5E7EB] hover:border-violet-300 shadow-sm hover:shadow-xl hover:shadow-violet-900/5'
                  }`}
                >
                  <div>
                    {/* Fila superior: Número + Icono + Checkbox de completado */}
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mod.accentColor} flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform`}
                        >
                          <ModuleIcon name={mod.iconName} className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-extrabold uppercase tracking-wider text-[#7C3AED]">
                            Módulo {mod.number}
                          </span>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span
                              className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${
                                darkMode
                                  ? 'bg-slate-800 text-slate-300'
                                  : 'bg-[#F5F3FF] text-violet-800'
                              }`}
                            >
                              {mod.duration}
                            </span>
                            <span
                              className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${
                                darkMode
                                  ? 'bg-slate-800 text-slate-400'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {mod.level}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Checkbox interactivo para marcar módulo completado */}
                      <button
                        type="button"
                        onClick={(e) => toggleModuleComplete(mod.id, e)}
                        title={
                          isCompleted
                            ? 'Marcar como pendiente'
                            : 'Marcar módulo como completado'
                        }
                        aria-label={`Marcar módulo ${mod.number} como completado`}
                        className={`p-2 rounded-xl border transition-all active:scale-90 ${
                          isCompleted
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                            : darkMode
                            ? 'bg-slate-900 border-slate-700 text-slate-500 hover:text-violet-400 hover:border-violet-500'
                            : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-[#7C3AED] hover:border-violet-300'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </button>
                    </div>

                    {/* Título y Descripción */}
                    <h3 className="font-display font-bold text-lg sm:text-xl mb-2 group-hover:text-[#7C3AED] transition-colors">
                      {mod.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed mb-6 ${
                        darkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {mod.shortDesc}
                    </p>
                  </div>

                  {/* Pie de la tarjeta: Mini progreso del checklist + Botón Abrir módulo */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <ListChecks className="w-4 h-4 text-amber-500" />
                      <span>
                        Checklist: {doneChecks}/{totalChecks}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#F5F3FF] text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white dark:bg-violet-950/60 dark:text-violet-300 dark:group-hover:bg-[#7C3AED] dark:group-hover:text-white transition-colors">
                      <span>Abrir módulo</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECCIÓN 3: BANCO RÁPIDO DE PROMPTS Y GLOSARIO VIBE CODING
      ==================================================================== */}
      <section
        id="banco-prompts"
        className={`py-16 sm:py-20 border-t transition-colors ${
          darkMode
            ? 'bg-[#0E111B] border-slate-800/80'
            : 'bg-[#F5F3FF]/60 border-[#E5E7EB]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* SUBSECCIÓN A: BANCO RÁPIDO DE PROMPTS */}
          <div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="space-y-2">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#7C3AED]">
                  Caja de Herramientas IA
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight">
                  Banco Rápido de Prompts
                </h2>
                <p
                  className={`text-sm sm:text-base max-w-2xl ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  Copia instrucciones probadas para diseñar interfaces bonitas, conectar datos,
                  corregir errores o preparar tu lanzamiento en un clic.
                </p>
              </div>

              {/* Buscador de Prompts */}
              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={promptSearch}
                  onChange={(e) => setPromptSearch(e.target.value)}
                  placeholder="Buscar prompt (ej. Toast, API)..."
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] transition-all ${
                    darkMode
                      ? 'bg-[#131726] border-slate-800 text-slate-100 placeholder-slate-500'
                      : 'bg-white border-[#E5E7EB] text-slate-900 placeholder-slate-400 shadow-sm'
                  }`}
                />
              </div>
            </div>

            {/* Filtros por categoría */}
            <div className="flex flex-wrap gap-2 mb-8">
              {['Todos', 'UI/Diseño', 'Backend/Datos', 'Debugging/Errores', 'Lanzamiento'].map(
                (cat) => {
                  const active = promptCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setPromptCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all active:scale-95 ${
                        active
                          ? 'bg-[#7C3AED] text-white border-[#7C3AED] shadow-md shadow-violet-600/20'
                          : darkMode
                          ? 'bg-[#131726] border-slate-800 text-slate-300 hover:border-slate-700'
                          : 'bg-white border-[#E5E7EB] text-slate-700 hover:border-violet-300'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                }
              )}
            </div>

            {/* Cuadrícula de Prompts Copiables */}
            {filteredPrompts.length === 0 ? (
              <div
                className={`text-center py-12 px-4 rounded-2xl border ${
                  darkMode
                    ? 'bg-[#131726] border-slate-800'
                    : 'bg-white border-[#E5E7EB]'
                }`}
              >
                <p className="font-semibold mb-2">
                  No encontramos prompts con "{promptSearch}"
                </p>
                <button
                  onClick={() => {
                    setPromptSearch('');
                    setPromptCategory('Todos');
                  }}
                  className="text-sm font-semibold text-[#7C3AED] hover:underline"
                >
                  Mostrar todos los prompts
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPrompts.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-6 flex flex-col justify-between transition-all ${
                      darkMode
                        ? 'bg-[#131726] border-slate-800 hover:border-violet-500/40'
                        : 'bg-white border-[#E5E7EB] shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                            item.category === 'Debugging/Errores'
                              ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                              : item.category === 'Backend/Datos'
                              ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                              : item.category === 'Lanzamiento'
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                              : 'bg-violet-500/15 text-[#7C3AED] dark:text-violet-300'
                          }`}
                        >
                          {item.category}
                        </span>

                        <button
                          onClick={() => handleCopyText(item.prompt)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7C3AED] hover:bg-violet-700 text-white text-xs font-semibold transition-all active:scale-95"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar prompt</span>
                        </button>
                      </div>

                      <h3 className="font-display font-bold text-lg mb-1">
                        {item.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm mb-4 ${
                          darkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        <strong className="font-semibold">Cuándo usarlo:</strong>{' '}
                        {item.whenToUse}
                      </p>
                    </div>

                    <div
                      className={`p-3.5 rounded-xl border text-xs sm:text-[13px] leading-relaxed font-mono ${
                        darkMode
                          ? 'bg-[#0B0D14] border-slate-800 text-slate-300'
                          : 'bg-slate-50 border-slate-200/80 text-slate-700'
                      }`}
                    >
                      {item.prompt}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SUBSECCIÓN B: GLOSARIO VIBE CODING */}
          <div id="glosario" className="scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div className="space-y-2">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#4F46E5]">
                  Diccionario Sin Tecnicismos
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight">
                  Glosario Vibe Coding
                </h2>
                <p
                  className={`text-sm sm:text-base max-w-2xl ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  ¿Escuchaste una palabra rara como PRD, API o Deploy? Aquí te la explicamos en
                  español claro y con ejemplos de la vida real.
                </p>
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={glossarySearch}
                  onChange={(e) => setGlossarySearch(e.target.value)}
                  placeholder="Buscar término (ej. PRD, API)..."
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] transition-all ${
                    darkMode
                      ? 'bg-[#131726] border-slate-800 text-slate-100 placeholder-slate-500'
                      : 'bg-white border-[#E5E7EB] text-slate-900 placeholder-slate-400 shadow-sm'
                  }`}
                />
              </div>
            </div>

            {/* Acordeón interactivo del Glosario */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredGlossary.map((item, idx) => {
                const isOpen = openGlossaryIndex === idx;
                return (
                  <div
                    key={item.term}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isOpen
                        ? darkMode
                          ? 'bg-[#131726] border-violet-500/50'
                          : 'bg-white border-violet-300 shadow-md'
                        : darkMode
                        ? 'bg-[#131726] border-slate-800 hover:border-slate-700'
                        : 'bg-white border-[#E5E7EB] hover:border-violet-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenGlossaryIndex(isOpen ? -1 : idx)}
                      className="w-full p-5 flex items-center justify-between gap-3 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-display font-bold text-base sm:text-lg">
                          {item.term}
                        </span>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                            darkMode
                              ? 'bg-slate-800 text-violet-300'
                              : 'bg-[#F5F3FF] text-[#7C3AED]'
                          }`}
                        >
                          {item.category}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180 text-[#7C3AED]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        className={`px-5 pb-5 pt-1 space-y-3 text-sm border-t ${
                          darkMode
                            ? 'border-slate-800/80 text-slate-300'
                            : 'border-slate-100 text-slate-600'
                        }`}
                      >
                        <p className="leading-relaxed">{item.definition}</p>
                        <div
                          className={`p-3 rounded-xl text-xs leading-relaxed flex items-start gap-2 ${
                            darkMode
                              ? 'bg-violet-950/30 text-violet-200'
                              : 'bg-[#F5F3FF] text-violet-900'
                          }`}
                        >
                          <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <span>
                            <strong>Analogía:</strong> {item.analogy}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          FOOTER (PIE DE PÁGINA CON ENLACES DIRECTOS A MÓDULOS Y CRÉDITOS)
      ==================================================================== */}
      <footer
        className={`border-t py-12 sm:py-16 transition-colors ${
          darkMode
            ? 'bg-[#0B0D14] border-slate-800 text-slate-400'
            : 'bg-white border-[#E5E7EB] text-slate-600'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200/70 dark:border-slate-800">
            {/* Resumen del proyecto */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <BrandLogoMark className="w-9 h-9 shrink-0 rounded-xl" />
                <span
                  className={`font-display font-extrabold text-lg flex items-baseline gap-1.5 ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  <span>
                    vibe<span className="text-[#7C3AED]">coders</span>
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-violet-500/15 text-[#7C3AED] dark:text-violet-300">
                    by liz
                  </span>
                </span>
              </div>
              <p className="text-sm leading-relaxed max-w-sm">
                <strong>vibecoders by liz</strong> es la plataforma educativa diseñada para que
                jóvenes creadores y emprendedores transformen sus ideas en aplicaciones reales
                guiando a la Inteligencia Artificial con criterio, diseño y confianza.
              </p>

              {/* Botones de Kit de Marca y Guía Google SEO */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowBrandKitModal(true)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                    darkMode
                      ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-violet-500/50'
                      : 'bg-[#F5F3FF] border-violet-200 text-[#7C3AED] hover:bg-violet-100/70'
                  }`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Descargar Logotipo SVG</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowSeoGuideModal(true)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                    darkMode
                      ? 'bg-slate-900 border-slate-800 text-emerald-400 hover:border-emerald-500/50'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100/70'
                  }`}
                >
                  <SearchCheck className="w-3.5 h-3.5" />
                  <span>Cómo aparecer en Google</span>
                </button>
              </div>

              {/* Opción segura de reiniciar progreso */}
              <div className="pt-2">
                {!confirmReset ? (
                  <button
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reiniciar progreso guardado</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 p-2 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 text-xs">
                    <span className="text-rose-700 dark:text-rose-300 font-medium">
                      ¿Borrar avance?
                    </span>
                    <button
                      onClick={handleResetProgress}
                      className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold hover:bg-rose-700"
                    >
                      Sí, reiniciar
                    </button>
                    <button
                      onClick={() => setConfirmReset(false)}
                      className="px-2 py-1 rounded-lg text-slate-600 dark:text-slate-300 hover:underline"
                    >
                      Cancelar
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Enlaces rápidos a los 6 módulos */}
            <div className="md:col-span-4 space-y-3">
              <h4
                className={`font-display font-bold text-sm uppercase tracking-wider ${
                  darkMode ? 'text-slate-200' : 'text-slate-900'
                }`}
              >
                Los 6 Módulos
              </h4>
              <ul className="space-y-2 text-sm">
                {MODULES_DATA.map((m) => (
                  <li key={m.id}>
                    <button
                      onClick={() => openModule(m.id, 'guide')}
                      className="hover:text-[#7C3AED] transition-colors text-left flex items-center gap-2"
                    >
                      <span className="text-xs font-bold text-[#7C3AED]">
                        {m.number}.
                      </span>
                      <span>{m.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navegación rápida */}
            <div className="md:col-span-3 space-y-3">
              <h4
                className={`font-display font-bold text-sm uppercase tracking-wider ${
                  darkMode ? 'text-slate-200' : 'text-slate-900'
                }`}
              >
                Recursos
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#inicio" className="hover:text-[#7C3AED] transition-colors">
                    Simulador Interactivo
                  </a>
                </li>
                <li>
                  <a
                    href="#ruta-aprendizaje"
                    className="hover:text-[#7C3AED] transition-colors"
                  >
                    Ruta de Aprendizaje
                  </a>
                </li>
                <li>
                  <a
                    href="#banco-prompts"
                    className="hover:text-[#7C3AED] transition-colors"
                  >
                    Banco de Prompts
                  </a>
                </li>
                <li>
                  <a href="#glosario" className="hover:text-[#7C3AED] transition-colors">
                    Glosario Vibe Coding
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setShowSeoGuideModal(true)}
                    className="hover:text-[#7C3AED] transition-colors text-left"
                  >
                    Guía SEO &amp; Google Search
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Créditos finales */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>© {new Date().getFullYear()} vibecoders by liz. Todos los derechos reservados.</p>
            <p className="flex items-center gap-1">
              Creado con cariño por Liz para la nueva generación de builders con IA <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
            </p>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          MODAL: KIT DE LOGOTIPO OFICIAL "VIBECODERS BY LIZ"
      ==================================================================== */}
      {showBrandKitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setShowBrandKitModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl rounded-3xl border shadow-2xl overflow-hidden ${
              darkMode
                ? 'bg-[#131726] border-slate-800 text-slate-100'
                : 'bg-white border-[#E5E7EB] text-slate-900'
            }`}
          >
            <div
              className={`px-6 py-4 border-b flex items-center justify-between ${
                darkMode
                  ? 'bg-[#0E111B] border-slate-800'
                  : 'bg-[#F5F3FF]/70 border-[#E5E7EB]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#7C3AED]" />
                <h3 className="font-display font-extrabold text-lg">
                  Identidad Visual • vibecoders by liz
                </h3>
              </div>
              <button
                onClick={() => setShowBrandKitModal(false)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Vista previa en fondo claro y oscuro */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E7EB] flex flex-col items-center justify-center gap-3">
                  <BrandLogoMark className="w-20 h-20 shadow-lg shadow-violet-500/20 rounded-2xl" />
                  <div className="text-center">
                    <p className="font-display font-extrabold text-base text-slate-900">
                      vibe<span className="text-[#7C3AED]">coders</span>{' '}
                      <span className="text-xs font-semibold text-[#7C3AED]">by liz</span>
                    </p>
                    <span className="text-[11px] text-slate-500">Versión Fondo Claro</span>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#0B0D14] border border-slate-800 flex flex-col items-center justify-center gap-3">
                  <BrandLogoMark className="w-20 h-20 shadow-lg shadow-violet-600/30 rounded-2xl" />
                  <div className="text-center">
                    <p className="font-display font-extrabold text-base text-white">
                      vibe<span className="text-violet-400">coders</span>{' '}
                      <span className="text-xs font-semibold text-amber-400">by liz</span>
                    </p>
                    <span className="text-[11px] text-slate-400">Versión Fondo Oscuro</span>
                  </div>
                </div>
              </div>

              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  darkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                El logotipo combina los corchetes de programación (<code>&lt; &gt;</code>) con un
                destello central de Inteligencia Artificial y la paleta oficial en morado
                vibrante (<code>#7C3AED</code>), índigo (<code>#4F46E5</code>) y ámbar creativo.
                Ya está configurado también como <strong>favicon</strong> de la pestaña.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleDownloadLogoSvg}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#7C3AED] hover:bg-violet-700 text-white text-sm font-bold shadow-md transition-all active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  <span>Descargar archivo .SVG</span>
                </button>
                <button
                  onClick={() =>
                    handleCopyText(
                      OFFICIAL_LOGO_SVG_STRING,
                      '¡Código SVG del logotipo copiado!'
                    )
                  }
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-bold transition-all active:scale-95 ${
                    darkMode
                      ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                      : 'bg-white border-[#E5E7EB] text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Copy className="w-4 h-4 text-[#7C3AED]" />
                  <span>Copiar código SVG</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: GUÍA DE PUBLICACIÓN E INDEXACIÓN EN EL BUSCADOR DE GOOGLE (SEO)
      ==================================================================== */}
      {showSeoGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setShowSeoGuideModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-3xl max-h-[90vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden ${
              darkMode
                ? 'bg-[#131726] border-slate-800 text-slate-100'
                : 'bg-white border-[#E5E7EB] text-slate-900'
            }`}
          >
            <div
              className={`px-5 sm:px-7 py-4 sm:py-5 border-b flex items-center justify-between gap-3 ${
                darkMode
                  ? 'bg-[#0E111B] border-slate-800'
                  : 'bg-[#F5F3FF]/80 border-[#E5E7EB]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md">
                  <SearchCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    SEO &amp; Visibilidad Web
                  </span>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl">
                    Cómo aparecer en el buscador de Google
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setShowSeoGuideModal(false)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-7 overflow-y-auto space-y-6">
              {/* Estado técnico actual */}
              <div
                className={`p-4 rounded-2xl border flex items-start gap-3 ${
                  darkMode
                    ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-200'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm space-y-1">
                  <p className="font-bold">
                    ¡Tu aplicación ya tiene el SEO técnico activado!
                  </p>
                  <p className="opacity-90">
                    Esta página ya incluye etiquetas <code>title</code>,{' '}
                    <code>meta description</code>, Open Graph para redes sociales, favicon
                    SVG y datos estructurados <strong>JSON-LD Schema.org (Course)</strong>{' '}
                    para que Google entienda tu plataforma.
                  </p>
                </div>
              </div>

              {/* 4 Pasos para salir en Google */}
              <div className="space-y-3">
                <h4 className="font-display font-bold text-base sm:text-lg">
                  4 Pasos para indexar &ldquo;vibecoders by liz&rdquo; en Google:
                </h4>

                {[
                  {
                    step: '1',
                    title: 'Publícala gratis en Vercel o Netlify',
                    desc: 'Sube el proyecto a GitHub e impórtalo en vercel.com o netlify.com. Obtendrás un enlace HTTPS real al instante (ej. vibecoders-by-liz.vercel.app).'
                  },
                  {
                    step: '2',
                    title: 'Conecta tu dominio propio (Opcional pero recomendado)',
                    desc: 'Registra un dominio como vibecodersbyliz.com en Namecheap, Porkbun o GoDaddy y conéctalo en la pestaña "Domains" de Vercel con un clic.'
                  },
                  {
                    step: '3',
                    title: 'Regístrala en Google Search Console (Gratis)',
                    desc: 'Entra a search.google.com/search-console, añade tu URL y verifica la propiedad con la etiqueta HTML que te da Google.'
                  },
                  {
                    step: '4',
                    title: 'Haz clic en "Solicitar indexación"',
                    desc: 'Pega tu enlace en la barra superior de Google Search Console y presiona "Solicitar indexación". En 24 a 72 horas tu web aparecerá al buscar "vibecoders by liz" en Google.'
                  }
                ].map((item) => (
                  <div
                    key={item.step}
                    className={`p-4 rounded-2xl border flex items-start gap-3.5 ${
                      darkMode
                        ? 'bg-[#0E111B] border-slate-800'
                        : 'bg-[#FAFAFA] border-[#E5E7EB]'
                    }`}
                  >
                    <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#4F46E5] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <h5 className="font-display font-bold text-sm sm:text-base">
                        {item.title}
                      </h5>
                      <p
                        className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                          darkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Código HTML Meta Tags listo para copiar al index.html */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-sm flex items-center gap-1.5">
                    <FileCode2 className="w-4 h-4 text-[#7C3AED]" />
                    <span>Etiquetas SEO para tu archivo index.html</span>
                  </span>
                  <button
                    onClick={() =>
                      handleCopyText(
                        SEO_HEAD_SNIPPET,
                        '¡Etiquetas HTML SEO copiadas al portapapeles!'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#7C3AED] hover:bg-violet-700 text-white text-xs font-bold transition-all active:scale-95"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar HTML</span>
                  </button>
                </div>

                <pre
                  className={`p-4 rounded-2xl border text-xs leading-relaxed overflow-x-auto font-mono ${
                    darkMode
                      ? 'bg-[#0B0D14] border-slate-800 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  {SEO_HEAD_SNIPPET}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          NOTIFICACIÓN FLOTANTE TIPO TOAST (SIN ALERT NATIVO)
      ==================================================================== */}
      {toast && (
        <div
          key={toast.id}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 text-white border border-violet-500/40 shadow-2xl shadow-violet-950/40 text-xs sm:text-sm font-semibold animate-bounce"
        >
          <div className="w-6 h-6 rounded-full bg-[#7C3AED] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 text-white" />
          </div>
          <span>{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            aria-label="Cerrar notificación"
            className="ml-1 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}