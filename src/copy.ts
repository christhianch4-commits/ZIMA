/**
 * Every string on the page, in both languages. Spanish is the main language
 * (it lives at /), English lives at /en/. Components read from here through
 * `useCopy()`.
 *
 * Only facts Zima has confirmed go here: the services it sells, the kinds of
 * business it builds for and the 65+ projects across Ecuador and Asia. The
 * examples are illustrations, not client sites. No invented clients, prices
 * or testimonials.
 */

export type Lang = 'es' | 'en'

export type MockKind = 'business' | 'clinic' | 'store'

export interface Industry {
  id: string
  kind: string
  title: string
  body: string
  points: string[]
  mock: MockKind
  /** The moment the sample is built for, shown as a notification on it. */
  win: string
}

export interface JourneyStep {
  title: string
  body: string
}

export type ServiceId = 'web' | 'apps' | 'ai' | 'store' | 'social'

export interface Service {
  id: ServiceId
  title: string
  body: string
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
    { label: 'Ejemplos', href: '#ejemplos' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Proceso', href: '#proceso' },
  ],
  navCta: 'Cotizar proyecto',
  hero: {
    titleLines: ['Webs, apps', 'y herramientas', 'que consiguen', 'clientes.'],
    body: 'Desarrollamos con IA páginas web, aplicaciones y sistemas a la medida para restaurantes, pymes, consultorios y tiendas online. Más de 65 proyectos entregados entre Ecuador y Asia.',
    cta: 'Cuéntanos tu proyecto',
    ctaWhatsapp: 'Escríbenos por WhatsApp',
    secondary: 'Ver ejemplos',
    sceneDay: 'Día',
    sceneNight: 'Noche',
    sceneLabel: 'Cambiar la escena entre día y noche',
  },
  industries: {
    heading: 'Lo que construimos para traerte clientes.',
    body: 'Cada pieza tiene la misma meta: que más gente llegue a tu negocio y te contacte. Estas muestras enseñan cómo.',
    note: 'Muestras ilustrativas, sin datos de clientes.',
    feature: {
      kind: 'Web para tu negocio',
      title: 'Una web hecha para que te escriban.',
      body: 'Restaurante, consultorio, taller, estudio o empresa de servicios. La diseñamos alrededor de una sola meta: que quien entra te contacte.',
      steps: [
        { title: 'Te encuentran', body: 'Lista para Google y para compartir en tus redes.' },
        { title: 'Te entienden', body: 'Qué haces y por qué elegirte, claro desde la primera pantalla.' },
        { title: 'Te escriben', body: 'Un toque y llegan a tu WhatsApp con el mensaje ya escrito.' },
      ] as JourneyStep[],
      cta: 'Quiero una web así',
      ctaMessage: 'Hola Zima, quiero una web para mi negocio.',
      callLabel: 'o escríbenos al',
      forLabel: 'Sirve para',
      businesses: [
        'Restaurantes y cafeterías',
        'Consultorios',
        'Talleres',
        'Estudios jurídicos',
        'Inmobiliarias',
        'Hoteles y hostales',
        'Gimnasios',
        'Salones de belleza',
        'Constructoras',
        'Academias',
        'Ferreterías',
        'Agencias de viajes',
      ],
      address: 'tunegocio.com',
      notice: { title: 'Nuevo mensaje', body: 'Llegó desde tu web' },
      chat: {
        name: 'Cliente nuevo',
        status: 'en línea',
        incoming: 'Hola, vi su web. ¿Me pueden dar una cotización?',
        reply: '¡Claro! Cuéntame qué necesitas y te la envío hoy.',
      },
    },
    items: [
      {
        id: 'salud',
        kind: 'App para clínicas',
        title: 'Clínicas y médicos',
        body: 'Tus pacientes agendan solos a cualquier hora, y tu equipo deja de pasar el día al teléfono.',
        points: ['Agenda de citas en línea', 'Gestión de pacientes y turnos', 'Recordatorios automáticos'],
        mock: 'clinic',
        win: 'Cita agendada',
      },
      {
        id: 'tiendas',
        kind: 'Tienda online',
        title: 'Tiendas online, dropshipping y retail',
        body: 'Una tienda que vende también mientras duermes: catálogo, carrito, pagos y envíos, con la base lista para crecer.',
        points: [
          'Catálogo con búsqueda y filtros',
          'Pagos en línea y cuenta de cliente',
          'Panel para tus pedidos e inventario',
        ],
        mock: 'store',
        win: 'Nuevo pedido',
      },
    ] as Industry[],
  },
  mocks: {
    business: { quote: 'Solicitar cotización', services: 'Servicios', send: 'Enviar' },
    clinic: { title: 'Agenda', days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'], book: 'Agendar cita' },
    store: { search: 'Buscar productos', filters: ['Todo', 'Nuevo', 'Ofertas'], add: 'Añadir', cart: 'Carrito' },
  },
  services: {
    countValue: '65+',
    countLabel: 'proyectos entregados entre Ecuador y Asia.',
    stack: ['Pantalla', 'API', 'Base de datos'],
    chatQuestion: '¿Qué horarios tienen esta semana?',
    published: 'Publicado',
    cta: {
      title: '¿Lo tuyo no está en la lista?',
      body: 'Cuéntanos qué necesitas y te decimos cómo lo construiríamos.',
    },
    heading: 'Qué desarrollamos',
    body: 'Usamos IA en cada etapa del desarrollo. Eso nos deja entregar más rápido sin bajar la calidad del código.',
    items: [
      {
        id: 'web',
        title: 'Páginas web',
        body: 'Rápidas, en uno o varios idiomas, y hechas para que quien entra te escriba.',
      },
      {
        id: 'apps',
        title: 'Aplicaciones web y sistemas fullstack',
        body: 'Paneles, reservas, inventarios o lo que tu operación necesite, de la base de datos a la pantalla.',
      },
      {
        id: 'ai',
        title: 'Herramientas con IA',
        body: 'Asistentes y automatizaciones que se encargan del trabajo repetitivo de tu equipo.',
      },
      {
        id: 'store',
        title: 'Tiendas online y dropshipping',
        body: 'Catálogo, carrito, pagos y envíos, listos para vender desde el primer día.',
      },
      {
        id: 'social',
        title: 'Automatización de redes sociales',
        body: 'Flujos en Python que publican y organizan tu contenido para que tus redes no se detengan.',
      },
    ] as Service[],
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
    messageHint: 'Por ejemplo: una web para mi negocio con pedidos por WhatsApp',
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
    { label: 'Examples', href: '#ejemplos' },
    { label: 'Services', href: '#servicios' },
    { label: 'Process', href: '#proceso' },
  ],
  navCta: 'Get a quote',
  hero: {
    titleLines: ['Websites, apps', 'and tools', 'that bring in', 'customers.'],
    body: 'We use AI to build websites, apps and custom systems for restaurants, small businesses, clinics and online stores. More than 65 projects delivered across Ecuador and Asia.',
    cta: 'Tell us about your project',
    ctaWhatsapp: 'Message us on WhatsApp',
    secondary: 'See examples',
    sceneDay: 'Day',
    sceneNight: 'Night',
    sceneLabel: 'Switch the scene between day and night',
  },
  industries: {
    heading: 'What we build to bring you customers.',
    body: 'Every piece has the same goal: more people finding your business and getting in touch. These samples show how.',
    note: 'Illustrative samples, no client data.',
    feature: {
      kind: 'A website for your business',
      title: 'A website built to make people write to you.',
      body: 'Restaurant, practice, workshop, studio or service company. We design it around one goal: that whoever visits gets in touch.',
      steps: [
        { title: 'They find you', body: 'Ready for Google and for sharing on your social media.' },
        { title: 'They get it', body: 'What you do and why choose you, clear from the first screen.' },
        { title: 'They message you', body: 'One tap and they land in your WhatsApp with the message already written.' },
      ],
      cta: 'I want a site like this',
      ctaMessage: 'Hi Zima, I would like a website for my business.',
      callLabel: 'or message us at',
      forLabel: 'Works for',
      businesses: [
        'Restaurants and cafés',
        'Medical practices',
        'Repair shops',
        'Law firms',
        'Real estate',
        'Hotels and hostels',
        'Gyms',
        'Beauty salons',
        'Construction',
        'Academies',
        'Hardware stores',
        'Travel agencies',
      ],
      address: 'yourbusiness.com',
      notice: { title: 'New message', body: 'Came in from your website' },
      chat: {
        name: 'New customer',
        status: 'online',
        incoming: 'Hi, I saw your website. Could you send me a quote?',
        reply: 'Of course! Tell me what you need and I’ll send it today.',
      },
    },
    items: [
      {
        id: 'salud',
        kind: 'Clinic app',
        title: 'Clinics and doctors',
        body: 'Your patients book on their own at any hour, and your staff stops spending the day on the phone.',
        points: ['Online appointment booking', 'Patient and shift management', 'Automatic reminders'],
        mock: 'clinic',
        win: 'Appointment booked',
      },
      {
        id: 'tiendas',
        kind: 'Online store',
        title: 'Online stores, dropshipping and retail',
        body: 'A store that keeps selling while you sleep: catalog, cart, payments and shipping, with the foundations to grow.',
        points: [
          'Catalog with search and filters',
          'Online payments and customer accounts',
          'A dashboard for your orders and stock',
        ],
        mock: 'store',
        win: 'New order',
      },
    ],
  },
  mocks: {
    business: { quote: 'Request a quote', services: 'Services', send: 'Send' },
    clinic: { title: 'Schedule', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], book: 'Book appointment' },
    store: { search: 'Search products', filters: ['All', 'New', 'Deals'], add: 'Add', cart: 'Cart' },
  },
  services: {
    countValue: '65+',
    countLabel: 'projects delivered across Ecuador and Asia.',
    stack: ['Screen', 'API', 'Database'],
    chatQuestion: 'What times are you open this week?',
    published: 'Published',
    cta: {
      title: 'Don’t see what you need?',
      body: 'Tell us what you need and we’ll tell you how we would build it.',
    },
    heading: 'What we build',
    body: 'We use AI at every stage of development. It lets us deliver faster without lowering the quality of the code.',
    items: [
      { id: 'web',
        title: 'Websites', body: 'Fast, in one language or several, and made so visitors get in touch.' },
      {
        id: 'apps',
        title: 'Web apps and full-stack systems',
        body: 'Dashboards, bookings, inventory or whatever your operation needs, from the database to the screen.',
      },
      { id: 'ai',
        title: 'AI tools', body: 'Assistants and automations that take repetitive work off your team.' },
      {
        id: 'store',
        title: 'Online stores and dropshipping',
        body: 'Catalog, cart, payments and shipping, ready to sell from day one.',
      },
      {
        id: 'social',
        title: 'Social media automation',
        body: 'Python workflows that publish and organise your content so your channels never stall.',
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
    messageHint: 'For example: a site for my business with orders on WhatsApp',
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
