export type Locale = "en" | "es";
export type Area = "software" | "data" | "operations";
export type Status = "live" | "demo" | "dev" | "practice" | "paused";

export const profile = {
  name: "Daniel Burgoa",
  github: "https://github.com/iamFear",
  linkedin: "https://www.linkedin.com/in/danielburgoa/",
  email: "danielburgoa50@gmail.com",
  company: "https://www.astodev.com/nosotros/",
  resume: "/daniel-burgoa-resume.pdf",
};

export const localeRoot = (locale: Locale) => locale === "en" ? "/" : "/es/";
export const projectPath = (locale: Locale, slug: string) =>
  `${localeRoot(locale)}${locale === "en" ? "work" : "proyectos"}/${slug}/`;
export const otherLocale = (locale: Locale) => locale === "en" ? "es" : "en";

export const copy = {
  en: {
    skip: "Skip to content", mainNav: "Main navigation",
    work: "Work", experience: "Experience", contact: "Contact", language: "Español",
    role: "Software developer, data analyst & operations specialist",
    roles: ["Software developer", "Data analyst", "Operations specialist"],
    location: "Medellín, Colombia",
    availability: "Open to software, data and operations roles", founder: "Founder & CEO at Astodev",
    intro: "I build web applications, analyze data, and streamline the operations behind them. Four years running e-commerce operations and analytics taught me where software and data make the biggest difference.",
    viewWork: "Explore my work", cv: "Download CV", cvNote: "PDF in English",
    focusTitle: "Where I can contribute",
    focusIntro: "Three areas, one habit: find the process behind a problem, then improve it with software and data.",
    seeProject: "Case studies",
    selected: "Selected work",
    workIntro: "Client sites, products in development, internal tools, data analysis and automation. Filter by the area you are hiring for.",
    filterLabel: "Filter projects by area", all: "All",
    areaNames: { software: "Software", data: "Data", operations: "Operations" },
    statusNames: { live: "Live", demo: "Demo", dev: "In development", practice: "Practice", paused: "Paused" },
    statusLabel: "Status", updatedLabel: "Last updated",
    logTitle: "Development log", logNext: "Next",
    allRepos: "All repositories",
    moreTitle: "Smaller projects", moreIntro: "Earlier repositories that show how I learned.",
    experienceIntro: "I came to software through operations. At The DJ Hookup, I worked across logistics and catalog analysis. At Astodev, I take that same practical approach to client problems and product decisions.",
    jobs: [
      {
        company: "Astodev", role: "Founder & Chief Executive Officer", time: "Aug 2026 – Present",
        body: "I lead strategy, business development, and technical direction, and I work with clients to define software around their operational needs.",
        points: [
          "Built the company site, a prospecting CRM, client websites and Lotus, a fintech product now in development.",
          "Run delivery end to end: scoping, design, code, testing and deployment.",
          "Use AI agents and written specs to move faster without losing track of decisions.",
        ],
      },
      {
        company: "The DJ Hookup", role: "Operations Associate & Business Analyst", time: "Jul 2022 – Aug 2026",
        body: "Four years keeping a small e-commerce business running day to day.",
        points: [
          "Coordinated daily logistics and communication with carriers.",
          "Analyzed data to guide catalog decisions and company-wide strategy.",
          "Worked on Magento and Shopify e-commerce platforms.",
        ],
      },
    ],
    stackTitle: "Tools I work with",
    studiesTitle: "Education & training",
    studies: [
      "Universidad EIA · One year of Systems Engineering coursework",
      "Codecademy · Business Analyst path, Python for data analysis (2026)",
      "Codecademy · Fundamentals of Cybersecurity (2026)",
      "Udemy · The Complete JavaScript Course (2025)",
      "Udemy · Responsive Websites with HTML & CSS (2023)",
    ],
    contactTitle: "Let’s talk.",
    contactBody: "I’m open to software development, data analysis and operations roles. If your team builds web products, works with data, or wants complex workflows to run more smoothly, I’d like to hear what you’re working on.",
    linkedin: "Message me on LinkedIn", emailMe: "Email me", backToTop: "Back to top",
    backToWork: "Back to work", repo: "View source on GitHub", live: "Visit live site",
    problem: "What I wanted to solve", build: "How I built it", result: "What it does today",
    next: "Next project",
    meta: "Daniel Burgoa is a software developer, data analyst and operations specialist in Medellín, Colombia. He builds web applications, fintech software, data analysis and business automation.",
  },
  es: {
    skip: "Saltar al contenido", mainNav: "Navegación principal",
    work: "Proyectos", experience: "Experiencia", contact: "Contacto", language: "English",
    role: "Desarrollador de software, analista de datos y especialista en operaciones",
    roles: ["Desarrollador de software", "Analista de datos", "Especialista en operaciones"],
    location: "Medellín, Colombia",
    availability: "Abierto a roles de software, datos y operaciones", founder: "Fundador y CEO de Astodev",
    intro: "Desarrollo aplicaciones web, analizo datos y optimizo las operaciones que las rodean. Cuatro años en operaciones y análisis de comercio electrónico me enseñaron dónde el software y los datos marcan más diferencia.",
    viewWork: "Ver mis proyectos", cv: "Descargar CV", cvNote: "PDF en inglés",
    focusTitle: "Dónde puedo aportar",
    focusIntro: "Tres áreas y un mismo hábito: entender el proceso detrás de un problema y mejorarlo con software y datos.",
    seeProject: "Casos de estudio",
    selected: "Proyectos destacados",
    workIntro: "Sitios para clientes, productos en desarrollo, herramientas internas, análisis de datos y automatización. Filtra por el área que buscas.",
    filterLabel: "Filtrar proyectos por área", all: "Todos",
    areaNames: { software: "Software", data: "Datos", operations: "Operaciones" },
    statusNames: { live: "En línea", demo: "Demo", dev: "En desarrollo", practice: "Práctica", paused: "En pausa" },
    statusLabel: "Estado", updatedLabel: "Última actualización",
    logTitle: "Bitácora de desarrollo", logNext: "Siguiente",
    allRepos: "Todos los repositorios",
    moreTitle: "Proyectos menores", moreIntro: "Repositorios anteriores que muestran cómo aprendí.",
    experienceIntro: "Llegué al desarrollo desde el área de operaciones. En The DJ Hookup trabajé en logística y análisis de catálogo. En Astodev uso ese mismo criterio práctico para resolver problemas de clientes y tomar decisiones de producto.",
    jobs: [
      {
        company: "Astodev", role: "Fundador y director ejecutivo", time: "Ago 2026 – Actualidad",
        body: "Lidero la estrategia, el desarrollo de negocio y la dirección técnica, y trabajo con clientes para definir software según sus necesidades operativas.",
        points: [
          "Construí el sitio de la empresa, un CRM de prospección, sitios web para clientes y Lotus, un producto fintech en desarrollo.",
          "Llevo la entrega de principio a fin: alcance, diseño, código, pruebas y despliegue.",
          "Uso agentes de IA y especificaciones escritas para avanzar más rápido sin perder el hilo de las decisiones.",
        ],
      },
      {
        company: "The DJ Hookup", role: "Asociado de Operaciones y Analista de Negocio", time: "Jul 2022 – Ago 2026",
        body: "Cuatro años sosteniendo el día a día de un pequeño negocio de comercio electrónico.",
        points: [
          "Coordiné la logística diaria y la comunicación con transportistas.",
          "Analicé datos para orientar decisiones de catálogo y la estrategia de la empresa.",
          "Trabajé con las plataformas de comercio electrónico Magento y Shopify.",
        ],
      },
    ],
    stackTitle: "Herramientas de trabajo",
    studiesTitle: "Educación y formación",
    studies: [
      "Universidad EIA · Un año de estudios en Ingeniería de Sistemas",
      "Codecademy · Ruta Business Analyst, Python para análisis de datos (2026)",
      "Codecademy · Fundamentos de ciberseguridad (2026)",
      "Udemy · Curso completo de JavaScript (2025)",
      "Udemy · Sitios web adaptables con HTML y CSS (2023)",
    ],
    contactTitle: "Hablemos.",
    contactBody: "Estoy abierto a roles de desarrollo de software, análisis de datos y operaciones. Si tu equipo crea productos web, trabaja con datos o quiere que sus procesos complejos funcionen mejor, me gustaría saber en qué está trabajando.",
    linkedin: "Escríbeme por LinkedIn", emailMe: "Escríbeme por correo", backToTop: "Volver arriba",
    backToWork: "Volver a proyectos", repo: "Ver código en GitHub", live: "Visitar el sitio",
    problem: "Qué quería resolver", build: "Cómo lo construí", result: "Qué hace hoy",
    next: "Siguiente proyecto",
    meta: "Daniel Burgoa es desarrollador de software, analista de datos y especialista en operaciones en Medellín, Colombia. Desarrolla aplicaciones web, software fintech, análisis de datos y automatización de procesos.",
  },
} as const;

