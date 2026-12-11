/**
 * Every string on the page, in both languages. Spanish is the main language
 * (it lives at /), English lives at /en/. Components read from here through
 * `useCopy()`.
 *
 * Only facts Zima has confirmed go here: the services it sells, the kinds of
 * business it builds for, the 65+ projects across Ecuador and Asia, and live
 * projects that carry Zima's credit in their footer. No invented clients,
 * prices or testimonials.
 */

export type Lang = 'es' | 'en'

export type MockKind = 'restaurant' | 'business' | 'clinic' | 'store'

export interface Industry {
  id: string
  title: string
  body: string
  points: string[]
  mock: MockKind
}

export interface Service {
  title: string
  body: string
}

export interface Project {
  name: string
  host: string
  url: string
  image: string
  kind: string
  body: string
  features: string[]
}

export interface Step {
  number: string
  title: string
  body: string
}

const es = {
  htmlLang: 'es',
  ogLocale: 'es_EC',
  langLabel: 'Read in English',
  langShort: 'EN',
  skip: 'Saltar al contenido',
  meta: {
    title: 'Zima* | Desarrollo web, apps y herramientas con IA',
    description:
      'Desarrollamos páginas web, aplicaciones web, herramientas con IA y tiendas online para restaurantes, pymes, consultorios y comercios. Más de 65 proyectos entre Ecuador y Asia.',
  },
  nav: [
    { label: 'Para quién', href: '#para-quien' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Proceso', href: '#proceso' },
  ],
  navCta: 'Cotizar proyecto',
  hero: {
    titleLines: ['Webs, apps', 'y herramientas', 'que consiguen', 'clientes.'],
    body: 'Desarrollamos con IA páginas web, aplicaciones y sistemas a la medida para restaurantes, pymes, consultorios y tiendas online. Más de 65 proyectos entregados entre Ecuador y Asia.',
    cta: 'Cuéntanos tu proyecto',
    ctaWhatsapp: 'Escríbenos por WhatsApp',
    secondary: 'Ver proyectos',
    sceneDay: 'Día',
    sceneNight: 'Noche',
    sceneLabel: 'Cambiar la escena entre día y noche',
  },
  industries: {
    heading: 'Lo que construimos depende de tu negocio.',
    body: 'Cada rubro necesita otra cosa de su web. Esto es lo que hacemos para cada uno.',
    items: [
      {
        id: 'restaurantes',
        title: 'Restaurantes',
        body: 'Tu carta, tus reservas y tus pedidos en una web que se ve bien en el celular de quien ya tiene hambre.',
        points: [
          'Carta digital que actualizas tú mismo',
          'Reservas y pedidos directo a tu WhatsApp',
          'Fotos, horarios y ubicación que convencen',
        ],
        mock: 'restaurant',
      },
      {
        id: 'pymes',
        title: 'Pymes y empresas de servicios',
        body: 'Una web que explica lo que haces en segundos y convierte visitas en mensajes y cotizaciones.',
        points: [
          'Páginas de servicios claras y rápidas',
          'Formularios que llegan a tu WhatsApp o correo',
          'Lista para aparecer en Google',
        ],
        mock: 'business',
      },
      {
        id: 'salud',
        title: 'Clínicas y médicos',
        body: 'Herramientas y aplicaciones para tu consulta, pensadas para tu equipo y para tus pacientes.',
        points: ['Agenda de citas en línea', 'Gestión de pacientes y turnos', 'Recordatorios automáticos'],
        mock: 'clinic',
      },
      {
        id: 'tiendas',
        title: 'Tiendas online, dropshipping y retail',
        body: 'Tiendas hechas para vender: catálogo, carrito, pagos y envíos, con la base lista para crecer.',
        points: [
          'Catálogo con búsqueda y filtros',
          'Pagos en línea y cuenta de cliente',
          'Panel para tus pedidos e inventario',
        ],
        mock: 'store',
      },
    ] as Industry[],
  },
  mocks: {
    restaurant: { tabs: ['Entradas', 'Fuertes', 'Bebidas'], reserve: 'Reservar mesa', order: 'Pedir' },
    business: { quote: 'Solicitar cotización', services: 'Servicios', send: 'Enviar' },
    clinic: { title: 'Agenda', days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'], book: 'Agendar cita' },
    store: { search: 'Buscar productos', filters: ['Todo', 'Nuevo', 'Ofertas'], add: 'Añadir', cart: 'Carrito' },
  },
  services: {
    heading: 'Qué desarrollamos',
    body: 'Usamos IA en cada etapa del desarrollo. Eso nos deja entregar más rápido sin bajar la calidad del código.',
    items: [
      {
        title: 'Páginas web',
        body: 'Rápidas, en uno o varios idiomas, y hechas para que quien entra te escriba.',
      },
      {
        title: 'Aplicaciones web y sistemas fullstack',
        body: 'Paneles, reservas, inventarios o lo que tu operación necesite, de la base de datos a la pantalla.',
      },
      {
        title: 'Herramientas con IA',
        body: 'Asistentes y automatizaciones que se encargan del trabajo repetitivo de tu equipo.',
      },
      {
        title: 'Tiendas online y dropshipping',
        body: 'Catálogo, carrito, pagos y envíos, listos para vender desde el primer día.',
      },
      {
        title: 'Automatización de redes sociales',
        body: 'Flujos en Python que publican y organizan tu contenido para que tus redes no se detengan.',
      },
    ] as Service[],
  },
  work: {
    heading: 'Proyectos en línea, con nuestra firma al final.',
    body: 'Dos de los más de 65 desarrollos que hemos entregado. Entra a cada uno y baja hasta el pie de página: ahí dice quién lo hizo.',
    visit: 'Ver el sitio',
    newTab: '(se abre en otra pestaña)',
    items: [
      {
        name: 'Python Vault',
        host: 'pythonvault.store',
        url: 'https://pythonvault.store',
        image: '/work/pythonvault.webp',
        kind: 'Tienda online',
        body: 'Tienda de accesorios para juegos de cartas: sleeves, cajas y carpetas.',
        features: [
          'En español y en inglés',
          'Cuenta de cliente y carrito',
          'Precio mayorista automático desde 12 sleeves',
          'Pagos en línea con PayPhone',
        ],
      },
      {
        name: 'Nakama Shop',
        host: 'nakama-shop.com',
        url: 'https://nakama-shop.com',
        image: '/work/nakama.webp',
        kind: 'Tienda online',
        body: 'Tienda de cartas Pokémon en Quito, con envíos a todo Ecuador.',
        features: [
          'Búsqueda y filtros por idioma, expansión y precio',
          'Lista de deseos y programa de recompensas',
          'En español y en inglés',
          'Atención directa por WhatsApp',
        ],
      },
    ] as Project[],
  },
  process: {
    heading: 'Cómo trabajamos',
    body: 'Cuatro pasos, y siempre sabes en cuál estamos.',
    steps: [
      {
        number: '01',
        title: 'Conversamos',
        body: 'Nos cuentas tu negocio y lo que necesitas. Te decimos con claridad qué conviene hacer primero.',
      },
      {
        number: '02',
        title: 'Planificamos',
        body: 'Recibes un plan con el alcance, las etapas y lo que cada parte cambia en tu negocio.',
      },
      {
        number: '03',
        title: 'Construimos',
        body: 'Desarrollamos en ciclos cortos y ves el avance desde el primer día, no al final.',
      },
      {
        number: '04',
        title: 'Lanzamos',
        body: 'Publicamos y te entregamos todo funcionando, con lo que necesitas para administrarlo.',
      },
    ] as Step[],
  },
  contact: {
    heading: 'Cuéntanos qué quieres construir.',
    body: 'Unas pocas líneas bastan. Con eso preparamos los siguientes pasos para tu proyecto.',
    bodyWhatsapp: 'Llena esto y se abre WhatsApp con tu mensaje ya escrito. Solo tienes que enviarlo.',
    name: 'Tu nombre',
    business: 'Tipo de negocio',
    businessPlaceholder: 'Elige uno',
    businessOptions: [
      'Restaurante',
      'Pyme o empresa de servicios',
      'Clínica o consultorio',
      'Tienda online o dropshipping',
      'Otro',
    ],
    message: '¿Qué necesitas?',
    messageHint: 'Por ejemplo: una web para mi restaurante con reservas por WhatsApp',
    email: 'Tu correo',
    emailOptional: 'Tu correo (opcional)',
    send: 'Enviar mensaje',
    sendWhatsapp: 'Enviar por WhatsApp',
    sending: 'Enviando…',
    sent: 'Listo. Te escribimos pronto.',
    openedWhatsapp: 'Se abrió WhatsApp con tu mensaje. Si no lo ves, revisa las ventanas emergentes.',
    failed: 'No se pudo enviar. Escríbenos directamente a',
    unavailable: 'El formulario todavía no está conectado.',
    intro: 'Hola Zima, quiero cotizar un proyecto.',
    direct: 'O escríbenos directo',
  },
  footer: {
    tagline: 'Desarrollo web, aplicaciones y herramientas con IA. Desde Ecuador, para clientes en Ecuador y Asia.',
    founded: 'Fundada por Yerika Rodriguez.',
    rights: 'Todos los derechos reservados.',
  },
}

export type Copy = typeof es

const en: Copy = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  langLabel: 'Leer en español',
  langShort: 'ES',
  skip: 'Skip to content',
  meta: {
    title: 'Zima* | Web development, apps and AI tools',
    description:
      'We build websites, web apps, AI tools and online stores for restaurants, small businesses, clinics and retailers. More than 65 projects across Ecuador and Asia.',
  },
  nav: [
    { label: 'Who it’s for', href: '#para-quien' },
    { label: 'Services', href: '#servicios' },
    { label: 'Work', href: '#proyectos' },
    { label: 'Process', href: '#proceso' },
  ],
  navCta: 'Get a quote',
  hero: {
    titleLines: ['Websites, apps', 'and tools', 'that bring in', 'customers.'],
    body: 'We use AI to build websites, apps and custom systems for restaurants, small businesses, clinics and online stores. More than 65 projects delivered across Ecuador and Asia.',
    cta: 'Tell us about your project',
    ctaWhatsapp: 'Message us on WhatsApp',
    secondary: 'See our work',
    sceneDay: 'Day',
    sceneNight: 'Night',
    sceneLabel: 'Switch the scene between day and night',
  },
  industries: {
    heading: 'What we build depends on your business.',
    body: 'Every kind of business needs something different from its site. Here is what we build for each.',
    items: [
      {
        id: 'restaurantes',
        title: 'Restaurants',
        body: 'Your menu, bookings and orders on a site that looks right on the phone of someone who is already hungry.',
        points: [
          'A digital menu you can update yourself',
          'Bookings and orders straight to your WhatsApp',
          'Photos, hours and directions that convince',
        ],
        mock: 'restaurant',
      },
      {
        id: 'pymes',
        title: 'Small businesses and service companies',
        body: 'A site that explains what you do in seconds and turns visits into messages and quote requests.',
        points: [
          'Clear, fast service pages',
          'Forms that land in your WhatsApp or inbox',
          'Ready to show up on Google',
        ],
        mock: 'business',
      },
      {
        id: 'salud',
        title: 'Clinics and doctors',
        body: 'Tools and apps for your practice, designed for your staff and for your patients.',
        points: ['Online appointment booking', 'Patient and shift management', 'Automatic reminders'],
        mock: 'clinic',
      },
      {
        id: 'tiendas',
        title: 'Online stores, dropshipping and retail',
        body: 'Stores built to sell: catalog, cart, payments and shipping, with the foundations to grow.',
        points: [
          'Catalog with search and filters',
          'Online payments and customer accounts',
          'A dashboard for your orders and stock',
        ],
        mock: 'store',
      },
    ],
  },
  mocks: {
    restaurant: { tabs: ['Starters', 'Mains', 'Drinks'], reserve: 'Book a table', order: 'Order' },
    business: { quote: 'Request a quote', services: 'Services', send: 'Send' },
    clinic: { title: 'Schedule', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], book: 'Book appointment' },
    store: { search: 'Search products', filters: ['All', 'New', 'Deals'], add: 'Add', cart: 'Cart' },
  },
  services: {
    heading: 'What we build',
    body: 'We use AI at every stage of development. It lets us deliver faster without lowering the quality of the code.',
    items: [
      { title: 'Websites', body: 'Fast, in one language or several, and made so visitors get in touch.' },
      {
        title: 'Web apps and full-stack systems',
        body: 'Dashboards, bookings, inventory or whatever your operation needs, from the database to the screen.',
      },
      { title: 'AI tools', body: 'Assistants and automations that take repetitive work off your team.' },
      {
        title: 'Online stores and dropshipping',
        body: 'Catalog, cart, payments and shipping, ready to sell from day one.',
      },
      {
        title: 'Social media automation',
        body: 'Python workflows that publish and organise your content so your channels never stall.',
      },
    ],
  },
  work: {
    heading: 'Live projects, with our credit at the bottom.',
    body: 'Two of the more than 65 projects we have delivered. Open either one and scroll to the footer: it says who built it.',
    visit: 'Visit the site',
    newTab: '(opens in a new tab)',
    items: [
      {
        name: 'Python Vault',
        host: 'pythonvault.store',
        url: 'https://pythonvault.store',
        image: '/work/pythonvault.webp',
        kind: 'Online store',
        body: 'A store for trading card game accessories: sleeves, deck boxes and binders.',
        features: [
          'In Spanish and English',
          'Customer accounts and cart',
          'Automatic wholesale pricing from 12 sleeves',
          'Online payments with PayPhone',
        ],
      },
      {
        name: 'Nakama Shop',
        host: 'nakama-shop.com',
        url: 'https://nakama-shop.com',
        image: '/work/nakama.webp',
        kind: 'Online store',
        body: 'A Pokémon card store in Quito, shipping across Ecuador.',
        features: [
          'Search and filters by language, set and price',
          'Wishlist and rewards program',
          'In Spanish and English',
          'Direct help on WhatsApp',
        ],
      },
    ],
  },
  process: {
    heading: 'How we work',
    body: 'Four steps, and you always know which one we are on.',
    steps: [
      {
        number: '01',
        title: 'We talk',
        body: 'You tell us about your business and what you need. We tell you plainly what to do first.',
      },
      {
        number: '02',
        title: 'We plan',
        body: 'You get a plan with the scope, the stages and what each part changes for your business.',
      },
      {
        number: '03',
        title: 'We build',
        body: 'We work in short cycles and you see progress from day one, not at the end.',
      },
      {
        number: '04',
        title: 'We launch',
        body: 'We go live and hand everything over working, with what you need to run it.',
      },
    ],
  },
  contact: {
    heading: 'Tell us what you want to build.',
    body: 'A few lines are enough. We use them to prepare the next steps for your project.',
    bodyWhatsapp: 'Fill this in and WhatsApp opens with your message already written. You only have to send it.',
    name: 'Your name',
    business: 'Type of business',
    businessPlaceholder: 'Choose one',
    businessOptions: [
      'Restaurant',
      'Small business or service company',
      'Clinic or practice',
      'Online store or dropshipping',
      'Other',
    ],
    message: 'What do you need?',
    messageHint: 'For example: a site for my restaurant with bookings on WhatsApp',
    email: 'Your email',
    emailOptional: 'Your email (optional)',
    send: 'Send message',
    sendWhatsapp: 'Send on WhatsApp',
    sending: 'Sending…',
    sent: 'Done. We will write back soon.',
    openedWhatsapp: 'WhatsApp opened with your message. If you do not see it, check for blocked pop-ups.',
    failed: 'It could not be sent. Write to us directly at',
    unavailable: 'The form is not connected yet.',
    intro: 'Hi Zima, I would like a quote for a project.',
    direct: 'Or write to us directly',
  },
  footer: {
    tagline: 'Web development, apps and AI tools. From Ecuador, for clients in Ecuador and Asia.',
    founded: 'Founded by Yerika Rodriguez.',
    rights: 'All rights reserved.',
  },
}

export const COPY: Record<Lang, Copy> = { es, en }
