// Datos de los proyectos del portafolio.
// Cada texto visible se escribe como t("español", "english"); el componente
// lo resuelve al idioma activo con `localizar` (src/i18n/LanguageContext.jsx).
// El orden del arreglo es el orden en que se muestran las tarjetas.

const t = (es, en) => ({ es, en });

// Nombres que se muestran en las etiquetas de tecnologías de cada proyecto.
export const nombresTecnologias = {
  figma: "Figma",
  javascript: "JavaScript",
  typescript: "TypeScript",
  react: "React",
  vite: "Vite",
  python: "Python",
  flask: "Flask",
  fastapi: "FastAPI",
  postgres: "PostgreSQL",
  sqlite: "SQLite",
  sqlalchemy: "SQLAlchemy",
  jwt: "JWT",
  postman: "Postman",
  pytest: "Pytest",
  redis: "Redis",
  bootstrap: "Bootstrap",
};

const minimarketMedia = [
  {
    src: "/projects/minimarket-pos/actual-01-punto-de-venta.webp",
    device: "desktop",
    alt: t("Punto de venta con productos y total", "Point of sale with products and sale total"),
  },
  {
    src: "/projects/minimarket-pos/actual-13-administracion-movil.webp",
    device: "phone",
    alt: t("Gestión de productos desde iPhone", "Product management on iPhone"),
  },
  {
    src: "/projects/minimarket-pos/actual-08-estadisticas-de-ventas.webp",
    device: "desktop",
    alt: t("Estadísticas de ventas y comparación de períodos", "Sales statistics and period comparison"),
  },
  {
    src: "/projects/minimarket-pos/actual-09-mas-vendidos-y-categorias.webp",
    device: "desktop",
    alt: t("Productos más vendidos y ventas por categoría", "Best-selling products and sales by category"),
  },
  {
    src: "/projects/minimarket-pos/actual-10-horarios-e-inventario.webp",
    device: "desktop",
    alt: t("Horarios de mayor venta y estado del inventario", "Peak sales times and inventory status"),
  },
  {
    src: "/projects/minimarket-pos/actual-03-gestion-de-productos.webp",
    device: "desktop",
    alt: t("Gestión local de productos, precios e inventario", "Local product, price and inventory management"),
  },
  {
    src: "/projects/minimarket-pos/actual-04-ajuste-de-inventario.webp",
    device: "desktop",
    alt: t("Ajuste de stock de un producto", "Product stock adjustment"),
  },
  {
    src: "/projects/minimarket-pos/actual-05-sacos-y-paquetes.webp",
    device: "desktop",
    alt: t("Registro de reposición de sacos y paquetes", "Bulk sack and package restocking"),
  },
  {
    src: "/projects/minimarket-pos/actual-07-reporte-de-ventas.webp",
    device: "desktop",
    alt: t("Reporte de ventas y productos más vendidos", "Sales report and best-selling products"),
  },
  {
    src: "/projects/minimarket-pos/actual-11-administracion-remota.webp",
    device: "desktop",
    alt: t("Administración web remota de productos", "Remote web product management"),
  },
  {
    src: "/projects/minimarket-pos/actual-12-sincronizacion-simulada.webp",
    device: "desktop",
    alt: t("Demostración de sincronización simulada", "Simulated synchronization demonstration"),
  },
  {
    src: "/projects/minimarket-pos/actual-02-venta-registrada.webp",
    device: "desktop",
    alt: t("Confirmación de venta registrada", "Sale recorded confirmation"),
  },
  {
    src: "/projects/minimarket-pos/ipad-02-carrito-y-total.webp",
    device: "tablet",
    alt: t("Carrito con productos y total de la venta en iPad", "Cart with products and sale total on iPad"),
  },
];

const minimarketCardMedia = [
  {
    src: "/projects/minimarket-pos/minimarket-manager-app.mp4",
    type: "video",
    poster: minimarketMedia[0].src,
    alt: t("Video de Minimarket Manager en escritorio", "Minimarket Manager video on desktop"),
  },
  minimarketMedia[2],
  minimarketMedia[3],
];

const ecommerceCover = {
  src: "/projects/ecommerce/escritorio-01-portada.webp",
  device: "desktop",
  alt: t("Página principal de El Rincón del Vino", "El Rincón del Vino home page"),
};

const ecommerceMobileCatalog = {
  src: "/projects/ecommerce/iphone-02-catalogo-montes-alpha.webp",
  device: "phone",
  alt: t("Catálogo de vinos en iPhone", "Wine catalog on iPhone"),
};

const ecommerceMobileOrder = {
  src: "/projects/ecommerce/iphone-04-compra-confirmada.webp",
  device: "phone",
  alt: t("Confirmación de compra en iPhone", "Order confirmation on iPhone"),
};

const ecommerceShipping = {
  src: "/projects/ecommerce/ipad-03-formulario-envio-demo.webp",
  device: "tablet",
  alt: t("Formulario de envío de la compra simulada en iPad", "Demo checkout shipping form on iPad"),
};

const ecommerceHistory = {
  src: "/projects/ecommerce/escritorio-05-historial-de-compra.webp",
  device: "desktop",
  alt: t("Historial de compras en escritorio", "Order history on desktop"),
};

const ecommercePhoneMedia = [
  {
    src: "/projects/ecommerce/el-rincon-del-vino-flujo-iphone.mp4",
    type: "video",
    device: "phone",
    poster: "/projects/ecommerce/iphone-portada-menu.webp",
    alt: t("Video de El Rincón del Vino en iPhone", "El Rincón del Vino video on iPhone"),
  },
  ecommerceMobileCatalog,
  ecommerceMobileOrder,
];