type ProjectText = {
  title: string;
  category: string;
  blurb: string;
  problem: string;
  build: string;
  result: string;
  proof: { value: string; label: string };
};

type LogEntry = { when: { en: string; es: string }; en: string; es: string };

export type Project = {
  slug: string;
  art: "energy" | "terra" | "mixxx" | "prospecting" | "insurance" | "lotus" | "qualy" | "crm" | "astodev" | "regenerate" | "jobs" | "practice";
  repo: string;
  live?: string;
  stack: readonly string[];
  areas: readonly Area[];
  status: Status;
  featured?: boolean;
  /** ISO date of the last meaningful change; shown on projects still in development. */
  updated?: string;
  log?: readonly LogEntry[];
  en: ProjectText;
  es: ProjectText;
};

export const projects: readonly Project[] = [
  {
    slug: "lotus", art: "lotus", featured: true,
    repo: `${profile.github}/lotus`, live: "https://lotus-demo-col.vercel.app",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Mercado Pago", "Tailwind"],
    areas: ["software", "data", "operations"], status: "dev", updated: "2026-12-11",
    log: [
      { when: { en: "By Nov 24", es: "Antes del 24 nov" },
        en: "Simulated MVP: landing page, demo accounts, synthetic transactions, KPIs, three charts and filters.",
        es: "MVP simulado: landing, cuentas demo, transacciones sintéticas, indicadores, tres gráficos y filtros." },
      { when: { en: "Dec 4", es: "4 dic" },
        en: "Supabase Auth and Postgres with row-level security. The dashboard reads 3,000 synthetic movements, and its KPIs match the SQL aggregates.",
        es: "Supabase Auth y Postgres con seguridad por filas. El panel lee 3.000 movimientos sintéticos y sus indicadores coinciden con las agregaciones SQL." },
      { when: { en: "Dec 6", es: "6 dic" },
        en: "Payment links and subscriptions on a simulated gateway, with SQL tests for roles and row-level security.",
        es: "Links de pago y suscripciones sobre una pasarela simulada, con pruebas SQL de roles y seguridad por filas." },
      { when: { en: "Dec 8", es: "8 dic" },
        en: "Mobile pass: bottom navigation, card lists instead of wide tables, touch targets of 44 px or more, favicon and web manifest.",
        es: "Revisión móvil: navegación inferior, listas en tarjetas en lugar de tablas anchas, controles táctiles de 44 px o más, favicon y manifiesto web." },
      { when: { en: "Dec 9", es: "9 dic" },
        en: "Mercado Pago chosen as gateway. Free, Premium and Pro plans, card checkout in sandbox, merchant balances and settlements.",
        es: "Mercado Pago elegido como pasarela. Planes Gratis, Premium y Pro, checkout con tarjeta en sandbox, saldos y liquidaciones para comercios." },
      { when: { en: "Dec 10", es: "10 dic" },
        en: "Signed webhooks and an hourly reconciliation job keep charges in sync with the gateway.",
        es: "Webhooks firmados y una conciliación horaria mantienen los cobros sincronizados con la pasarela." },
      { when: { en: "Dec 11", es: "11 dic" },
        en: "Net amount explained per charge, confirmation emails to subscribers, and plan limits enforced on the server (milestone MP-06).",
        es: "Neto explicado por cobro, correos de confirmación al suscriptor y límites de plan aplicados en el servidor (hito MP-06)." },
      { when: { en: "Next", es: "Sigue" },
        en: "Conciliation of VAT and withholdings, QR payment codes, and an API with webhooks. All three are listed as coming soon on the live demo.",
        es: "Conciliación de IVA y retenciones, códigos QR de cobro y una API con webhooks. Las tres figuran como próximamente en la demo publicada." },
    ],
    en: {
      title: "Lotus", category: "Fintech SaaS · In development",
      blurb: "A recurring-payments SaaS for Colombian businesses: shareable subscription links, a hosted checkout, and a dashboard that explains what reaches the merchant after fees and taxes. It runs in Mercado Pago’s sandbox; no real money moves yet.",
      problem: "Payment providers in Colombia charge per transaction but rarely explain the net. A small business selling subscriptions over WhatsApp needs to know how much arrives after the processor’s fee, 19% VAT and withholdings, and its customers want to manage or cancel a plan without writing to the seller.",
      build: "Next.js 16, React 19 and TypeScript across the whole app, with Supabase Auth and Postgres under row-level security. Merchants create payment links; subscribers pay through Mercado Pago’s card checkout and manage their own plan. Signed webhooks and an hourly reconciliation job keep charges in sync, and plan limits are enforced on the server. A PaymentProvider interface keeps the gateway swappable. Migrations are versioned and tested against an embedded Postgres, and unit tests cover fees, netting, payouts and webhooks.",
      result: "A working beta in the sandbox: merchant dashboard, public checkout, subscriber self-service, a net breakdown per charge, Free, Premium and Pro plans, confirmation emails and admin settlements. Real payments stay off until the compliance and accounting questions in the roadmap are resolved.",
      proof: { value: "Beta", label: "sandbox only · latest milestone MP-06" },
    },
    es: {
      title: "Lotus", category: "SaaS fintech · En desarrollo",
      blurb: "Un SaaS de pagos recurrentes para negocios colombianos: links de suscripción para compartir, un checkout propio y un panel que explica cuánto le llega al comercio después de comisiones e impuestos. Funciona en el sandbox de Mercado Pago; aún no mueve dinero real.",
      problem: "Las pasarelas de pago en Colombia cobran por transacción, pero rara vez explican el neto. Un negocio pequeño que vende suscripciones por WhatsApp necesita saber cuánto recibe después de la comisión, el IVA del 19 % y las retenciones, y sus clientes quieren gestionar o cancelar su plan sin escribirle al vendedor.",
      build: "Next.js 16, React 19 y TypeScript en toda la aplicación, con Supabase Auth y Postgres bajo seguridad por filas. Los comercios crean links de pago; los suscriptores pagan con el checkout de tarjeta de Mercado Pago y gestionan su propio plan. Webhooks firmados y una conciliación horaria mantienen los cobros sincronizados, y los límites de cada plan se aplican en el servidor. Una interfaz PaymentProvider permite cambiar de pasarela. Las migraciones están versionadas y se prueban sobre un Postgres embebido, y las pruebas unitarias cubren comisiones, neto, liquidaciones y webhooks.",
      result: "Una beta funcional en el sandbox: panel del comercio, checkout público, autogestión del suscriptor, desglose del neto por cobro, planes Gratis, Premium y Pro, correos de confirmación y liquidaciones del administrador. Los pagos reales siguen desactivados hasta resolver los temas de cumplimiento y contabilidad del plan de trabajo.",
      proof: { value: "Beta", label: "solo sandbox · último hito MP-06" },
    },
  },
  {
    slug: "eficiencia-energetica", art: "energy",
    repo: `${profile.github}/eficiencia-energetica-aplicada`,
    live: "https://eficiencia-energetica-aplicada.vercel.app/",
    stack: ["Astro", "TypeScript", "Vercel"], areas: ["software"], status: "live",
    en: {
      title: "Eficiencia Energética Aplicada", category: "Web development · Client site",
      blurb: "A live website for a Colombian energy engineering firm, with a browsable archive of solar installations and a clear route to request an assessment.",
      problem: "The firm needed to explain technical services to households, institutions, and businesses. Visitors also needed a way to find examples relevant to their building before making an inquiry.",
      build: "At Astodev, I built the site with Astro and TypeScript. I structured the content so service and project detail pages can use shared templates. The repository includes a sitemap, a contact endpoint, and checks for site metadata.",
      result: "The live site presents the firm’s services and 18 installations, with photographs and technical details. Visitors can browse the project archive and submit an inquiry.",
      proof: { value: "18", label: "installation profiles on the live site" },
    },
    es: {
      title: "Eficiencia Energética Aplicada", category: "Desarrollo web · Sitio para cliente",
      blurb: "Un sitio para una empresa colombiana de ingeniería energética, con un catálogo de instalaciones solares y un formulario para solicitar un diagnóstico.",
      problem: "La empresa necesitaba explicar servicios técnicos a hogares, instituciones y negocios. Los visitantes también debían poder encontrar ejemplos relevantes para su inmueble antes de hacer una consulta.",
      build: "En Astodev desarrollé el sitio con Astro y TypeScript. Organicé el contenido para que las fichas de servicios y proyectos compartieran plantillas. El repositorio incluye un mapa del sitio, un endpoint de contacto y comprobaciones de metadatos.",
      result: "El sitio publicado presenta los servicios de la empresa y 18 instalaciones con fotografías y detalles técnicos. Los visitantes pueden consultar el catálogo y enviar una solicitud.",
      proof: { value: "18", label: "fichas de instalaciones en el sitio publicado" },
    },
  },
  {
    slug: "astodev", art: "astodev", repo: `${profile.github}/astodev`, live: "https://www.astodev.com",
    stack: ["Astro", "CSS", "Netlify Forms", "GitHub Actions"], areas: ["software"], status: "live",
    en: {
      title: "Astodev", category: "Web development · Company site",
      blurb: "The corporate site of my software studio: services, pricing by service line, an about page and a contact form that works without a backend.",
      problem: "A new studio has to explain what it sells, what it costs and how to get in touch, without a heavy stack to maintain.",
      build: "Astro pages for home, services, pricing, about and contact, built from shared components. The contact form uses Netlify Forms with a honeypot field and a confirmation page. A GitHub Actions workflow audits the landing page with Lighthouse on mobile and desktop, and every category must reach at least 95.",
      result: "A deployed site with six service lines and three ways to reach the studio: the form, email and WhatsApp.",
      proof: { value: "95+", label: "minimum Lighthouse score per category" },
    },
    es: {
      title: "Astodev", category: "Desarrollo web · Sitio corporativo",
      blurb: "El sitio corporativo de mi estudio de software: servicios, precios por línea, página institucional y un formulario de contacto que funciona sin backend.",
      problem: "Un estudio nuevo debe explicar qué vende, cuánto cuesta y cómo contactarlo, sin una infraestructura pesada que mantener.",
      build: "Páginas en Astro para inicio, servicios, precios, nosotros y contacto, construidas con componentes compartidos. El formulario usa Netlify Forms con un campo trampa contra spam y una página de confirmación. Un workflow de GitHub Actions audita la página de inicio con Lighthouse en móvil y escritorio, y cada categoría debe alcanzar al menos 95.",
      result: "Un sitio publicado con seis líneas de servicio y tres vías de contacto: el formulario, el correo y WhatsApp.",
      proof: { value: "95+", label: "puntaje mínimo de Lighthouse por categoría" },
    },
  },
  {
    slug: "astodev-crm", art: "crm", repo: `${profile.github}/astodev-crm`, live: "https://astodev-crm.vercel.app",
    stack: ["Vite", "JavaScript", "Supabase", "PostgreSQL", "Vercel"], areas: ["software", "operations"], status: "live",
    en: {
      title: "Astodev CRM", category: "Internal tool · Sales operations",
      blurb: "A prospecting CRM with Today, Pipeline, Leads and Metrics views, lead records, message templates and a light and dark theme, backed by Supabase.",
      problem: "Outreach for the studio was spread across notes and spreadsheets. I needed one place to see who to contact today, where each lead stands and which message to send next.",
      build: "A static Vite app in vanilla JavaScript, with Supabase for authentication and data. After the first release I tightened the database grants and added security headers in the Vercel config. Quick actions can be undone, a Python script builds the seed SQL for leads, and tests cover the action logic.",
      result: "A deployed CRM built around the studio’s prospecting process. The next steps on the list are migrating it to TypeScript and adding an MCP connection so an AI agent can work with the leads.",
      proof: { value: "4", label: "views: Today, Pipeline, Leads and Metrics" },
    },
    es: {
      title: "Astodev CRM", category: "Herramienta interna · Operaciones comerciales",
      blurb: "Un CRM de prospección con vistas Hoy, Pipeline, Leads y Métricas, ficha de cada lead, plantillas de mensajes y tema claro y oscuro, con datos en Supabase.",
      problem: "La prospección del estudio estaba repartida entre notas y hojas de cálculo. Necesitaba un solo lugar para ver a quién contactar hoy, en qué etapa está cada lead y qué mensaje enviar después.",
      build: "Una app estática con Vite y JavaScript, con Supabase para autenticación y datos. Tras el primer lanzamiento restringí los permisos de la base de datos y añadí cabeceras de seguridad en la configuración de Vercel. Las acciones rápidas se pueden deshacer, un script en Python genera el SQL con los leads iniciales y las pruebas cubren la lógica de las acciones.",
      result: "Un CRM publicado y construido alrededor del proceso de prospección del estudio. Lo siguiente en la lista es migrarlo a TypeScript y añadir una conexión MCP para que un agente de IA pueda trabajar con los leads.",
      proof: { value: "4", label: "vistas: Hoy, Pipeline, Leads y Métricas" },
    },
  },
  {
    slug: "qualy", art: "qualy", repo: `${profile.github}/qualy-app`,
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Playwright"], areas: ["software"], status: "paused",
    en: {
      title: "Qualy", category: "Web application · Personal product",
      blurb: "Currently offline: the demo is paused because its Supabase plan lapsed. A private workout and habit tracker: a daily agenda, workout sessions with sets, reps and rest timers, fixed and counter habits, and a weekly summary, in English and Spanish.",
      problem: "Most trackers split workouts and habits across separate apps. I wanted one daily view showing what is scheduled, when to train and which habits are still unlogged.",
      build: "Next.js App Router and strict TypeScript, with PostgreSQL on Supabase through Postgres.js. Passwords are hashed with scrypt, session tokens are stored hashed, cookies are HttpOnly and SameSite=Strict, and every query is scoped to the verified account. Counter updates run inside a transaction so simultaneous increments are not lost. The repository includes a CI workflow, Playwright tests, a written project constitution and a visual identity guide.",
      result: "The demo is paused for now because its Supabase subscription lapsed, so the live site does not work until the database is reactivated; the code and documentation are all in the repository. When running, you can create an account, schedule sessions, start a rest timer, log habits and review your week. Dates follow Bogotá’s time zone, and the interface switches between English and Spanish.",
      proof: { value: "ES · EN", label: "bilingual interface, data private to each account" },
    },
    es: {
      title: "Qualy", category: "Aplicación web · Producto personal",
      blurb: "Fuera de línea por ahora: la demo está en pausa porque venció su plan de Supabase. Una agenda privada de entrenamientos y hábitos: vista diaria, sesiones con series, repeticiones y temporizador de descanso, hábitos fijos y con contador, y un resumen semanal, en español e inglés.",
      problem: "La mayoría de las apps separan entrenamientos y hábitos. Quería una sola vista diaria con lo que está programado, a qué hora entrenar y qué hábitos faltan por registrar.",
      build: "App Router de Next.js y TypeScript estricto, con PostgreSQL en Supabase mediante Postgres.js. Las contraseñas se guardan con scrypt, los tokens de sesión se almacenan como hash, las cookies son HttpOnly y SameSite=Strict, y cada consulta se limita a la cuenta verificada. Los contadores se actualizan dentro de una transacción para no perder incrementos simultáneos. El repositorio incluye un flujo de CI, pruebas con Playwright, una constitución del proyecto y una guía de identidad visual.",
      result: "La demo está en pausa porque venció su suscripción de Supabase, así que el sitio no funciona hasta reactivar la base de datos; el código y la documentación están completos en el repositorio. Cuando está activa, puedes crear una cuenta, programar sesiones, usar el temporizador de descanso, registrar hábitos y revisar tu semana. Las fechas siguen la zona horaria de Bogotá y la interfaz cambia entre español e inglés.",
      proof: { value: "ES · EN", label: "interfaz bilingüe, datos privados por cuenta" },
    },
  },
  {
    slug: "regenerate-colombia", art: "regenerate", repo: `${profile.github}/regenerate-colombia`, live: "https://regenerate-colombia.vercel.app",
    stack: ["Astro", "TypeScript", "CSS", "GSAP"], areas: ["software"], status: "live",
    en: {
      title: "Regenerate Colombia", category: "Web development · Landing page",
      blurb: "A Spanish-language landing page with service pricing in COP, an FAQ, a carousel and a booking form, using the brand’s own logos and colors.",
      problem: "The brand needed a landing page that presents its services and invites visitors to book, while the booking back end was still pending.",
      build: "Static HTML from Astro and TypeScript, with GSAP ScrollTrigger animation, a self-hosted Outfit font and optimized WebP photographs. Services, prices and FAQs live in a single data file. The form validates input and runs in demo mode until an HTTPS endpoint is configured; the README lists the payload, consent and privacy steps required before launch.",
      result: "A deployed page whose copy, prices and FAQ can be edited in one file. The form does not store or send data yet, and the example prices still need verifying before launch.",
      proof: { value: "1 file", label: "holds every service, price and FAQ" },
    },
    es: {
      title: "Regenerate Colombia", category: "Desarrollo web · Landing page",
      blurb: "Una landing page en español con precios de servicios en COP, preguntas frecuentes, carrusel y formulario de reservas, con los logos y colores propios de la marca.",
      problem: "La marca necesitaba una página que presentara sus servicios e invitara a reservar, mientras el backend de reservas seguía pendiente.",
      build: "HTML estático generado con Astro y TypeScript, con animación GSAP ScrollTrigger, tipografía Outfit alojada localmente y fotografías WebP optimizadas. Los servicios, precios y preguntas frecuentes viven en un solo archivo de datos. El formulario valida los campos y funciona en modo demostración hasta configurar un endpoint HTTPS; el README detalla los datos, el consentimiento y la privacidad que faltan antes del lanzamiento.",
      result: "Una página publicada cuyo contenido, precios y preguntas se editan en un solo archivo. El formulario aún no guarda ni envía datos, y los precios de ejemplo deben verificarse antes del lanzamiento.",
      proof: { value: "1 archivo", label: "con todos los servicios, precios y preguntas" },
    },
  },
  {
    slug: "terra", art: "terra", repo: `${profile.github}/glamping-demo`, stack: ["Astro", "TypeScript", "CSS"], areas: ["software"], status: "demo",
    en: {
      title: "TERRA", category: "Web application · Demo",
      blurb: "A booking prototype for Colombian glamping businesses, with accommodation pages, a three-step reservation flow, and an owner dashboard.",
      problem: "A glamping operator needs to show guests what they can book and give them a clear path from browsing stays to making a reservation. I wanted a demo that showed both the guest journey and the owner’s side before committing to a backend.",
      build: "I used Astro and TypeScript to build accommodation pages, organize property and pricing data, and implement the reservation steps. The browser calculates the booking total and stores a reference locally. An owner dashboard shows how a backend could support the operator.",
      result: "The demo lets you complete a simulated reservation and explore the owner dashboard with sample data. It does not process payments or make live bookings. The repository documents the proposed backend separately.",
      proof: { value: "3", label: "steps in the booking flow" },
    },
    es: {
      title: "TERRA", category: "Aplicación web · Demo",
      blurb: "Un prototipo de reservas para glampings colombianos, con fichas de alojamiento, un flujo de tres pasos y un panel para propietarios.",
      problem: "Un glamping necesita mostrar qué alojamientos ofrece y facilitar el paso de la búsqueda a la reserva. Quería una demo que mostrara tanto la experiencia del huésped como la del propietario antes de implementar un backend.",
      build: "Usé Astro y TypeScript para crear las fichas, organizar los datos de alojamientos y precios e implementar el flujo de reserva. El navegador calcula el total y guarda una referencia local. El panel del propietario muestra cómo un backend podría dar soporte a la operación.",
      result: "La demo permite completar una reserva simulada y explorar el panel con datos de ejemplo. No procesa pagos ni crea reservas reales. El repositorio documenta por separado la propuesta de backend.",
      proof: { value: "3", label: "pasos en el flujo de reserva" },
    },
  },
  {
    slug: "ai-prospecting", art: "prospecting", repo: `${profile.github}/skill-encontrar-clientes`, stack: ["AI agents", "Markdown", "CSV"], areas: ["operations"], status: "live",
    en: {
      title: "AI Prospecting Skill", category: "Workflow automation · Personal",
      blurb: "A reusable agent workflow that verifies public sources, drafts tailored outreach, and keeps a record so the next research run does not repeat leads.",
      problem: "Prospecting work is easy to duplicate. If the source, contact route, and rationale disappear into a chat, the next research round starts from scratch.",
      build: "I defined a repeatable workflow that starts with company context, checks public sources, separates potential customers from partners, and ranks the results. The skill records sources and suggested next steps in a reusable register, using a spreadsheet or CSV according to what the agent can access.",
      result: "Each run targets ten prospective customers and five commercial partners. The workflow checks the existing register for duplicates and prepares drafts without sending them.",
      proof: { value: "10 + 5", label: "customer and partner prospects per run" },
    },
    es: {
      title: "Skill de prospección con IA", category: "Automatización · Proyecto personal",
      blurb: "Un flujo reutilizable para agentes de IA que verifica fuentes públicas, prepara mensajes personalizados y registra resultados para no repetir prospectos.",
      problem: "Es fácil duplicar el trabajo de prospección. Si la fuente, el canal de contacto y el motivo para contactar a una empresa se quedan en un chat, la siguiente ronda parte de cero.",
      build: "Definí un flujo que parte del contexto de la empresa, comprueba fuentes públicas, separa clientes potenciales de socios y prioriza los resultados. La skill guarda las fuentes y los próximos pasos en una hoja de cálculo o en archivos CSV, según el acceso del agente.",
      result: "Cada ejecución busca diez clientes potenciales y cinco socios comerciales. El flujo consulta el registro para evitar duplicados y prepara borradores sin enviarlos.",
      proof: { value: "10 + 5", label: "clientes y socios potenciales por ejecución" },
    },
  },
  {
    slug: "job-search-skill", art: "jobs", repo: `${profile.github}/trabajos-encontrar`,
    stack: ["AI agents", "Markdown", "skills.sh"], areas: ["operations"], status: "live",
    en: {
      title: "Job Search Skill", category: "Workflow automation · Open source",
      blurb: "An installable skill for AI agents that compares job platforms, finds up to five active openings that match your profile and prepares a CV tailored to each one.",
      problem: "Job hunting repeats the same steps: compare platforms, check that a posting is still active, and rewrite a CV for each role. I wanted an agent to take the repetitive part and leave the decisions to the candidate.",
      build: "A Spanish-language skill that starts from the candidate’s location, work mode, experience and preferences, including the kind of work to avoid. The agent verifies openings on the web and produces tailored CVs, for example as DOCX files. It installs with one command from skills.sh.",
      result: "A public skill anyone can install with a single command. Each request returns up to five verified openings, each with a CV adapted to it.",
      proof: { value: "5", label: "active openings per request, each with a tailored CV" },
    },
    es: {
      title: "Skill de búsqueda de empleo", category: "Automatización · Código abierto",
      blurb: "Una skill instalable para agentes de IA que compara plataformas de empleo, encuentra hasta cinco vacantes activas según tu perfil y prepara un CV adaptado a cada una.",
      problem: "Buscar empleo repite los mismos pasos: comparar plataformas, comprobar que la vacante sigue activa y reescribir el CV para cada cargo. Quería que un agente asumiera lo repetitivo y dejara las decisiones a la persona candidata.",
      build: "Una skill en español que parte de la ubicación, la modalidad, la experiencia y las preferencias de la persona, incluido el tipo de trabajo que quiere descartar. El agente verifica las vacantes en la web y genera CV adaptados, por ejemplo en DOCX. Se instala con un solo comando desde skills.sh.",
      result: "Una skill pública que cualquiera puede instalar con un comando. Cada solicitud devuelve hasta cinco vacantes verificadas, cada una con un CV adaptado.",
      proof: { value: "5", label: "vacantes activas por solicitud, cada una con su CV" },
    },
  },
  {
    slug: "launchpad-mixxx", art: "mixxx", repo: `${profile.github}/Launchpad-Mixxx-DJ`, stack: ["Python", "MIDI", "CoreMIDI"], areas: ["software"], status: "demo",
    en: {
      title: "Launchpad × Mixxx", category: "Creative coding · Hackathon",
      blurb: "A Python MIDI bridge that turns a Novation Launchpad MK2 into a two-deck DJ controller for Mixxx. An on-screen emulator works without the hardware.",
      problem: "I wanted to play a full Mixxx set with a Launchpad MK2 instead of a dedicated DJ controller. The same grid had to handle deck controls, mixing, and effects without losing track of which mode was active.",
      build: "I mapped pad presses to MIDI commands and used two profiles to switch between decks and mixer controls. Press-and-hold controls repeat in small steps; one-shot controls fire once. Mixxx still handles audio, and the bridge updates the Launchpad LEDs without feeding those updates back as input.",
      result: "Both the physical Launchpad and the on-screen emulator control Mixxx on macOS. The repository includes a scripted two-track transition, setup instructions, and tests for mapping and control behavior.",
      proof: { value: "2", label: "control profiles on one grid" },
    },
    es: {
      title: "Launchpad × Mixxx", category: "Programación creativa · Hackathon",
      blurb: "Un puente MIDI en Python que convierte un Novation Launchpad MK2 en un controlador de dos decks para Mixxx. El emulador funciona sin el dispositivo.",
      problem: "Quería mezclar una sesión completa en Mixxx con un Launchpad MK2, sin un controlador de DJ dedicado. La misma cuadrícula tenía que manejar los decks, la mezcla y los efectos sin confundir los modos.",
      build: "Asigné comandos MIDI a los botones y creé dos perfiles para alternar entre los decks y los controles de mezcla. Algunos comandos se repiten al mantener pulsado un botón; otros se ejecutan una sola vez. Mixxx sigue procesando el audio y el puente actualiza los LED sin interpretar esas actualizaciones como entradas.",
      result: "Tanto el Launchpad físico como el emulador controlan Mixxx en macOS. El repositorio incluye una transición programada entre dos pistas, instrucciones de configuración y pruebas de mapeo y de controles.",
      proof: { value: "2", label: "perfiles de control en una cuadrícula" },
    },
  },
  {
    slug: "insurance-analysis", art: "insurance", repo: `${profile.github}/Insurance_Costs_Analysis`, stack: ["Python", "CSV"], areas: ["data"], status: "practice",
    en: {
      title: "Insurance Cost Analysis", category: "Data analysis · Practice project",
      blurb: "An exploratory Python project that parses a fictional insurance dataset and compares BMI across smoker and non-smoker groups.",
      problem: "Before drawing conclusions from a CSV, I wanted to check what the records contained and make the first comparison reproducible.",
      build: "I used Python’s standard-library CSV module to load the data, convert numeric fields, and group records. The initial inspection documented one exact duplicate in the source. The script keeps the input file unchanged.",
      result: "The current script reports average BMI for smokers and non-smokers and the relative difference. The dataset is fictional, and the comparison is descriptive. No predictive model has been implemented.",
      proof: { value: "1,338", label: "fictional records in the CSV" },
    },
    es: {
      title: "Análisis de costos de seguros", category: "Análisis de datos · Práctica",
      blurb: "Un proyecto exploratorio en Python que lee datos ficticios de seguros y compara el IMC entre personas fumadoras y no fumadoras.",
      problem: "Antes de sacar conclusiones de un CSV, quería inspeccionar los registros y asegurarme de que la primera comparación se pudiera reproducir.",
      build: "Usé el módulo CSV de la biblioteca estándar de Python para cargar los datos, convertir campos numéricos y agrupar registros. La inspección inicial documentó un duplicado exacto. El script no modifica el archivo original.",
      result: "El script calcula el IMC promedio de ambos grupos y la diferencia relativa. Los datos son ficticios y la comparación es descriptiva. No hay un modelo predictivo implementado.",
      proof: { value: "1.338", label: "registros ficticios en el CSV" },
    },
  },
  {
    slug: "python-sql-practice", art: "practice", repo: `${profile.github}/business-analyst-codecademy`,
    stack: ["Python", "SQL", "Jupyter"], areas: ["data"], status: "practice",
    en: {
      title: "Python & SQL Practice", category: "Data analysis · Coursework",
      blurb: "Exercises from Codecademy’s Business Analyst path: linear regression written by hand, data-handling functions in Python, and a small SQL product schema.",
      problem: "I wanted to understand the methods behind analysis tools before relying on them, instead of only calling a library.",
      build: "In Python I implemented a line of best fit, computing the slope and intercept from the means and holding out the last observations as a test set. I also wrote functions that organize data about Category 5 hurricanes. A companion SQL repository creates a product table and filters it with queries.",
      result: "Runnable scripts and notebooks. The datasets are invented or provided by the course, so the repositories show method, not business findings.",
      proof: { value: "2", label: "regression scripts written in plain Python" },
    },
    es: {
      title: "Práctica de Python y SQL", category: "Análisis de datos · Formación",
      blurb: "Ejercicios de la ruta Business Analyst de Codecademy: regresión lineal escrita a mano, funciones para manejar datos en Python y un pequeño esquema SQL de productos.",
      problem: "Quería entender los métodos detrás de las herramientas de análisis antes de depender de ellas, en lugar de limitarme a llamar a una biblioteca.",
      build: "En Python implementé una recta de mejor ajuste: calculé la pendiente y el intercepto a partir de los promedios y reservé las últimas observaciones como datos de prueba. También escribí funciones que organizan datos de huracanes de categoría 5. Un repositorio de SQL crea una tabla de productos y la filtra con consultas.",
      result: "Scripts y cuadernos que se pueden ejecutar. Los datos son inventados o provienen del curso, así que los repositorios muestran método, no hallazgos de negocio.",
      proof: { value: "2", label: "scripts de regresión escritos en Python puro" },
    },
  },
];

