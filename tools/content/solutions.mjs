// Single source of truth for the solutions content and the comparison table.
// Edit this file and run `node tools/build.mjs` to regenerate the solution pages and the
// generated blocks inside index.html.
//
// Copy rules (from the Anzuelo catalog, apps/api/app/services/offers.py):
// - Optional modules are never presented as included.
// - No promises of more sales/orders and no invented percentages or rates.
// - The bot never "replaces people". The web is "ready to be found on Google", never "ranks".
// - Not offered: electronic invoicing (ARCA), PedidosYa/Rappi integration, thermal printers,
//   Play Store / App Store apps.

export const pricing = {
  // Note shown (small, muted) under the quote section on the home page.
  quoteNote:
    'Cada presupuesto se arma a medida según tu negocio y lo que necesites. ' +
    'No incluye costos de terceros, como el dominio, las comisiones de Mercado Pago o la API de WhatsApp de Meta.',
};

// Shared by every maintenance plan (offers.py → _maintenance_includes).
export const maintenanceIncludes = [
  'Hosting incluido',
  'Copias de seguridad',
  'Actualizaciones de seguridad',
  'Arreglo de errores sin costo',
  'Si algo no anda, respondemos en el día; los cambios, en 48 horas hábiles',
];

export const guarantee = 'Garantía desde la entrega: si algo no funciona como acordamos, lo arreglamos sin costo.';