const ecommerceMedia = [
  ecommerceCover,
  {
    src: "/projects/ecommerce/escritorio-02-catalogo-montes-alpha.webp",
    device: "desktop",
    alt: t("Catálogo filtrado de vinos en escritorio", "Filtered wine catalog on desktop"),
  },
  ecommerceMobileCatalog,
  ecommerceShipping,
  ecommerceMobileOrder,
  ecommerceHistory,
];

const travelCalculatorTabletMedia = [
  {
    src: "/projects/travel-calculator/ipad-hero.webp",
    device: "tablet",
    alt: t(
      "Portada responsive de Travel Calculator en iPad",
      "Travel Calculator responsive landing page on iPad",
    ),
  },
  {
    src: "/projects/travel-calculator/ipad-calculator.webp",
    device: "tablet",
    alt: t(
      "Calculadora de ruta con formulario y mapa en iPad",
      "Route calculator with form and map on iPad",
    ),
  },
  {
    src: "/projects/travel-calculator/ipad-result.webp",
    device: "tablet",
    alt: t(
      "Resultado de costo y consumo de Travel Calculator en iPad",
      "Travel Calculator cost and fuel result on iPad",
    ),
  },
];

const travelCalculatorVideo = {
    src: "/projects/travel-calculator/travel-calculator-demo-ipad.mp4",
    type: "video",
    poster: "/projects/travel-calculator/ipad-calculator.webp",
    alt: t("Video de Travel Calculator en iPad", "Travel Calculator video on iPad"),
    caption: t(
      "Demostración de la calculadora en iPad",
      "Calculator walkthrough on iPad",
    ),
  };

const travelCalculatorAnalysis = {
    src: "/projects/travel-calculator/ipad-analysis.webp",
    device: "tablet",
    alt: t("Análisis detallado del viaje en iPad", "Detailed trip analysis on iPad"),
  };

const travelCalculatorMedia = [
  ...travelCalculatorTabletMedia,
  {
    src: "/projects/travel-calculator/desktop-calculator-route.webp",
    alt: t("Mapa y calculadora en escritorio", "Map and calculator on desktop"),
  },
  {
    src: "/projects/travel-calculator/desktop-result.webp",
    alt: t("Resumen del cálculo en escritorio", "Trip estimate on desktop"),
  },
  {
    src: "/projects/travel-calculator/desktop-analysis.webp",
    alt: t("Elevación y consumo por tramo en escritorio", "Elevation and fuel use by segment on desktop"),
  },
  travelCalculatorAnalysis,
  {
    src: "/projects/travel-calculator/iphone-calculator.webp",
    device: "phone",
    alt: t("Mapa de la ruta en iPhone", "Route map on iPhone"),
  },
  {
    src: "/projects/travel-calculator/iphone-trip-data.webp",
    device: "phone",
    alt: t("Formulario con los datos del viaje en iPhone", "Trip details form on iPhone"),
  },
  {
    src: "/projects/travel-calculator/iphone-result.webp",
    device: "phone",
    alt: t("Resultado del cálculo en iPhone", "Trip estimate on iPhone"),
  },
];

const authflowSignup = {
  src: "/projects/authflow/01-registro-escritorio.webp",
  device: "desktop",
  alt: t("Registro de AuthFlow en escritorio", "AuthFlow sign-up on desktop"),
};

const authflowLogin = {
  src: "/projects/authflow/02-inicio-sesion-iphone.webp",
  device: "phone",
  alt: t("Inicio de sesión de AuthFlow en iPhone", "AuthFlow sign-in on iPhone"),
};

const authflowAccount = {
  src: "/projects/authflow/03-cuenta-protegida-ipad.webp",
  device: "tablet",
  alt: t("Cuenta protegida de AuthFlow en iPad", "Protected AuthFlow account on iPad"),
};

const authflowRecovery = {
  src: "/projects/authflow/04-recuperacion-iphone.webp",
  device: "phone",
  alt: t("Recuperación de acceso en iPhone", "Account recovery on iPhone"),
};

const authflowPhoneMedia = [
  {
    src: "/projects/authflow/authflow-flujo-iphone.mp4",
    poster: "/projects/authflow/authflow-portada-iphone.webp",
    type: "video",
    device: "phone",
    alt: t("Video de AuthFlow en iPhone", "AuthFlow video on iPhone"),
  },
  authflowRecovery,
  {
    src: "/projects/authflow/iphone-profile.webp",
    device: "phone",
    alt: t("Perfil de AuthFlow en iPhone", "AuthFlow profile on iPhone"),
  },
];

const authflowMedia = [
  authflowSignup,
  authflowLogin,
  authflowAccount,
  authflowRecovery,
  {
    src: "/projects/authflow/iphone-email-verified.webp",
    device: "phone",
    alt: t("Correo verificado en AuthFlow", "Verified email in AuthFlow"),
  },
  {
    src: "/projects/authflow/iphone-delete-confirmation.webp",
    device: "phone",
    alt: t("Confirmación de eliminación de cuenta en AuthFlow", "AuthFlow account deletion confirmation"),
  },
];

