// Textos de la interfaz en español e inglés.
// Los datos de cada proyecto viven en src/data/proyectos.js.

const CV_ES = "/CV_Jorge_Oteiza_Full_Stack_Developer.pdf";

const ui = {
  es: {
    meta: {
      title: "Jorge Oteiza | Full Stack Developer Junior",
      locale: "es-CL",
    },
    cv: {
      url: CV_ES,
      label: "Ver CV",
      fullLabel: "Ver currículum completo",
      ariaFull: "Abrir currículum de Jorge Oteiza en una pestaña nueva",
    },
    nav: {
      logoAlt: "Logo Full Stack Enduro de Jorge Oteiza",
      open: "Abrir navegación",
      close: "Cerrar navegación",
      projects: "Proyectos",
      technologies: "Tecnologías",
      about: "Sobre mí",
      contact: "Contacto",
      languageGroup: "Idioma",
    },
    home: {
      availability: "Disponible para nuevos desafíos",
      kicker: "Jorge Oteiza · Full Stack Developer Junior",
      titleStart: "Desarrollo aplicaciones web ",
      titleEm: "de principio a fin.",
      description:
        "Trabajo con React y Python y llevo mis proyectos desde la interfaz y las APIs hasta el despliegue. Minimarket Manager, en uso diario, combina caja sin internet y administración web.",
      viewProjects: "Ver proyectos",
      socialLabel: "Redes profesionales",
      proof: [
        "Aplicaciones reales",
        "APIs REST",
        "Experiencia de usuario",
        "Datos y automatización",
      ],
    },
    projects: {
      eyebrow: "Trabajo seleccionado",
      title: "Proyectos destacados",
      intro:
        "Explora un punto de venta que funciona sin internet, una calculadora de viajes en producción y otros proyectos de autenticación y comercio electrónico.",
      featured: "Proyecto destacado",
      case: "Caso",
      mainTech: "Tecnologías principales",
      explore: "Explorar proyecto",
      exploreAria: (titulo) => `Ver caso completo de ${titulo}`,
      viewApp: "Ver aplicación",
      viewRepo: "Ver repositorio",
      viewApiDocs: "Ver documentación API",
      othersEyebrow: "Más exploraciones",
      othersTitle: "Otros proyectos",
      previousImage: (titulo) => `Ver imagen anterior de ${titulo}`,
      nextImage: (titulo) => `Ver imagen siguiente de ${titulo}`,
      previousImageDetail: (titulo) => `Ver imagen anterior de ${titulo} en detalle`,
      nextImageDetail: (titulo) => `Ver imagen siguiente de ${titulo} en detalle`,
      imageN: (n, titulo) => `Ver imagen ${n} de ${titulo}`,
      playDemo: "Reproducir demostración",
      pauseDemo: "Pausar demostración",
      demoProgress: "Posición del video",
      projectImages: "Imágenes del proyecto",
      closeDetail: "Cerrar detalle del proyecto",
      publicationStatus: "Estado de publicación",
      role: "Rol",
      stack: "Stack",
      solves: "Qué resuelve",
      workMethod: "Método de trabajo",
      technicalHighlight: "Aporte técnico destacado",
      quality: "Calidad y validación",
      origin: "Origen del proyecto",
      privateRepo: "Repositorio privado",
    },
    tech: {
      title: "Tecnologías que uso en mis proyectos",
      groups: {
        frontend: "Frontend",
        backend: "Backend y APIs",
        data: "Datos e infraestructura",
        testing: "Pruebas y flujo de trabajo",
        tools: "Herramientas complementarias",
      },
      toolsDescription:
        "Diseño, empaquetado y asistentes de IA utilizados como apoyo al desarrollo.",
    },
    about: {
      eyebrow: "La persona detrás del código",
      title: "Sobre mí",
      lead: "Me gusta entender cómo se trabaja en la práctica y crear herramientas que faciliten el día a día.",
      paragraphs: [
        "Soy desarrollador Full Stack Junior. Mi proyecto principal, Minimarket Manager, es un sistema de punto de venta e inventario que un minimarket familiar usa a diario, incluso sin conexión. También desarrollé y mantengo en producción Travel Calculator, una aplicación para estimar el consumo y el costo de combustible de una ruta.",
        "Creé AuthFlow como proyecto personal para implementar autenticación y gestión de cuentas. Durante mi formación en 4Geeks Academy (julio a diciembre de 2023), participé en el desarrollo de El Rincón del Vino como proyecto final colaborativo, un e-commerce con catálogo, carrito y flujo de compra.",
        "Antes de dedicarme al desarrollo de software, trabajé como preparador físico. Me adapto a los avances en TI aprendiendo a usar nuevas herramientas y evaluando qué aportan a cada proyecto. Fortalezco mis fundamentos de diseño de software, datos y pruebas para entender cómo se comporta un sistema y tomar decisiones cuando cambian las herramientas.",
        "Busco mi primera oportunidad laboral en desarrollo Full Stack para aportar esta experiencia práctica, colaborar con un equipo y seguir creciendo técnicamente.",
      ],
      processLabel: "Cómo trabajo",
      process: [
        {
          title: "Entender el problema",
          text: "Traduzco la necesidad del usuario y del negocio en un alcance concreto.",
        },
        {
          title: "Diseñar la arquitectura",
          text: "Conecto la interfaz, la API y los datos con las reglas de negocio.",
        },
        {
          title: "Probar e iterar",
          text: "Coordino agentes de IA para apoyar la implementación, las pruebas y la revisión de seguridad. Defino el alcance de cada rol, reviso los cambios para comprenderlos y contrasto sus hallazgos. Para facilitar la revisión del código, busco cubrir los flujos críticos con pruebas automatizadas de resultados reproducibles y uso esa evidencia para decidir qué cambios integrar.",
        },
        {
          title: "Publicar y observar",
          text: "Preparo el despliegue, la persistencia y la operación del producto.",
        },
      ],
    },
    footer: {
      eyebrow: "Contacto",
      title: "¿Conversamos?",
      copy: "Busco mi primera oportunidad laboral como desarrollador Full Stack Junior. Si tu equipo necesita a alguien que pueda aportar desde la interfaz hasta las APIs y los datos, me gustaría conocer lo que están construyendo.",
      cta: "Escríbeme",
    },
  },

  en: {
    meta: {
      title: "Jorge Oteiza | Junior Full Stack Developer",
      locale: "en-US",
    },
    cv: {
      url: "/CV_Jorge_Oteiza_Full_Stack_Developer_EN.pdf",
      label: "View résumé",
      fullLabel: "View full résumé",
      ariaFull: "Open Jorge Oteiza's résumé in a new tab",
    },
    nav: {
      logoAlt: "Jorge Oteiza's Full Stack Enduro logo",
      open: "Open navigation",
      close: "Close navigation",
      projects: "Projects",
      technologies: "Tech stack",
      about: "About",
      contact: "Contact",
      languageGroup: "Language",
    },
    home: {
      availability: "Open to new opportunities",
      kicker: "Jorge Oteiza · Junior Full Stack Developer",
      titleStart: "I build web applications ",
      titleEm: "from start to finish.",
      description:
        "I work with React and Python, taking projects from the interface and APIs through deployment. Minimarket Manager, used daily, combines an offline point of sale with web-based store management.",
      viewProjects: "View projects",
      socialLabel: "Professional profiles",
      proof: ["Real-world apps", "REST APIs", "User experience", "Data & automation"],
    },
    projects: {
      eyebrow: "Selected work",
      title: "Featured projects",
      intro:
        "Explore an offline point-of-sale system, a live trip calculator, and projects in authentication and e-commerce.",
      featured: "Featured project",
      case: "Case",
      mainTech: "Main technologies",
      explore: "Explore project",
      exploreAria: (titulo) => `View full case study of ${titulo}`,
      viewApp: "View app",
      viewRepo: "View repository",
      viewApiDocs: "View API docs",
      othersEyebrow: "More explorations",
      othersTitle: "Other projects",
      previousImage: (titulo) => `View previous image of ${titulo}`,
      nextImage: (titulo) => `View next image of ${titulo}`,
      previousImageDetail: (titulo) => `View previous detailed image of ${titulo}`,
      nextImageDetail: (titulo) => `View next detailed image of ${titulo}`,
      imageN: (n, titulo) => `View image ${n} of ${titulo}`,
      playDemo: "Play demo",
      pauseDemo: "Pause demo",
      demoProgress: "Video position",
      projectImages: "Project images",
      closeDetail: "Close project details",
      publicationStatus: "Release status",
      role: "Role",
      stack: "Stack",
      solves: "What it solves",
      workMethod: "How I worked",
      technicalHighlight: "Technical highlight",
      quality: "Quality and testing",
      origin: "Project origin",
      privateRepo: "Private repository",
    },
    tech: {
      title: "Technologies I use in my projects",
      groups: {
        frontend: "Frontend",
        backend: "Backend & APIs",
        data: "Data & infrastructure",
        testing: "Testing & workflow",
        tools: "Supporting tools",
      },
      toolsDescription:
        "Design, packaging and AI assistants used to support development.",
    },
    about: {
      eyebrow: "The person behind the code",
      title: "About me",
      lead: "I like understanding how people work and building tools that make their day-to-day work easier.",
      paragraphs: [
        "I'm a junior full stack developer. My main project, Minimarket Manager, is a point-of-sale and inventory system that a family-run store uses daily, including offline. I also built and maintain Travel Calculator in production, a web app that estimates fuel consumption and cost for a route.",
        "I built AuthFlow as a personal project to implement authentication and account management. During my training at 4Geeks Academy (July to December 2023), I helped build El Rincón del Vino as a collaborative final project, an e-commerce site with a catalog, cart and checkout.",
        "Before moving into software development, I worked as a personal trainer. I adapt to advances in technology by learning new tools and evaluating what they bring to each project. I'm strengthening my foundations in software design, data and testing to understand how systems behave and make sound decisions as tools change.",
        "I'm looking for my first full stack development role, where I can contribute this hands-on experience, collaborate with a team and keep developing my skills.",
      ],
      processLabel: "How I work",
      process: [
        {
          title: "Understand the problem",
          text: "I translate user and business needs into a concrete scope.",
        },
        {
          title: "Design the architecture",
          text: "I connect the interface, API and data with the business rules.",
        },
        {
          title: "Test and iterate",
          text: "I coordinate AI agents to support implementation, testing and security review. I define each role's scope, review the changes to understand them and compare their findings. To make code review easier, I aim to cover critical flows with automated tests that produce reproducible results and use that evidence to decide which changes to merge.",
        },
        {
          title: "Ship and observe",
          text: "I prepare deployment, persistence and day-to-day operation of the product.",
        },
      ],
    },
    footer: {
      eyebrow: "Contact",
      title: "Let's talk",
      copy: "I'm looking for my first role as a junior full stack developer. If your team needs someone who can contribute across the interface, APIs and data, I'd like to hear what you're building.",
      cta: "Get in touch",
    },
  },
};

export default ui;