export const solutions = [
  {
    slug: 'pedidos-online',
    icon: 'bag',
    mockup: 'pedidos',
    images: {
      problem: { src: 'assets/img/ilus/pedidos-problema.webp', alt: 'Un cocinero agotado, agarrándose la cabeza.', w: 290, h: 354 },
      solution: { src: 'assets/img/ilus/pedidos-solucion.webp', alt: 'Un cocinero sonriente señala su carta digital en una tablet.', w: 477, h: 328 },
      extra: { src: 'assets/img/ilus/pedidos-cero-comision.webp', alt: 'Un pedido por WhatsApp que llega completo y sin comisión.', w: 900, h: 419 },
    },
    name: 'Sistema de pedidos online',
    short: 'Tu carta online con pedidos directo a tu WhatsApp. Sin comisiones.',
    seo: {
      title: 'Sistema de pedidos online sin comisiones | Planova Sistemas',
      description:
        'Tu propia carta online: el cliente arma el pedido y te llega listo por WhatsApp. Sin comisión por pedido. Ideal para rotiserías, pizzerías y gastronomía.',
    },
    hero: {
      title: 'Tus pedidos, directo a tu negocio. Sin comisiones.',
      lead:
        'Una carta online con tu marca donde el cliente elige, arma el pedido y te lo manda listo por WhatsApp: con el total, la dirección y cómo paga. Vos solo preparás y despachás.',
    },
    problem: {
      card: {
        title: 'Los pedidos se pierden en el WhatsApp',
        text: 'Mensajes mezclados, pedidos mal anotados y apps que se quedan con parte de cada venta.',
      },
      headline: '¿Los pedidos se te mezclan en el WhatsApp y las apps se quedan con parte de cada venta?',
      pains: [
        { title: 'Pedidos desordenados', text: 'Entre audios, fotos del menú y mensajes sueltos, anotar un pedido lleva más que prepararlo.' },
        { title: 'Errores que cuestan plata', text: 'Un gusto mal anotado, una dirección incompleta, un vuelto que no estaba: el cliente se enoja y vos perdés.' },
        { title: 'Comisión en cada pedido', text: 'Las apps de delivery te cobran un porcentaje de cada venta, y el cliente termina siendo de ellos.' },
        { title: 'El menú en PDF no vende solo', text: 'Mandás la carta, el cliente pregunta igual, y cada cambio de precio es un archivo nuevo.' },
      ],
    },
    solution: {
      headline: 'Tu propia carta online: el cliente arma el pedido y te llega listo por WhatsApp.',
      lead:
        'Una web de pedidos con tu logo, tus productos y tus precios. El cliente la abre desde el celular, elige, y el pedido te llega completo y ordenado. Sin apps intermedias y sin comisión por pedido.',
      benefits: [
        'Carta con fotos, precios y categorías, siempre actualizada',
        'El pedido llega con total, dirección y forma de pago',
        'Pedidos directo a tu WhatsApp, sin intermediarios',
        '0% de comisión por pedido',
      ],
      features: [
        { icon: 'store', title: 'Carta online con tu marca', text: 'Tu logo, tus fotos y tus categorías. Un link para compartir por WhatsApp e Instagram, y un QR para el local.' },
        { icon: 'cart', title: 'Carrito simple', text: 'Cantidades, gustos y aclaraciones. El cliente arma el pedido solo, sin preguntarte nada.' },
        { icon: 'whatsapp', title: 'Pedido listo en tu WhatsApp', text: 'Te llega un mensaje ordenado con el detalle, el total, la dirección y con cuánto paga.' },
        { icon: 'percent', title: 'Sin comisión por pedido', text: 'No cobramos comisión por tus pedidos. Lo que vendés es tuyo.' },
        { icon: 'kanban', title: 'Panel de pedidos', optional: true, text: 'Un tablero con cada pedido y su estado. Y cambiás precios o pausás productos vos mismo, al instante.' },
        { icon: 'card', title: 'Pagos online y zonas de envío', optional: true, text: 'Cobro con Mercado Pago en el momento y costo de envío calculado según la zona.' },
      ],
    },
    steps: [
      { title: 'Compartís tu link', text: 'En tu WhatsApp, en tu Instagram y con un QR en el local.' },
      { title: 'El cliente arma su pedido', text: 'Elige productos, agrega aclaraciones y ve el total, sin preguntarte nada.' },
      { title: 'Te llega listo para preparar', text: 'Por WhatsApp y con todo el detalle. Confirmás y despachás.' },
    ],
    includes: [
      'Web propia de pedidos con tu menú o catálogo',
      'Diseño con tu logo y código QR para tu local',
      'Carrito y envío del pedido por WhatsApp',
      'Sin comisión por pedido',
    ],
    addons: [
      'Panel para gestionar pedidos',
      'Pagos online con Mercado Pago',
      'Zonas y costos de envío',
    ],
    maintenanceChanges: 'Hasta 10 cambios de precios, productos o promos por mes',
    thirdParty: 'No incluye el dominio ni la comisión de Mercado Pago si cobrás online.',
    idealFor: ['Rotiserías', 'Pizzerías', 'Hamburgueserías', 'Restaurantes', 'Cafeterías', 'Panaderías', 'Heladerías', 'Distribuidoras'],
    calculator: true,
    faqs: [
      { q: '¿Mis clientes lo van a saber usar?', a: 'Si saben usar WhatsApp, saben usar esto. Es tu carta en un link: eligen, tocan "Hacer pedido" y listo.' },
      { q: 'Ya mando el menú en PDF, ¿cuál es la diferencia?', a: 'El PDF muestra precios, pero no arma el pedido. Con la carta online te llega el pedido completo: productos, total, dirección y con cuánto paga.' },
      { q: '¿Puedo seguir usando las apps de delivery?', a: 'Sí. Podés seguir en las apps y usar tu carta propia con los clientes que ya te conocen, sin pagar comisión por esos pedidos.' },
      { q: '¿Y si cambio los precios?', a: 'Los cambios de precios, productos y promos entran en el mantenimiento. Con el panel de pedidos, además, los cambiás vos al instante.' },
    ],
  },
  {
    slug: 'turnos-online',
    icon: 'calendar',
    mockup: 'turnos',
    images: {
      problem: { src: 'assets/img/ilus/turnos-problema.webp', alt: 'Un hombre agobiado al teléfono, coordinando turnos.', w: 655, h: 348 },
      solution: { src: 'assets/img/ilus/turnos-solucion.webp', alt: 'Un hombre tranquilo frente a su agenda de turnos online, ordenada.', w: 577, h: 560 },
    },
    name: 'Turnos online',
    short: 'Tus clientes reservan solos, las 24 horas.',
    seo: {
      title: 'Turnos online para tu negocio | Planova Sistemas',
      description:
        'Agenda online para que tus clientes reserven solos desde el celular, las 24 horas. Ideal para peluquerías, estética, consultorios y profesionales.',
    },
    hero: {
      title: 'Tu agenda se llena sola. Vos solo atendés.',
      lead:
        'Una agenda online donde tus clientes eligen servicio, día y horario desde el celular, a cualquier hora. Sin llamadas, sin idas y vueltas por WhatsApp y sin turnos pisados.',
    },
    problem: {
      card: {
        title: 'Turnos por mensaje, a cualquier hora',
        text: 'Coordinar cada turno te lleva cinco mensajes, y encima hay ausencias sin aviso.',
      },
      headline: '¿Pasás el día coordinando turnos por WhatsApp y encima te dejan plantado?',
      pains: [
        { title: 'El celular no para', text: 'Cada turno son cinco mensajes: qué día, a qué hora, si hay lugar, si se puede cambiar.' },
        { title: 'Turnos que se pisan', text: 'Entre el cuaderno, el calendario del celular y la memoria, tarde o temprano dos clientes caen a la misma hora.' },
        { title: 'Ausencias sin aviso', text: 'Un turno vacío es plata que no vuelve, y casi nunca avisan con tiempo.' },
        { title: 'Reservas que se pierden de noche', text: 'Muchos escriben fuera de horario. Si contestás al otro día, quizás ya reservaron en otro lado.' },
      ],
    },
    solution: {
      headline: 'Una agenda online que toma reservas las 24 horas.',
      lead:
        'Tus clientes reservan solos desde un link: eligen el servicio, ven los horarios libres y confirman. Vos ves la agenda ordenada y te enterás de cada reserva.',
      benefits: [
        'Reservas online las 24 horas, desde el celular',
        'Solo se ofrecen horarios libres: nunca más turnos pisados',
        'Tus servicios con su duración, días y horarios de atención',
        'Menos llamadas y mensajes para coordinar',
      ],
      features: [
        { icon: 'clock', title: 'Reservas 24/7', text: 'Tus clientes reservan cuando quieren, incluso de noche o el fin de semana.' },
        { icon: 'calendar', title: 'Agenda siempre ordenada', text: 'Cada servicio con su duración, tus días, horarios, descansos y feriados. Sin superposiciones.' },
        { icon: 'bell', title: 'Aviso de cada reserva', text: 'Te enterás cuando alguien reserva, sin tener que estar mirando el celular.' },
        { icon: 'whatsapp', title: 'Recordatorios por WhatsApp', optional: true, text: 'Un mensaje automático antes del turno para que el cliente se acuerde o reprograme a tiempo.' },
        { icon: 'card', title: 'Seña online', optional: true, text: 'El cliente paga una seña para confirmar la reserva: quien paga, viene.' },
        { icon: 'users', title: 'Varias agendas', optional: true, text: 'Una agenda por profesional o por puesto, cada una con sus horarios.' },
      ],
    },
    steps: [
      { title: 'Compartís tu link de turnos', text: 'En tu Instagram, tu WhatsApp o tu perfil de Google Maps.' },
      { title: 'El cliente elige y reserva', text: 'Servicio, día y horario libre, en pocos pasos y desde el celular.' },
      { title: 'Te llega la reserva', text: 'La ves en tu agenda. Solo te queda atender.' },
    ],
    includes: [
      'Agenda online para reservar desde el celular',
      'Tus servicios, duraciones, días y horarios configurados',
      'Menos llamadas y mensajes para coordinar',
    ],
    addons: [
      'Recordatorios automáticos por WhatsApp',
      'Seña online',
      'Varias agendas',
    ],
    maintenanceChanges: 'Hasta 5 cambios de servicios, horarios o precios por mes',
    thirdParty: 'No incluye el dominio ni los costos de los mensajes de WhatsApp de Meta.',
    idealFor: ['Peluquerías y barberías', 'Estética y uñas', 'Consultorios', 'Kinesiología', 'Gimnasios y estudios', 'Veterinarias', 'Talleres', 'Profesionales'],
    faqs: [
      { q: 'Mis clientes prefieren llamar', a: 'Pueden seguir llamando. La agenda es para los que prefieren reservar solos, a la hora que quieran: cada turno online es una llamada menos para vos.' },
      { q: '¿Y si igual no vienen?', a: 'Nada elimina las ausencias del todo, pero los recordatorios por WhatsApp y la seña online ayudan a que el cliente se acuerde y se comprometa.' },
      { q: '¿Es difícil para mis clientes?', a: 'Es un link que se abre desde el celular y se reserva en pocos pasos. Si usan WhatsApp, pueden usar esto.' },
      { q: '¿Puedo cambiar horarios o servicios?', a: 'Sí. Los cambios de servicios, horarios y precios entran en el mantenimiento: nos escribís y los dejamos andando.' },
    ],
  },
  {
    slug: 'bot-whatsapp',
    icon: 'bot',
    mockup: 'bot',
    images: {
      problem: { src: 'assets/img/ilus/bot-problema.webp', alt: 'Un hombre desbordado con dos celulares llenos de mensajes.', w: 396, h: 424 },
      solution: { src: 'assets/img/ilus/bot-solucion.webp', alt: 'Un hombre relajado mientras el bot de WhatsApp responde por él.', w: 487, h: 435 },
    },
    name: 'Bot de atención por WhatsApp',
    short: 'Respuestas automáticas a lo que siempre te preguntan, las 24 horas.',
    seo: {
      title: 'Bot de WhatsApp para tu negocio | Planova Sistemas',
      description:
        'Un bot en tu WhatsApp que responde al instante las preguntas frecuentes, las 24 horas, con tu información y tu tono. Vos seguís al mando.',
    },
    hero: {
      title: 'Respondé al instante, las 24 horas, sin vivir pegado al celular.',
      lead:
        'Un asistente en tu WhatsApp que contesta solo las preguntas que más se repiten: precios, horarios, dirección, medios de pago. Con tu información y tu tono. Vos te ocupás de lo que necesita a una persona.',
    },
    problem: {
      card: {
        title: 'Te preguntan lo mismo todo el día',
        text: 'Horarios, precios, envíos… y si tardás en responder, el cliente le escribe a otro.',
      },
      headline: '¿Te escriben todo el día preguntando lo mismo y no llegás a contestar a todos?',
      pains: [
        { title: 'Las mismas preguntas, mil veces', text: '"¿Hasta qué hora abren?", "¿Cuánto sale?", "¿Hacen envíos?". Todos los días, todo el día.' },
        { title: 'Clientes que se cansan de esperar', text: 'Si tardás en responder, el cliente le escribe a otro. Esa venta ya no vuelve.' },
        { title: 'Consultas fuera de horario', text: 'De noche y los fines de semana los mensajes se acumulan, y al otro día ya es tarde.' },
        { title: 'Tu tiempo se va en el celular', text: 'Horas contestando mensajes en vez de atender, vender o descansar.' },
      ],
    },
    solution: {
      headline: 'Un bot que responde por vos lo que siempre te preguntan.',
      lead:
        'Cargamos tus precios, horarios y preguntas frecuentes, y el bot responde al instante en tu WhatsApp, a cualquier hora. Lo probamos con vos antes de activarlo, y siempre podés entrar a cualquier conversación.',
      benefits: [
        'Respuestas automáticas las 24 horas',
        'Responde solo con tu información: no inventa',
        'Con tu tono, probado con vos antes de activarlo',
        'Podés entrar a cualquier conversación cuando quieras',
      ],
      features: [
        { icon: 'zap', title: 'Respuestas al instante, 24/7', text: 'Horarios, precios, dirección, medios de pago y envíos, respondidos en segundos, de día y de noche.' },
        { icon: 'shield', title: 'Con tu información, sin inventar', text: 'Responde solo con lo que le cargamos. Si no sabe algo, lo dice.' },
        { icon: 'hand', title: 'Vos seguís al mando', text: 'Es tu WhatsApp: podés leer y entrar a cualquier conversación cuando quieras.' },
        { icon: 'sparkles', title: 'Inteligencia artificial', optional: true, text: 'Para entender preguntas escritas de mil formas distintas y responder con naturalidad.' },
        { icon: 'users', title: 'Derivación a una persona', optional: true, text: 'El bot detecta cuándo conviene pasarte la charla y avisa en qué horario respondés.' },
        { icon: 'instagram', title: 'Instagram y Facebook', optional: true, text: 'El mismo asistente respondiendo también en tus redes.' },
      ],
    },
    steps: [
      { title: 'Nos contás qué te preguntan', text: 'Las preguntas que más se repiten, tus precios y tus horarios.' },
      { title: 'Lo armamos y lo probamos con vos', text: 'Ajustamos las respuestas hasta que suenen como tu negocio.' },
      { title: 'Responde por vos', text: 'Desde ese momento, las consultas frecuentes se contestan solas.' },
    ],
    includes: [
      'Bot de WhatsApp con respuestas automáticas a las consultas frecuentes, las 24 horas',
      'Carga de tus preguntas frecuentes, precios y horarios',
      'Prueba con vos antes de activarlo',
    ],
    addons: [
      'Inteligencia artificial',
      'Instagram y Facebook',
      'Derivación a una persona',
    ],
    maintenanceChanges: 'Hasta 4 ajustes de respuestas o preguntas frecuentes por mes',
    thirdParty:
      'Requiere una línea de WhatsApp Business. No incluye los costos de la API de WhatsApp (Meta) ni el uso de IA por encima del uso normal.',
    idealFor: ['Gastronomía', 'Indumentaria y tiendas', 'Estética y salud', 'Servicios y profesionales', 'Distribuidoras', 'Negocios con muchas consultas'],
    faqs: [
      { q: '¿Va a inventar respuestas?', a: 'No. Responde solo con lo que le cargamos: tus precios, horarios y preguntas frecuentes. Lo probamos con vos antes de activarlo, y si no sabe algo, lo dice en vez de inventar.' },
      { q: '¿Y si alguien quiere hablar con una persona?', a: 'Siempre puede: es tu WhatsApp y podés entrar a cualquier conversación. Con la derivación, además, el bot detecta cuándo pasártela.' },
      { q: '¿Voy a perder el trato personal?', a: 'Al contrario: el bot se ocupa de lo que se repite y vos atendés mejor lo importante.' },
      { q: '¿Qué necesito para tenerlo?', a: 'Una línea de WhatsApp Business. Si hoy usás el WhatsApp común, te acompañamos en la configuración con Meta.' },
    ],
  },
  {
    slug: 'tienda-online',
    icon: 'store',
    mockup: 'tienda',
    images: {
      problem: { src: 'assets/img/ilus/tienda-problema.webp', alt: 'Una vendedora de ropa agobiada, con el celular lleno de mensajes y la ropa sin vender.', w: 393, h: 392 },
      solution: { src: 'assets/img/ilus/tienda-solucion.webp', alt: 'La misma vendedora, tranquila con un café, mientras su tienda online vende sola.', w: 398, h: 351 },
    },
    name: 'Tienda online',
    short: 'Vendé y cobrá online, aunque no estés mirando el celular.',
    seo: {
      title: 'Tienda online propia para tu negocio | Planova Sistemas',
      description:
        'Tu tienda online con carrito, pagos con Mercado Pago y control de stock. El cliente compra y paga solo. Capacitación incluida.',
    },
    hero: {
      title: 'Vendé las 24 horas, aunque no estés mirando el celular.',
      lead:
        'Tu tienda online propia: el cliente elige, paga y elige cómo recibir su compra, sin escribirte. Con pagos online, stock ordenado y capacitación para que la manejes vos.',
    },
    problem: {
      card: {
        title: 'Cerrar una venta te lleva veinte mensajes',
        text: 'Precio, stock, talle, cómo pago: cada compra por Instagram es un ida y vuelta.',
      },
      headline: '¿Vendés por Instagram o WhatsApp y cerrar cada venta te lleva veinte mensajes?',
      pains: [
        { title: '"¿Precio?" "¿Hay stock?" "¿Talle?"', text: 'Cada venta arranca con un interrogatorio, y muchas se quedan a mitad de camino.' },
        { title: 'Cobrar y coordinar es un lío', text: 'Alias, comprobantes, datos de envío: ir y venir con mensajes para cerrar una sola compra.' },
        { title: 'Stock a ojo', text: 'Vendés algo que ya no tenías y te toca pedir disculpas.' },
        { title: 'Comisión en cada venta', text: 'En los marketplaces cada venta paga comisión, y el cliente es de ellos.' },
      ],
    },
    solution: {
      headline: 'Tu tienda online: el cliente compra y paga solo.',
      lead:
        'Un catálogo con carrito, pagos online y control de stock. El cliente compra a cualquier hora y a vos te llega la venta cobrada y ordenada. Y te enseñamos a administrarla.',
      benefits: [
        'Catálogo con carrito y fotos',
        'Pagos online con Mercado Pago',
        'Control de stock: no vendés lo que no tenés',
        'Capacitación incluida para administrarla',
      ],
      features: [
        { icon: 'cart', title: 'Catálogo con carrito', text: 'Productos con fotos, variantes y precios. El cliente arma su compra solo.' },
        { icon: 'card', title: 'Pagos online', text: 'Cobrás con Mercado Pago en el momento, sin pedir comprobantes.' },
        { icon: 'box', title: 'Control de stock', text: 'Cada venta descuenta stock: lo que no hay, no se vende.' },
        { icon: 'pin', title: 'Retiro en el local', text: 'El cliente elige retirar y vos preparás el pedido con tiempo.' },
        { icon: 'grad', title: 'Capacitación incluida', text: 'Te enseñamos a cargar productos, cambiar precios y gestionar las ventas.' },
        { icon: 'truck', title: 'Envíos', optional: true, text: 'Cálculo del costo de envío dentro de la tienda.' },
      ],
    },
    steps: [
      { title: 'Armamos tu tienda', text: 'Con tu marca, tus categorías y tus medios de pago.' },
      { title: 'El cliente compra solo', text: 'Elige, paga online y decide cómo recibir su compra.' },
      { title: 'Te llega la venta cobrada', text: 'Preparás el pedido y listo. Sin ida y vuelta de mensajes.' },
    ],
    includes: [
      'Catálogo con carrito',
      'Pagos online',
      'Control de stock',
      'Retiro en el local',
      'Capacitación para administrar la tienda',
    ],
    addons: [
      'Cálculo de envíos',
      'Carga de productos',
    ],
    maintenanceChanges: 'Hasta 10 cambios de productos o precios por mes',
    thirdParty: 'No incluye el dominio, la logística de los envíos ni las comisiones de los medios de pago.',
    idealFor: ['Indumentaria y calzado', 'Accesorios y regalos', 'Cosmética', 'Deco y bazar', 'Ferreterías', 'Pet shops', 'Productos artesanales'],
    faqs: [
      { q: 'Ya vendo por Instagram, ¿para qué una tienda?', a: 'Seguís vendiendo por ahí: la tienda es el lugar donde el cliente elige, paga y elige la entrega solo. Vos dejás de ir y venir con mensajes para cerrar cada venta.' },
      { q: 'Ya estoy en Mercado Libre', a: 'Está bien para que te encuentren, pero cada venta paga comisión y el cliente es de ellos. En tu tienda el cliente es tuyo y esa comisión no existe.' },
      { q: '¿Y los envíos?', a: 'Siguen igual que hoy: despachás como siempre. Si usás correo, podemos sumar el cálculo del costo de envío en la tienda.' },
      { q: 'No sé cargar productos', a: 'La capacitación viene incluida: te enseñamos a manejarla. Y los cambios chicos entran en el mantenimiento.' },
    ],
  },
  {
    slug: 'pagina-web',
    icon: 'globe',
    mockup: 'web',
    images: {
      problem: { src: 'assets/img/ilus/web-problema.webp', alt: 'Un comerciante confundido, rodeado de las mismas preguntas: horarios, dirección y precios.', w: 441, h: 414 },
      solution: { src: 'assets/img/ilus/web-ilus-solucion.webp', alt: 'El mismo comerciante, orgulloso, mostrando su página web en una tablet.', w: 408, h: 386 },
      showcase: { src: 'assets/img/ilus/web-solucion.webp', alt: 'Una laptop mostrando la página web de una cafetería.', w: 1200, h: 655, photo: true },
    },
    name: 'Página web profesional',
    short: 'Todo tu negocio en un link, con imagen profesional.',
    seo: {
      title: 'Página web profesional para tu negocio | Planova Sistemas',
      description:
        'Tu web propia adaptada al celular, con catálogo, botón de WhatsApp, ubicación y horarios. Preparada para que te encuentren en Google.',
    },
    hero: {
      title: 'Que te encuentren, te conozcan y te escriban.',
      lead:
        'Una web propia, rápida y adaptada al celular, con tus productos o servicios, tus horarios, tu ubicación y un botón para escribirte por WhatsApp. La imagen profesional que tu negocio merece.',
    },
    problem: {
      card: {
        title: 'Solo existís en Instagram',
        text: 'Sin una web propia, cuesta que te encuentren y que confíen en vos la primera vez.',
      },
      headline: '¿Tu negocio solo existe en Instagram y todos te preguntan lo mismo antes de comprar?',
      pains: [
        { title: 'Solo tenés redes', text: 'Instagram está bien para mostrar, pero no es tuyo: si cambia o se cae, perdés todo.' },
        { title: 'Contestás lo mismo todo el día', text: 'Horarios, dirección, precios, qué tenés. Datos que podrían estar a un link de distancia.' },
        { title: 'Clientes que no te encuentran', text: 'Te recomiendan, te buscan, y no aparece nada claro con tu nombre.' },
        { title: 'Imagen poco profesional', text: 'Sin una web, a muchos clientes les cuesta confiar, sobre todo la primera vez.' },
      ],
    },
    solution: {
      headline: 'Tu web profesional: todo tu negocio en un link.',
      lead:
        'Un sitio propio con catálogo o showroom, botón de WhatsApp, ubicación, horarios y redes. Se lo mandás a cualquiera y encuentra todo sin preguntarte. Y queda preparada para que te encuentren en Google.',
      benefits: [
        'Sitio propio adaptado al celular',
        'Catálogo o showroom de productos o servicios',
        'Botón de WhatsApp y formulario de consulta',
        'Ubicación, horarios y redes en un solo lugar',
      ],
      features: [
        { icon: 'phone', title: 'Adaptada al celular', text: 'Se ve perfecta en cualquier pantalla, que es donde la van a mirar tus clientes.' },
        { icon: 'grid', title: 'Catálogo o showroom', text: 'Tus productos o servicios con fotos y descripciones, ordenados por categoría.' },
        { icon: 'whatsapp', title: 'Consultas por WhatsApp', text: 'Botón directo a tu WhatsApp y formulario de consulta: el cliente te escribe en un toque.' },
        { icon: 'pin', title: 'Ubicación, horarios y redes', text: 'Todo lo que te preguntan, visible de entrada.' },
        { icon: 'search', title: 'Preparada para Google', text: 'Estructura y velocidad pensadas para que te puedan encontrar.' },
        { icon: 'globe', title: 'Dominio propio', optional: true, text: 'Tu dirección con tu nombre, como tunegocio.com.ar, con la renovación anual incluida en el mantenimiento.' },
      ],
    },
    steps: [
      { title: 'Nos contás de tu negocio', text: 'Con lo que nos contás armamos los textos. Si no tenés fotos, arrancamos con las que haya.' },
      { title: 'Diseñamos tu web', text: 'Con tu marca, tus colores y tus productos o servicios.' },
      { title: 'La publicamos', text: 'Lista para compartir por WhatsApp, Instagram y Google Maps.' },
    ],
    includes: [
      'Sitio propio adaptado al celular',
      'Catálogo o showroom de productos o servicios',
      'Botón de WhatsApp y formulario de consulta',
      'Ubicación, horarios y redes',
    ],
    addons: [
      'Catálogo extendido',
      'Dominio propio',
      'Carga de productos',
    ],
    maintenanceChanges: 'Hasta 3 cambios de textos, fotos o precios por mes',
    thirdParty: 'No incluye el dominio, salvo que sumes el agregado de dominio propio.',
    idealFor: ['Comercios de barrio', 'Profesionales', 'Servicios', 'Gastronomía', 'Showrooms', 'Emprendimientos'],
    faqs: [
      { q: 'Ya tengo Instagram, ¿para qué una web?', a: 'Instagram está bien para mostrar, pero no es tuyo. La web es tu lugar: ordenada, con precios, horarios y ubicación, y preparada para que te encuentren en Google.' },
      { q: '¿Para qué una web si nadie entra?', a: 'No es para que entren solos: es para que, cuando alguien te recomienda o te busca, encuentre todo en un link. Se lo mandás y te ahorrás contestar lo mismo mil veces.' },
      { q: 'No tengo tiempo de armar textos ni fotos', a: 'Armamos todo con lo que nos contás. Si no tenés fotos, empezamos con las que haya y las vamos sumando.' },
      { q: '¿Quién me la mantiene?', a: 'Nosotros. Los cambios de textos, fotos y precios entran en el mantenimiento: nos escribís por WhatsApp y lo hacemos.' },
    ],
  },
  {
    slug: 'sistemas-a-medida',
    icon: 'puzzle',
    mockup: 'medida',
    images: {
      problem: { src: 'assets/img/ilus/medida-problema.webp', alt: 'Un comerciante desbordado entre cuadernos, planillas y papeles.', w: 408, h: 392 },
      solution: { src: 'assets/img/ilus/medida-solucion.webp', alt: 'El mismo comerciante, tranquilo, frente a su sistema a medida en la computadora.', w: 415, h: 365 },
    },
    name: 'Sistemas a medida',
    short: 'Stock, caja, seguimiento, clientes: armado para cómo trabajás.',
    seo: {
      title: 'Sistemas a medida para comercios | Planova Sistemas',
      description:
        'Gestión de stock, caja, seguimiento de pedidos y clientes, hecha a la medida de tu negocio. Te lo cotizamos por escrito antes de empezar.',
    },
    hero: {
      title: 'Si tu negocio funciona distinto, tu sistema también.',
      lead:
        'Cuando ninguna herramienta se adapta a cómo trabajás, la armamos para vos: stock, caja, seguimiento de pedidos, clientes o tableros de trabajo. Simple de usar y pensado para tu día a día.',
    },
    problem: {
      card: {
        title: 'Todo en cuadernos y planillas',
        text: 'Stock, caja y clientes desparramados, y ningún número claro para decidir.',
      },
      headline: '¿Llevás el negocio entre cuadernos, planillas y mensajes, y nada se habla con nada?',
      pains: [
        { title: 'Todo en papel o en planillas', text: 'Stock, caja, clientes y pedidos en lugares distintos. Encontrar un dato es una búsqueda del tesoro.' },
        { title: 'Programas que no se adaptan', text: 'Probaste sistemas enlatados y terminás trabajando como quiere el programa, no como querés vos.' },
        { title: 'Tareas repetidas a mano', text: 'Avisarle a cada cliente, pasar datos de un lado a otro, armar el mismo reporte cada semana.' },
        { title: 'Decisiones sin números', text: 'Sin información ordenada no sabés qué se vende más, qué falta ni qué te deja más plata.' },
      ],
    },
    solution: {
      headline: 'Un sistema hecho a la medida de cómo trabajás.',
      lead:
        'Primero entendemos tu proceso con tus palabras. Después lo convertimos en un sistema simple, que se usa desde el celular o la compu, y te lo cotizamos por escrito antes de empezar.',
      benefits: [
        'Pensado para tu forma de trabajar',
        'Stock, caja, pedidos, clientes o lo que necesites',
        'Avisos automáticos por WhatsApp',
        'Cotización por escrito antes de empezar',
      ],
      features: [
        { icon: 'box', title: 'Stock y caja', text: 'Inventario, ventas del día y cierres de caja, ordenados en un solo lugar.' },
        { icon: 'kanban', title: 'Seguimiento de pedidos', text: 'Un tablero con el estado de cada pedido y avisos automáticos al cliente por WhatsApp.' },
        { icon: 'heart', title: 'Clientes y fidelización', text: 'Tu base de clientes y campañas para que vuelvan los que dejaron de comprar.' },
        { icon: 'layers', title: 'Tableros de trabajo', text: 'Tareas, proyectos y equipos organizados en columnas.' },
        { icon: 'chart', title: 'Reportes y métricas', text: 'Los números de tu negocio claros, sin armar planillas.' },
        { icon: 'plug', title: 'Sobre lo que ya usás', text: 'Muchas veces podemos sumar funciones a tu sistema actual en vez de reemplazarlo.' },
      ],
    },
    steps: [
      { title: 'Entendemos tu proceso', text: 'Nos contás qué hacés hoy, cuánto te lleva y qué se pierde en el camino.' },
      { title: 'Te proponemos una solución', text: 'Por escrito: qué incluye, qué no y cuánto tarda.' },
      { title: 'Lo construimos y lo dejamos andando', text: 'Con puesta en marcha, mantenimiento y acompañamiento.' },
    ],
    includes: [],
    addons: [],
    maintenanceChanges: 'Cambios mensuales según lo que acordemos en la propuesta',
    thirdParty: '',
    idealFor: ['Distribuidoras', 'Almacenes y autoservicios', 'Gastronomía con varios locales', 'Talleres y servicios', 'Equipos de trabajo'],
    faqs: [
      { q: '¿Pueden hacerlo a medida?', a: 'Sí, para eso te preguntamos primero. Te lo cotizamos por escrito antes de empezar, así sabés qué incluye y qué no.' },
      { q: '¿Cuánto tarda?', a: 'Primero entendemos bien qué necesitás, y ahí te decimos los tiempos con honestidad. En la propuesta van los días de cada etapa.' },
      { q: '¿Tengo que dejar el sistema que ya uso?', a: 'No necesariamente. Muchas veces podemos sumar funciones sobre lo que ya usás, como avisos automáticos por WhatsApp.' },
      { q: 'Es mucho para mi negocio', a: 'Podemos arrancar con una parte simple y sumar más cuando veas que te sirve.' },
    ],
  },
];