const starWarsMedia = [
  {
    src: "/projects/star-wars-blog/desktop-home.webp",
    alt: t(
      "Portada del archivo galáctico de Star Wars en escritorio",
      "Star Wars Galactic Archive landing page on desktop",
    ),
  },
  {
    src: "/projects/star-wars-blog/desktop-collections.webp",
    alt: t(
      "Colecciones de personajes, vehículos y planetas en escritorio",
      "Character, vehicle and planet collections on desktop",
    ),
  },
  {
    src: "/projects/star-wars-blog/desktop-characters.webp",
    alt: t(
      "Catálogo de personajes de Star Wars en escritorio",
      "Star Wars character catalog on desktop",
    ),
  },
  {
    src: "/projects/star-wars-blog/desktop-character-detail.webp",
    alt: t(
      "Ficha detallada de Yoda en el archivo galáctico",
      "Yoda's detail page in the Galactic Archive",
    ),
  },
  {
    src: "/projects/star-wars-blog/desktop-favorites.webp",
    alt: t(
      "Colección de favoritos abierta sobre el catálogo de planetas",
      "Favorites collection open over the planet catalog",
    ),
  },
  {
    src: "/projects/star-wars-blog/tablet-collections.webp",
    device: "tablet",
    alt: t(
      "Colecciones del archivo galáctico en vista tablet",
      "Galactic Archive collections on tablet",
    ),
  },
  {
    src: "/projects/star-wars-blog/iphone-home.webp",
    device: "phone",
    alt: t(
      "Portada responsive del blog de Star Wars en iPhone 12 Pro",
      "Star Wars blog responsive landing page on iPhone 12 Pro",
    ),
  },
  {
    src: "/projects/star-wars-blog/iphone-menu.webp",
    device: "phone",
    alt: t(
      "Menú móvil y colecciones del blog de Star Wars en iPhone 12 Pro",
      "Star Wars blog mobile menu and collections on iPhone 12 Pro",
    ),
  },
];

const shortUrlMedia = [
  {
    src: "/projects/short-url/desktop-home.webp",
    alt: t(
      "Portada de Short URL con el formulario para acortar enlaces",
      "Short URL landing page with the link shortening form",
    ),
  },
  {
    src: "/projects/short-url/desktop-shortened-link.webp",
    alt: t(
      "Enlace acortado con contador de visitas en Short URL",
      "Shortened link with visit counter in Short URL",
    ),
  },
  {
    src: "/projects/short-url/desktop-qr.webp",
    alt: t(
      "Generador de códigos QR de Short URL en escritorio",
      "Short URL QR code generator on desktop",
    ),
  },
  {
    src: "/projects/short-url/ipad-qr-form.webp",
    device: "tablet",
    alt: t(
      "Generador de códigos QR de Short URL en iPad Air",
      "Short URL QR code generator on iPad Air",
    ),
  },
  {
    src: "/projects/short-url/ipad-qr-result.webp",
    device: "tablet",
    alt: t(
      "Código QR generado y enlaces recientes en iPad Air",
      "Generated QR code and recent links on iPad Air",
    ),
  },
  {
    src: "/projects/short-url/iphone-home.webp",
    device: "phone",
    alt: t(
      "Vista inicial responsive de Short URL en iPhone 12 Pro",
      "Short URL responsive home view on iPhone 12 Pro",
    ),
  },
  {
    src: "/projects/short-url/iphone-qr-result.webp",
    device: "phone",
    alt: t(
      "Código QR generado por Short URL en iPhone 12 Pro",
      "QR code generated by Short URL on iPhone 12 Pro",
    ),
  },
];