export const skillGroups = [
  { en: "Software", es: "Software", items: ["TypeScript", "JavaScript", "React", "Next.js", "Astro", "Vite", "Node.js", "HTML & CSS", "GSAP", "Playwright", "Java"] },
  { en: "Data & back end", es: "Datos y back end", items: ["Excel", "Google Sheets", "Data visualization", "Python", "SQL", "PostgreSQL", "Supabase (Auth, RLS)", "Linear regression", "Recharts", "CSV analysis"],
    itemsEs: ["Excel", "Google Sheets", "Visualización de datos", "Python", "SQL", "PostgreSQL", "Supabase (Auth, RLS)", "Regresión lineal", "Recharts", "Análisis de CSV"] },
  { en: "Payments & integrations", es: "Pagos e integraciones", items: ["Mercado Pago (sandbox)", "Webhooks", "Transactional email (Resend)", "Netlify Forms"] },
  { en: "Operations & commerce", es: "Operaciones y comercio", items: ["Logistics & carrier coordination", "Catalog analysis", "Shopify", "Magento", "CRM & pipeline processes"],
    itemsEs: ["Logística y coordinación con transportistas", "Análisis de catálogo", "Shopify", "Magento", "CRM y procesos de pipeline"] },
  { en: "AI & automation", es: "IA y automatización", items: ["AI agent skills", "Spec-driven development", "Claude Code & Codex", "Workflow automation"],
    itemsEs: ["Skills para agentes de IA", "Desarrollo guiado por especificaciones", "Claude Code y Codex", "Automatización de procesos"] },
  { en: "Delivery", es: "Entrega", items: ["Git & GitHub", "GitHub Actions", "Vercel", "Netlify", "Lighthouse"] },
] as const satisfies readonly { en: string; es: string; items: readonly string[]; itemsEs?: readonly string[] }[];