// "Why your own system" comparison on the home page.
export const comparison = {
  title: '¿Por qué un sistema propio?',
  columns: ['A mano (cuaderno y WhatsApp)', 'Apps y marketplaces', 'Con Planova'],
  rows: [
    { label: 'Sin comisión por venta', values: ['Sí', 'No, cobran en cada venta', 'Sí'] },
    { label: 'El cliente es tuyo', values: ['Sí', 'No', 'Sí'] },
    { label: 'Con tu marca y tu diseño', values: ['No', 'No', 'Sí'] },
    { label: 'Pedidos y ventas ordenados', values: ['No', 'Sí', 'Sí'] },
    { label: 'Atiende fuera de horario', values: ['No', 'Sí', 'Sí'] },
    { label: 'Hecho a tu medida', values: ['No', 'No', 'Sí'] },
  ],
};

// Illustrations: images.problem / images.solution / images.extra are optional ({ src, alt, w, h, photo? }).
// Paths are relative to the site root; the generator adds "../" on solution pages.

// Home "Rubros" tiles: each links to its best-fit solution page (field added for the generator).
export const rubros = [
  { name: 'Rotiserías y restaurantes', icon: 'utensils', slug: 'pedidos-online' },
  { name: 'Cafeterías y panaderías', icon: 'coffee', slug: 'pedidos-online' },
  { name: 'Almacenes y autoservicios', icon: 'cart', slug: 'sistemas-a-medida' },
  { name: 'Kioscos', icon: 'store', slug: 'pagina-web' },
  { name: 'Ferreterías y corralones', icon: 'hammer', slug: 'tienda-online' },
  { name: 'Indumentaria y calzado', icon: 'shirt', slug: 'tienda-online' },
  { name: 'Barberías y peluquerías', icon: 'scissors', slug: 'turnos-online' },
  { name: 'Estética y uñas', icon: 'sparkles', slug: 'turnos-online' },
  { name: 'Gimnasios y estudios', icon: 'dumbbell', slug: 'turnos-online' },
  { name: 'Veterinarias y pet shops', icon: 'paw', slug: 'turnos-online' },
  { name: 'Consultorios', icon: 'stethoscope', slug: 'turnos-online' },
  { name: 'Distribuidoras', icon: 'truck', slug: 'pedidos-online' },
];