const proyectos = [
  {
    id: "minimarket",
    titulo: "Minimarket Manager",
    categoria: t("Comercio · Full stack", "Retail · Full stack"),
    imagen: minimarketMedia[0].src,
    alt: minimarketMedia[0].alt,
    resumen: t(
      "Punto de venta en uso en un minimarket familiar. Permite seguir vendiendo sin internet y administrar el negocio a distancia.",
      "Point-of-sale system used in a family-run minimarket. It keeps sales running offline and lets staff manage the business remotely.",
    ),
    fraseImpacto: t(
      "Las ventas se registran en el local físico del minimarket y la administración también puede hacerse a distancia.",
      "Sales are recorded at the physical store, and the business can also be managed remotely.",
    ),
    rol: t(
      "Desarrollo full stack independiente para un minimarket familiar. Retomé el proyecto cuando todavía había funciones pendientes. Completé el diseño de la base de datos, implementé la persistencia de datos, mejoré la interfaz y el backend, y puse en marcha la sincronización. También preparé los respaldos y el instalador para Windows.",
      "Independent full stack development for a family-run minimarket. I took over the project while several features were still unfinished. I completed the database design, implemented data persistence, improved the interface and backend, and got synchronization running. I also set up backups and prepared the Windows installer.",
    ),
    enfoque: t(
      "Minimarket Manager está en producción en un minimarket familiar. El PC del local registra ventas, actualiza el stock y mantiene el catálogo disponible sin internet con Flask y SQLite. Cuando hay conexión, el sistema sincroniza los datos con Supabase, que también autentica las cuentas autorizadas. Desde la administración web en Render, esas cuentas pueden consultar y realizar cambios a distancia.",
      "Minimarket Manager is in production at a family-run minimarket. The store PC records sales, updates stock and keeps the catalog available offline with Flask and SQLite. When connected, the system syncs data with Supabase, which also authenticates authorized accounts. Those accounts can view and make changes remotely through the admin site hosted on Render.",
    ),
    phoneMedia: minimarketCardMedia,
    media: [minimarketMedia[0], minimarketMedia[1], minimarketMedia[12], ...minimarketMedia.slice(2, 12)],
    detalles: [
      t(
        "Registra ventas y descuenta stock en el PC principal, incluso sin conexión a internet.",
        "Records sales and updates stock on the main PC, even without an internet connection.",
      ),
      t(
        "Administra productos, precios, stock base, inventario, sacos, paquetes y ajustes del negocio.",
        "Manages products, prices, base stock, inventory, bulk sacks, packages and store settings.",
      ),
      t(
        "Reúne reportes, estadísticas e historial de movimientos para revisar la operación.",
        "Brings together reports, statistics and movement history to review operations.",
      ),
      t(
        "Mantiene respaldos locales y agrega almacenamiento y sincronización remotos cuando hay conexión.",
        "Keeps local backups and adds remote storage and sync when a connection is available.",
      ),
      t(
        "Permite a administradoras con cuentas autorizadas acceder a una vista web solo de administración.",
        "Lets administrators with authorized accounts access an admin-only web view.",
      ),
      t(
        "Ofrece administración desde celulares y tablets, con mensajes de carga y sincronización y continuidad de la información visible ante recargas.",
        "Supports administration on phones and tablets, with loading and sync messages and on-screen data preserved across reloads.",
      ),
    ],
    stack: [
      {
        area: t("Backend y datos", "Backend & data"),
        items: [
          "Python 3.12",
          "Flask",
          "SQLAlchemy",
          "Flask-Migrate / Alembic",
          t("SQLite local", "Local SQLite"),
          "Marshmallow",
          "pytest",
        ],
      },
      {
        area: "Frontend",
        items: ["React", "TypeScript", "Vite", "React Router", "Recharts"],
      },
      {
        area: t("Aplicación de escritorio", "Desktop application"),
        items: ["pywebview", "PyInstaller", "Inno Setup"],
      },
      {
        area: t("Servicios remotos", "Remote services"),
        items: [
          t("Supabase · base de datos y autenticación", "Supabase · database and authentication"),
          t("Render · administración web", "Render · web admin"),
        ],
      },
    ],
    aporteTecnico: t(
      "Preparé la instalación en Windows 10 con un catálogo recuperado de más de 1.000 productos y dejé fuera las ventas de prueba. Al recorrer la tabla de Productos en el computador de la caja, noté que se desplazaba con lentitud. Usé Codex y ChatGPT para explorar qué podía estar causando la lentitud. Evalué sus sugerencias y probé cambios que reducían el trabajo de la interfaz durante el desplazamiento. Después volví a recorrer el catálogo en el mismo computador y observé que la tabla se desplazaba con mayor fluidez.",
      "I prepared the Windows 10 installation with a recovered catalog of more than 1,000 products and left out the test sales. While browsing the Products table on the checkout computer, I noticed that it scrolled slowly. I used Codex and ChatGPT to explore what might be slowing it down. I evaluated their suggestions and tried changes that reduced the work the interface did during scrolling. Then I browsed the catalog again on the same computer and found that the table scrolled more smoothly.",
    ),
    metodoTrabajo: t(
      "Usé Codex y ChatGPT durante el desarrollo para investigar problemas, preparar cambios y revisar pruebas. Contrasté los hallazgos de arquitectura, QA y seguridad antes de decidir qué incorporar.",
      "I used Codex and ChatGPT during development to investigate issues, prepare changes and review tests. I compared findings from architecture, QA and security reviews before deciding which changes to adopt.",
    ),
    origenProyecto: t(
      "Nació para cubrir la operación diaria de un minimarket real desde un PC. La necesidad de administrar el negocio a distancia impulsó su evolución hacia una solución local con servicios remotos, cuidando que la interfaz siguiera siendo clara para personas no técnicas.",
      "It was born to support the daily operation of a real minimarket from a single PC. The need to manage the business remotely drove its evolution into a local-first solution with remote services, while keeping the interface clear for non-technical people.",
    ),
    tecnologias: ["typescript", "react", "vite", "python", "flask", "sqlite", "sqlalchemy", "pytest"],
    tecnologiasTarjeta: ["react", "flask", "sqlite"],
    cardDevice: "desktop",
    destacado: true,
  },
  {
    id: "travel-calculator",
    titulo: "Travel Calculator",
    categoria: t("Datos y rutas · Full stack", "Data & routing · Full stack"),
    imagen: travelCalculatorTabletMedia[0].src,
    alt: travelCalculatorTabletMedia[0].alt,
    resumen: t(
      "Traza una ruta, estima el gasto en combustible sin registrarte y revisa el consumo por tramo.",
      "Plot a route, estimate fuel costs without signing up, and see fuel use by segment.",
    ),
    fraseImpacto: t(
      "Planifica el gasto en combustible antes de salir.",
      "Plan your fuel budget before setting out.",
    ),
    demo: "https://travelcalculator.jacou.cl/",
    estadoPublicacion: t(
      "Travel Calculator está en producción. Puedes probarlo desde «Ver aplicación». El video muestra un recorrido en iPad. Algunas funciones pueden variar entre versiones.",
      "Travel Calculator is live. Select “Open app” to try it. The video shows an iPad walkthrough. Some features may vary by release.",
    ),
    rol: t(
      "Desarrollo personal full stack: diseño de interfaz responsive, arquitectura frontend, API REST, modelo de cálculo, integración de servicios externos, persistencia, gestión de sesión y pruebas automatizadas.",
      "Personal full stack project: responsive interface design, frontend architecture, REST API, estimation model, external service integration, persistence, session management and automated testing.",
    ),
    enfoque: t(
      "Una cifra promedio de consumo sirve como punto de partida. Para estimar un viaje, Travel Calculator combina el rendimiento del vehículo con las condiciones de cada tramo y muestra cómo esos factores influyen en el resultado.",
      "Average fuel economy is a starting point. Travel Calculator combines the vehicle’s fuel economy with conditions along each segment and shows how those factors affect the estimate.",
    ),
    phoneMedia: [travelCalculatorVideo, travelCalculatorTabletMedia[2], travelCalculatorAnalysis],
    media: [travelCalculatorMedia[3], travelCalculatorMedia[8], travelCalculatorTabletMedia[2], travelCalculatorAnalysis, travelCalculatorMedia[7], travelCalculatorMedia[9]],
    detalles: [
      t(
        "Considera pendientes, elevación, clima, tipo de vía, congestión estimada según el horario, pasajeros, carga y estilo de conducción. No utiliza datos de tráfico en tiempo real.",
        "Considers slopes, elevation, weather, road type, estimated congestion by time of day, passengers, load and driving style. It does not use real-time traffic data.",
      ),
      t(
        "Permite declarar un vehículo personalizado con marca, modelo, año, combustible y rendimiento cuando no aparece en el catálogo.",
        "Lets users enter a custom vehicle (make, model, year, fuel and efficiency) when it isn't in the catalog.",
      ),
      t(
        "Permite buscar rutas y utilizar la ubicación actual.",
        "Lets users search routes and use their current location.",
      ),
    ],
    aporteTecnico: t(
      "Diseñé un motor que estima el consumo por tramos a partir del rendimiento del catálogo o del dato ingresado por la persona. La interfaz muestra el costo estimado, el perfil de elevación y el consumo por segmento. Reutilicé el mismo cálculo para visitantes y usuarios con cuenta: con sesión iniciada, el viaje se guarda en el historial. Si la sesión vence durante el cálculo, la aplicación vuelve a intentarlo como invitado.",
      "I designed a model that estimates fuel use segment by segment using catalog or user-entered fuel economy. The interface shows the estimated cost, elevation profile, and fuel use by segment. Guests and signed-in users share the same calculation, and signed-in users have their trips saved to their history. If the session expires mid-calculation, the app retries as a guest.",
    ),
    calidadValidacion: t(
      "Las pruebas de backend cubren el cálculo, los vehículos personalizados y la autenticación. En el navegador, los escenarios automatizados se ejecutan bajo demanda y comprueban el cálculo como invitado y la recuperación ante una sesión vencida. Algunos escenarios simulan la API y los servicios externos para comprobar el comportamiento de la interfaz.",
      "Backend tests cover calculations, custom vehicles, and authentication. On-demand automated browser scenarios check guest calculations and recovery after a session expires. Some scenarios mock the API and external services to verify how the interface responds.",
    ),
    metodoTrabajo: t(
      "Definí instrucciones compartidas en AGENTS.md y coordiné agentes en conversaciones separadas para diseño e implementación, validación de entregas y revisión de seguridad. Pedí evidencia reproducible y conservé la aprobación de los despliegues. En la demo, verifiqué la carga del mapa real de LocationIQ y usé clima y elevación simulados para el cálculo local.",
      "I defined shared instructions in AGENTS.md and coordinated agents in separate conversations for design and implementation, release validation and security review. I asked for reproducible evidence and retained deployment approval. In the demo, I verified that the live LocationIQ map loaded and used simulated weather and elevation data for local calculations.",
    ),
    origenProyecto: t(
      "La idea nació al planificar mis propios viajes. Quería estimar cuánto gastaría en combustible, pero las calculadoras que encontré se quedaban en la distancia y un consumo promedio. Por eso construí una herramienta que incorpora el rendimiento del vehículo, los pasajeros, el peso adicional y las condiciones de la ruta, y que muestra cómo esos factores influyen en la estimación.",
      "The idea came from planning my own trips. I wanted to estimate fuel costs, but the calculators I found relied on distance and average fuel consumption. So I built a tool that accounts for the vehicle’s fuel economy, passengers, extra weight, and route conditions, and shows how those factors affect the estimate.",
    ),
    ocultarTecnologias: true,
    cardDevice: "tablet",
  },
  {
    id: "rincon-del-vino",
    titulo: "El Rincón del Vino",
    categoria: t("E-commerce · Full stack", "E-commerce · Full stack"),
    imagen: ecommerceMedia[0].src,
    alt: ecommerceMedia[0].alt,
    resumen: t(
      "Tienda de vinos chilenos con catálogo filtrable, favoritos y un flujo de compra adaptado a distintos dispositivos.",
      "Chilean wine shop with a filterable catalog, favorites and a responsive checkout.",
    ),
    repo: "https://github.com/JorgeOteiza/Sitio.Web_E-Comerce-wine",
    rol: t(
      "Participé en el desarrollo original como parte de un equipo de cuatro personas. Después del bootcamp, lideré la estabilización, el rediseño para distintos tamaños de pantalla y las mejoras en autenticación, flujo de compra y pruebas.",
      "I helped build the original project in a team of four. After the bootcamp, I led stabilization, the responsive redesign and improvements to authentication, checkout and testing.",
    ),
    enfoque: t(
      "El Rincón del Vino nació como proyecto final colaborativo del bootcamp de 4Geeks Academy. La tienda permite explorar vinos chilenos, comparar precios y disponibilidad, guardar favoritos y completar una compra de demostración desde distintos dispositivos.",
      "El Rincón del Vino began as the collaborative final project of the 4Geeks Academy bootcamp. The shop lets visitors explore Chilean wines, compare prices and availability, save favorites and complete a demo purchase across devices.",
    ),
    stack: [
      { area: "Frontend", items: ["React", "JavaScript", "Bootstrap 5"] },
      {
        area: t("Backend y datos", "Backend & data"),
        items: ["Python", "Flask", "SQLAlchemy", "PostgreSQL", "JWT"],
      },
      { area: t("Diseño y colaboración", "Design & collaboration"), items: ["Figma", "Kanban"] },
    ],
    phoneMedia: ecommercePhoneMedia,
    media: ecommerceMedia,
    detalles: [
      t("Busca y filtra vinos por tipo, cepa, categoría y precio.", "Search and filter wines by type, grape variety, category and price."),
      t("Consulta disponibilidad y precios promocionales, y gestiona favoritos y carrito.", "Check availability and promotional prices, and manage favorites and the cart."),
      t("Completa una compra de demostración, revisa la confirmación y consulta el historial.", "Complete a demo purchase, review the confirmation and check order history."),
      t("Accede a los datos de la cuenta mediante una API REST con autenticación JWT.", "Access account data through a REST API with JWT authentication."),
    ],
    aporteTecnico: t(
      "Implementé un flujo de compra transaccional en Flask. El servidor recalcula el total con los precios vigentes, comprueba la disponibilidad y registra el pedido y el descuento de stock en una sola transacción. El pago es simulado. La demo confirma el pedido y lo muestra en el historial.",
      "I implemented a transactional checkout in Flask. The server recalculates the total from current prices, checks availability, and records the order and stock reduction in one transaction. Payment is simulated. The demo confirms the order and shows it in the purchase history.",
    ),
    tecnologias: ["figma", "javascript", "react", "python", "flask", "postgres", "sqlalchemy", "jwt"],
    tecnologiasTarjeta: ["react", "flask", "postgres"],
  },
  {
    id: "authflow",
    titulo: "AuthFlow",
    categoria: t(
      "Proyecto personal · Autenticación · Full stack",
      "Personal project · Authentication · Full stack",
    ),
    imagen: authflowSignup.src,
    alt: authflowSignup.alt,
    resumen: t(
      "Proyecto personal full stack de autenticación con sesiones JWT en cookies HttpOnly, verificación de correo y gestión de cuentas.",
      "A personal full stack authentication project with JWT sessions in HttpOnly cookies, email verification and account management.",
    ),
    fraseImpacto: t(
      "Gestión de cuentas y sesiones, desde el registro hasta la recuperación de acceso.",
      "Account and session management, from sign-up to access recovery.",
    ),
    repo: "https://github.com/JorgeOteiza/authflow-react-flask",
    rol: t(
      "Diseño y desarrollo full stack. Implementé la interfaz responsive, la API REST, el modelo de datos, la gestión de sesiones, los controles de seguridad, las migraciones y la estrategia de pruebas automatizadas.",
      "Full stack design and development. I built the responsive interface, the REST API, the data model, session management, security controls, migrations and the automated testing strategy.",
    ),
    enfoque: t(
      "Sistema full stack de autenticación diseñado para gestionar el ciclo completo de una cuenta: registro, verificación de correo, inicio y renovación de sesión, recuperación de contraseña, edición del perfil y eliminación segura.",
      "A full stack authentication system designed to handle the full account lifecycle: sign-up, email verification, sign-in and session renewal, password recovery, profile editing and secure deletion.",
    ),
    phoneMedia: authflowPhoneMedia,
    media: authflowMedia,
    detalles: [
      t(
        "Registro con normalización de correo y política de contraseñas.",
        "Sign-up with email normalization and a password policy.",
      ),
      t(
        "Verificación de correo mediante tokens de un solo uso y duración limitada.",
        "Email verification with single-use, time-limited tokens.",
      ),
      t(
        "Inicio de sesión con protección frente a intentos de fuerza bruta.",
        "Sign-in protected against brute-force attempts.",
      ),
      t(
        "Sesiones mediante access tokens de 15 minutos y refresh tokens de 7 días.",
        "Sessions using 15-minute access tokens and 7-day refresh tokens.",
      ),
      t(
        "Rotación del refresh token e invalidación del token anterior.",
        "Refresh token rotation that invalidates the previous token.",
      ),
      t(
        "Revocación efectiva de sesiones al cerrar sesión o eliminar la cuenta.",
        "Effective session revocation on sign-out or account deletion.",
      ),
      t(
        "Recuperación segura de contraseña mediante enlaces temporales.",
        "Secure password recovery through temporary links.",
      ),
      t(
        "Perfil privado que obtiene la identidad directamente desde el JWT.",
        "Private profile that reads the user's identity directly from the JWT.",
      ),
      t(
        "Actualización y eliminación de la propia cuenta verificando la contraseña actual.",
        "Updating and deleting your own account after confirming the current password.",
      ),
      t(
        "Límites de solicitudes compartidos mediante Redis.",
        "Shared rate limits backed by Redis.",
      ),
      t(
        "Persistencia en PostgreSQL y migraciones administradas con Alembic.",
        "PostgreSQL persistence with migrations managed by Alembic.",
      ),
      t(
        "Interfaz responsive validada en escritorio, iPad, iPhone 12 Pro y Galaxy.",
        "Responsive interface tested on desktop, iPad, iPhone 12 Pro and Galaxy.",
      ),
    ],
    stack: [
      {
        area: "Frontend",
        items: ["React 19", "JavaScript", "React Router", "Context API", "Webpack"],
      },
      {
        area: t("Backend y datos", "Backend & data"),
        items: ["Python", "Flask", "SQLAlchemy", "Alembic", "PostgreSQL", "Redis"],
      },
      {
        area: t("Seguridad", "Security"),
        items: [
          t("JWT en cookies HttpOnly", "JWT in HttpOnly cookies"),
          t("Protección CSRF", "CSRF protection"),
          t("Access y refresh tokens", "Access and refresh tokens"),
          t("Rotación y revocación de tokens", "Token rotation and revocation"),
          t("Verificación de correo", "Email verification"),
          t("Recuperación de contraseña", "Password recovery"),
          t("Hash seguro de contraseñas", "Secure password hashing"),
          "Rate limiting",
          t("Registro de eventos de seguridad", "Security event logging"),
        ],
      },
      {
        area: t("Pruebas e infraestructura", "Testing & infrastructure"),
        items: ["Pytest", "Vitest", "Playwright", "Docker Compose", "GitHub Actions", "Render"],
      },
    ],
    aporteTecnico: t(
      "Diseñé un flujo de autenticación de extremo a extremo donde los JWT no se almacenan en localStorage ni sessionStorage, sino en cookies HttpOnly. La aplicación combina protección CSRF, access tokens breves, rotación de refresh tokens, revocación persistente y control de versión de sesión para invalidar credenciales comprometidas. También implementé verificación de correo, recuperación de contraseña con tokens de un solo uso, comprobación opcional de contraseñas comprometidas mediante k-anonymity y auditoría interna de eventos de seguridad.",
      "I designed an end-to-end authentication flow where JWTs are stored in HttpOnly cookies rather than localStorage or sessionStorage. The app combines CSRF protection, short-lived access tokens, refresh token rotation, persistent revocation and session versioning to invalidate compromised credentials. I also implemented email verification, password recovery with single-use tokens, an optional breached-password check using k-anonymity and internal auditing of security events.",
    ),
    calidadValidacion: t(
      "La API cuenta con pruebas de autenticación, permisos, CSRF, revocación, rotación, rate limiting y preflights CORS. El frontend utiliza pruebas con Vitest y el recorrido completo se verifica con Playwright en escritorio y dispositivos móviles, utilizando un entorno E2E aislado con SQLite en memoria.",
      "The API has tests for authentication, permissions, CSRF, revocation, rotation, rate limiting and CORS preflights. The frontend is tested with Vitest, and the full journey is verified with Playwright on desktop and mobile devices, using an isolated E2E environment with in-memory SQLite.",
    ),
    origenProyecto: t(
      "AuthFlow comenzó como un ejercicio de autenticación durante un bootcamp full stack. Posteriormente fue reconstruido, ampliado y mantenido de forma independiente, incorporando una arquitectura propia, controles de seguridad modernos, PostgreSQL, Redis, pruebas automatizadas y una nueva interfaz responsive.",
      "AuthFlow started as an authentication exercise during a full stack bootcamp. I later rebuilt, extended and maintained it on my own, adding my own architecture, modern security controls, PostgreSQL, Redis, automated testing and a new responsive interface.",
    ),
    tecnologias: ["javascript", "react", "python", "flask", "postgres", "sqlalchemy", "jwt", "pytest", "redis"],
    tecnologiasTarjeta: ["react", "flask", "postgres", "redis"],
  },
  {
    id: "star-wars",
    titulo: t("Archivo Galáctico de Star Wars", "Star Wars Galactic Archive"),
    categoria: t("Exploración · Frontend", "Exploration · Frontend"),
    imagen: starWarsMedia[0].src,
    alt: starWarsMedia[0].alt,
    resumen: t(
      "Aplicación React para explorar personajes, vehículos y planetas mediante SWAPI, con catálogos paginados, fichas detalladas y favoritos persistentes.",
      "A React app to explore characters, vehicles and planets through SWAPI, with paginated catalogs, detail pages and persistent favorites.",
    ),
    fraseImpacto: t(
      "Una experiencia de exploración galáctica construida a partir de datos públicos.",
      "A galactic exploration experience built on public data.",
    ),
    repo: "https://github.com/JorgeOteiza/project_Blog_de_StarWars",
    rol: t(
      "Desarrollo frontend integral: arquitectura de componentes en React, integración y normalización de SWAPI.tech, estado global, persistencia local, interfaz responsive y gestión de estados de carga, errores e imágenes alternativas.",
      "End-to-end frontend development: React component architecture, SWAPI.tech integration and normalization, global state, local persistence, responsive interface and handling of loading, error and fallback image states.",
    ),
    enfoque: t(
      "Aplicación web interactiva que transforma los datos de SWAPI.tech en un archivo galáctico visual y responsive, con navegación por categorías, catálogos paginados, fichas detalladas y una colección de favoritos persistente.",
      "An interactive web app that turns SWAPI.tech data into a visual, responsive galactic archive, with category navigation, paginated catalogs, detail pages and a persistent favorites collection.",
    ),
    media: [
      starWarsMedia[0],
      starWarsMedia[2],
      starWarsMedia[3],
      {
        src: "/projects/star-wars-blog/desktop-yoda-favorites.webp",
        alt: t("Yoda guardado en la colección de favoritos", "Yoda saved to the favorites collection"),
      },
      {
        src: "/projects/star-wars-blog/tablet-planets.webp",
        device: "tablet",
        alt: t("Catálogo de planetas en iPad", "Planet catalog on iPad"),
      },
      starWarsMedia[7],
      {
        src: "/projects/star-wars-blog/star-wars-blog-flujo-escritorio.mp4",
        poster: "/projects/star-wars-blog/desktop-video-poster.webp",
        type: "video",
        device: "desktop",
        alt: t("Video del Archivo Galáctico en escritorio", "Galactic Archive video on desktop"),
        caption: t("Del catálogo de personajes a la ficha de Yoda y su colección de favoritos", "From the character catalog to Yoda’s profile and the favorites collection"),
      },
    ],
    detalles: [
      t(
        "Explora personajes, vehículos y planetas de Star Wars.",
        "Explore Star Wars characters, vehicles and planets.",
      ),
      t(
        "Presenta catálogos paginados y fichas individuales con información detallada.",
        "Shows paginated catalogs and individual pages with detailed information.",
      ),
      t(
        "Carga progresivamente nuevos registros desde SWAPI.tech.",
        "Progressively loads new records from SWAPI.tech.",
      ),
      t(
        "Permite añadir y eliminar elementos de una colección de favoritos.",
        "Lets users add and remove items from a favorites collection.",
      ),
      t(
        "Conserva los favoritos entre sesiones mediante localStorage.",
        "Keeps favorites across sessions with localStorage.",
      ),
      t(
        "Gestiona estados de carga, errores e imágenes alternativas.",
        "Handles loading states, errors and fallback images.",
      ),
      t(
        "Adapta la navegación a teléfonos, tablets, notebooks y monitores.",
        "Adapts navigation to phones, tablets, laptops and monitors.",
      ),
    ],
    stack: [
      {
        area: "Frontend",
        items: ["React", "JavaScript", "React Router", "Context API", "HTML5", "CSS3"],
      },
      { area: t("Herramientas", "Tooling"), items: ["Webpack", "Babel", "ESLint", "npm"] },
      { area: t("Servicio externo", "External service"), items: ["SWAPI.tech"] },
      { area: t("Persistencia", "Persistence"), items: ["localStorage"] },
    ],
    aporteTecnico: t(
      "Implementé una capa centralizada para consultar y transformar los datos de SWAPI.tech, acompañada de componentes reutilizables para representar diferentes tipos de recursos sin duplicar lógica entre categorías. La aplicación gestiona paginación, estados de carga, errores, rutas dinámicas y favoritos persistentes. También incorpora un sistema de respaldo de imágenes que recurre a fuentes alternativas o placeholders locales cuando el recurso principal no está disponible.",
      "I built a centralized layer to fetch and transform SWAPI.tech data, along with reusable components that render different resource types without duplicating logic across categories. The app handles pagination, loading states, errors, dynamic routes and persistent favorites. It also includes an image fallback system that switches to alternative sources or local placeholders when the main resource is unavailable.",
    ),
    tecnologias: ["javascript", "react"],
    secundario: true,
  },
  {
    id: "short-url",
    titulo: "Short URL",
    categoria: t("Productividad · Full stack", "Productivity · Full stack"),
    imagen: shortUrlMedia[0].src,
    alt: shortUrlMedia[0].alt,
    resumen: t(
      "Aplicación web para acortar enlaces, generar códigos QR y consultar estadísticas de uso.",
      "A web app to shorten links, generate QR codes and check usage statistics.",
    ),
    repo: "https://github.com/JorgeOteiza/Short-url",
    demo: "https://short.jacou.cl/",
    apiDocs: "https://short.jacou.cl/docs",
    rol: t(
      "Desarrollo full stack: diseño responsive, construcción de la API, persistencia de datos y despliegue en producción.",
      "Full stack development: responsive design, API development, data persistence and production deployment.",
    ),
    enfoque: t(
      "Aplicación full stack con FastAPI y React que permite crear enlaces cortos, compartirlos mediante códigos QR y registrar sus visitas.",
      "A full stack app built with FastAPI and React to create short links, share them as QR codes and track their visits.",
    ),
    media: [shortUrlMedia[0], shortUrlMedia[1], shortUrlMedia[2], shortUrlMedia[3], shortUrlMedia[4], shortUrlMedia[6]],
    detalles: [
      t("Creación y redirección de enlaces cortos.", "Short link creation and redirection."),
      t("Generación y descarga de códigos QR.", "QR code generation and download."),
      t("Consulta de visitas por enlace.", "Visit counts per link."),
      t(
        "Validación de URLs y protección ante solicitudes abusivas.",
        "URL validation and protection against abusive requests.",
      ),
      t("Persistencia de datos en PostgreSQL.", "Data persistence in PostgreSQL."),
    ],
    stack: [
      { area: "Frontend", items: ["React", "JavaScript", "Vite", "qrcode"] },
      { area: "Backend", items: ["Python", "FastAPI"] },
      { area: t("Datos", "Data"), items: ["SQLAlchemy", "PostgreSQL"] },
      { area: t("Infraestructura", "Infrastructure"), items: ["Neon", "Render", "Docker", "GitHub Actions"] },
    ],
    aporteTecnico: t(
      "Arquitectura full stack desplegada en producción, con frontend responsive, API documentada, almacenamiento persistente y un flujo automatizado de pruebas y despliegue.",
      "A full stack architecture deployed to production, with a responsive frontend, documented API, persistent storage and an automated test and deploy pipeline.",
    ),
    tecnologias: ["javascript", "react", "vite", "python", "fastapi", "postgres"],
    secundario: true,
  },
];

export default proyectos;