export const focusAreas = [
  {
    key: "software", slugs: ["lotus", "qualy", "eficiencia-energetica"],
    en: { title: "Software development", body: "Full-stack web applications in TypeScript, React and Next.js, plus content sites in Astro. I like back ends with real constraints: row-level security, payment webhooks, versioned migrations and automated tests." },
    es: { title: "Desarrollo de software", body: "Aplicaciones web de extremo a extremo con TypeScript, React y Next.js, y sitios de contenido con Astro. Me gustan los back ends con restricciones reales: seguridad por filas, webhooks de pagos, migraciones versionadas y pruebas automáticas." },
  },
  {
    key: "data", slugs: ["python-sql-practice", "insurance-analysis", "lotus"],
    en: { title: "Data analysis", body: "Extensive hands-on experience with Excel, Google Sheets and data visualization tools, plus Python and SQL analysis and dashboards whose figures reconcile with the source. At The DJ Hookup I used data to guide catalog decisions; today I apply the same habit to product metrics, like the per-charge net breakdown in Lotus." },
    es: { title: "Análisis de datos", body: "Amplia experiencia práctica con Excel, Google Sheets y herramientas de visualización de datos, además de análisis con Python y SQL y paneles cuyas cifras coinciden con la fuente. En The DJ Hookup usé datos para orientar decisiones de catálogo; hoy aplico el mismo hábito a métricas de producto, como el desglose del neto por cobro en Lotus." },
  },
  {
    key: "operations", slugs: ["astodev-crm", "ai-prospecting", "job-search-skill"],
    en: { title: "Operations & automation", body: "Four years coordinating logistics, carriers and catalog work in e-commerce. At Astodev I turn that experience into tools: a prospecting CRM, an AI prospecting workflow and a job-search skill." },
    es: { title: "Operaciones y automatización", body: "Cuatro años coordinando logística, transportistas y catálogo en comercio electrónico. En Astodev convierto esa experiencia en herramientas: un CRM de prospección, un flujo de prospección con IA y una skill de búsqueda de empleo." },
  },
] as const;

export const moreProjects = [
  { name: "Semaforizalo", repo: `${profile.github}/semaforizalo`,
    en: "Team simulation of adaptive traffic lights that react to traffic and the time of day. HTML, CSS, JavaScript and Python, built at EIA.",
    es: "Simulación en equipo de semáforos adaptativos que reaccionan al tráfico y a la hora del día. HTML, CSS, JavaScript y Python, creado en la EIA." },
  { name: "FinanzasYa", repo: `${profile.github}/FinanzasYa`,
    en: "Calculates a daily budget from an available amount and the days left in the month, handling decimal separators.",
    es: "Calcula un presupuesto diario a partir de un monto disponible y los días que quedan del mes, con manejo de separadores decimales." },
  { name: "Biblioteca-ED", repo: `${profile.github}/Biblioteca-ED`,
    en: "A library system in Java that models books, copies, users and loan tickets.",
    es: "Un sistema de biblioteca en Java que modela libros, ejemplares, usuarios y tickets de préstamo." },
  { name: "JavaScript course projects", repo: `${profile.github}?tab=repositories`,
    en: "forkify, Mapty and Budget Manager, built while learning JavaScript.",
    es: "forkify, Mapty y Budget Manager, creados mientras aprendía JavaScript." },
] as const;
