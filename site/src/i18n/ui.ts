// Bilingual content dictionary for JPJ Fix.
// Single source of copy — components read ui[lang] so markup lives in one place.
// Spanish is the default (Puerto Rico is Spanish-first); English serves the US mainland.

export const defaultLang = 'es';
export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];

export const ui: Record<string, any> = {
  en: {
    meta: {
      title: 'JPJ Fix — Custom Cabinetry & Carpentry in Puerto Rico',
      description:
        'Custom cabinetry, closets, kitchens and carpentry, designed and built by hand in Puerto Rico. Serving Puerto Rico and the U.S. mainland.',
    },
    nav: {
      services: 'Services',
      work: 'Our Work',
      process: 'How it works',
      about: 'About',
      contact: 'Contact',
      book: 'Book a consult',
    },
    hero: {
      eyebrow: 'Custom cabinetry · Puerto Rico & U.S. mainland',
      h1: 'Custom cabinetry & carpentry, crafted to last',
      lead: 'Designed with you and built by hand in Puerto Rico — closets, kitchens, media walls and built-ins. We also take on larger projects across the U.S. mainland.',
      cta: 'Start your project →',
      heroTag: 'Hero photo · signature kitchen or closet',
    },
    trust: {
      google: 'on Google',
      licensed: 'Licensed & insured',
      nkba: 'NKBA member',
      guarantee: '10-year guarantee',
      serving: 'Serving PR & the U.S. mainland',
    },
    services: {
      eyebrow: 'What we make',
      h2: 'One workshop, every room',
      lead: 'Designed, built and installed by us — never outsourced, never flat-packed.',
      more: 'View details →',
      items: [
        { title: 'Custom Closets', desc: 'Walk-in and reach-in closets fitted to the inch.' },
        { title: 'Built-in Media Walls', desc: 'TV walls and shelving made for your room.' },
        { title: 'Home Offices & Studies', desc: 'Desks and storage designed around how you work.' },
        { title: 'Kitchens', desc: 'Custom cabinetry, from Shaker to contemporary.' },
        { title: 'Bathroom Vanities', desc: 'Moisture-tolerant vanities that feel like furniture.' },
        { title: 'Custom Storage & Millwork', desc: 'Clever storage that makes awkward spaces useful.' },
      ],
    },
    work: {
      eyebrow: 'Recent work',
      h2: "A few we're proud of",
      projects: [
        { title: 'Walnut Walk-in Closet', loc: 'Condado, San Juan', tags: ['Closet', 'Walnut', 'Walk-in'], photoTag: 'Project photo · walnut closet' },
        { title: 'Oak Media Wall', loc: 'Dorado', tags: ['Media', 'Oak', 'Built-in'], photoTag: 'Project photo · oak media wall' },
        { title: 'Hand-painted Kitchen', loc: 'Guaynabo', tags: ['Kitchen', 'Hand-painted'], photoTag: 'Project photo · hand-painted kitchen' },
      ],
    },
    why: {
      eyebrow: 'Why JPJ Fix',
      h2: 'Made properly, by people who care',
      items: [
        { h: 'Designed & built in-house', p: 'One team from first sketch to final install.' },
        { h: 'Built to last', p: 'Solid timber and real joinery.' },
        { h: 'Local & personal', p: 'You deal with the maker, not a call center.' },
        { h: 'Guaranteed', p: 'Backed by our 10-year guarantee.' },
      ],
    },
    process: {
      eyebrow: 'How it works',
      h2: 'From idea to installed in five steps',
      steps: [
        { h: 'Consultation', p: 'A free visit to measure and understand your brief.' },
        { h: 'Design & quote', p: 'Drawings, materials and a clear fixed price.' },
        { h: 'Build', p: 'Hand-built in our workshop.' },
        { h: 'Install', p: 'Clean, careful fitting by our team.' },
        { h: 'Aftercare', p: 'A 10-year guarantee, a call away.' },
      ],
    },
    quotes: [
      { quote: '"They turned a useless corner into the best storage in the house. Faultless from design to install."', who: '— Sarah & Tom, Dorado · Media wall' },
      { quote: '"The craftsmanship is on another level. People always ask who made our closets."', who: '— Priya M., Condado · Walk-in closet' },
    ],
    maker: {
      eyebrow: 'The maker',
      h2: "Hello, I'm the J in JPJ Fix",
      p1: "I've spent years learning to make furniture the right way — by hand, in solid wood, with joints built to last.",
      p2: 'Commission a piece and you work directly with me, from first sketch to final install — here in Puerto Rico, or on the mainland for larger jobs.',
      btn: 'Meet the workshop →',
      photoTag: 'Portrait · the maker at the bench',
    },
    pricing: {
      eyebrow: 'Transparent pricing',
      h2: 'Custom closets from around $4,500',
      lead: "Every project is bespoke, but we'll never leave you guessing. Tell us about your space and we'll send a realistic estimate within a day.",
      btn: 'Get a quick estimate →',
    },
    cta: {
      eyebrow: "Let's begin",
      h2: 'Book a free design consultation',
      lead: "No pressure, no obligation — just a conversation about what's possible in your home.",
      btn: 'Book my consultation →',
    },
    footer: {
      tagline: 'Custom cabinetry & carpentry, built by hand in Puerto Rico — serving PR and the U.S. mainland.',
      servicesH: 'Services',
      areasH: 'Areas served',
      contactH: 'Get in touch',
      whatsapp: 'WhatsApp us',
      joinPh: 'Email for our journal',
      join: 'Join',
      areas: ['San Juan', 'Dorado', 'Guaynabo', 'Bayamón & Ponce', 'U.S. mainland (larger projects)'],
      copyright: '© 2026 JPJ Fix',
      legal: 'Privacy · Terms',
    },
  },

  es: {
    meta: {
      title: 'JPJ Fix — Ebanistería y carpintería a la medida en Puerto Rico',
      description:
        'Ebanistería, clósets, cocinas y carpintería a la medida, diseñados y hechos a mano en Puerto Rico. Servimos Puerto Rico y EE. UU.',
    },
    nav: {
      services: 'Servicios',
      work: 'Proyectos',
      process: 'Proceso',
      about: 'Nosotros',
      contact: 'Contacto',
      book: 'Agenda una cita',
    },
    hero: {
      eyebrow: 'Ebanistería a la medida · Puerto Rico y EE. UU.',
      h1: 'Ebanistería y carpintería a la medida, hecha para durar',
      lead: 'Diseñada contigo y hecha a mano en Puerto Rico — clósets, cocinas, centros de entretenimiento y muebles empotrados. También realizamos proyectos grandes en EE. UU.',
      cta: 'Comienza tu proyecto →',
      heroTag: 'Foto principal · cocina o clóset insignia',
    },
    trust: {
      google: 'en Google',
      licensed: 'Licenciados y asegurados',
      nkba: 'Miembro NKBA',
      guarantee: 'Garantía de 10 años',
      serving: 'Servimos PR y EE. UU.',
    },
    services: {
      eyebrow: 'Lo que hacemos',
      h2: 'Un taller, todos los espacios',
      lead: 'Diseñado, fabricado e instalado por nosotros — nunca subcontratado.',
      more: 'Ver más →',
      items: [
        { title: 'Clósets a la medida', desc: 'Walk-in y empotrados, ajustados al detalle.' },
        { title: 'Centros de entretenimiento', desc: 'Paredes de TV y repisas hechas a tu espacio.' },
        { title: 'Oficinas en casa', desc: 'Escritorios y almacenaje diseñados a tu manera de trabajar.' },
        { title: 'Cocinas', desc: 'Gabinetes a la medida, de Shaker a contemporáneo.' },
        { title: 'Vanidades de baño', desc: 'Vanidades resistentes a la humedad que parecen muebles.' },
        { title: 'Almacenaje y ebanistería', desc: 'Almacenaje que aprovecha cada rincón.' },
      ],
    },
    work: {
      eyebrow: 'Proyectos recientes',
      h2: 'Algunos que nos enorgullecen',
      projects: [
        { title: 'Clóset walk-in en nogal', loc: 'Condado, San Juan', tags: ['Clóset', 'Nogal', 'Walk-in'], photoTag: 'Foto · clóset en nogal' },
        { title: 'Centro de entretenimiento en roble', loc: 'Dorado', tags: ['TV', 'Roble', 'Empotrado'], photoTag: 'Foto · centro de entretenimiento' },
        { title: 'Cocina pintada a mano', loc: 'Guaynabo', tags: ['Cocina', 'Pintada'], photoTag: 'Foto · cocina pintada a mano' },
      ],
    },
    why: {
      eyebrow: 'Por qué JPJ Fix',
      h2: 'Hecho bien, por gente que se preocupa',
      items: [
        { h: 'Diseñado y fabricado por nosotros', p: 'Un solo equipo, del boceto a la instalación.' },
        { h: 'Hecho para durar', p: 'Madera sólida y ensamblaje real.' },
        { h: 'Local y personal', p: 'Tratas con el ebanista, no con un call center.' },
        { h: 'Garantizado', p: 'Respaldado por 10 años de garantía.' },
      ],
    },
    process: {
      eyebrow: 'Cómo trabajamos',
      h2: 'De la idea a la instalación en cinco pasos',
      steps: [
        { h: 'Consulta', p: 'Visita gratis para medir y entender tu idea.' },
        { h: 'Diseño y cotización', p: 'Planos, materiales y un precio fijo claro.' },
        { h: 'Fabricación', p: 'Hecho a mano en nuestro taller.' },
        { h: 'Instalación', p: 'Instalación limpia y cuidadosa por nuestro equipo.' },
        { h: 'Servicio', p: 'Garantía de 10 años, a una llamada.' },
      ],
    },
    quotes: [
      { quote: '«Convirtieron una esquina inútil en el mejor almacenaje de la casa. Impecable de principio a fin.»', who: '— Sarah & Tom, Dorado · Centro de entretenimiento' },
      { quote: '«La calidad del trabajo es de otro nivel. Siempre nos preguntan quién hizo los clósets.»', who: '— Priya M., Condado · Clóset walk-in' },
    ],
    maker: {
      eyebrow: 'El ebanista',
      h2: 'Hola, soy la J de JPJ Fix',
      p1: 'Llevo años haciendo muebles como se debe — a mano, en madera sólida, con ensambles construidos para durar.',
      p2: 'Al encargar una pieza trabajas directamente conmigo, del boceto a la instalación — en Puerto Rico, o en EE. UU. para proyectos grandes.',
      btn: 'Conoce el taller →',
      photoTag: 'Retrato · el ebanista en el taller',
    },
    pricing: {
      eyebrow: 'Precios claros',
      h2: 'Clósets a la medida desde $4,500',
      lead: 'Cada proyecto es a la medida, pero nunca te dejamos adivinando. Cuéntanos de tu espacio y te enviamos un estimado realista en un día.',
      btn: 'Pide un estimado →',
    },
    cta: {
      eyebrow: 'Empecemos',
      h2: 'Agenda una consulta de diseño gratis',
      lead: 'Sin compromiso — solo una conversación sobre lo que es posible en tu hogar.',
      btn: 'Agenda mi cita →',
    },
    footer: {
      tagline: 'Ebanistería y carpintería a la medida, hecha a mano en Puerto Rico — para PR y EE. UU.',
      servicesH: 'Servicios',
      areasH: 'Dónde servimos',
      contactH: 'Contáctanos',
      whatsapp: 'Escríbenos por WhatsApp',
      joinPh: 'Tu correo',
      join: 'Únete',
      areas: ['San Juan', 'Dorado', 'Guaynabo', 'Bayamón y Ponce', 'EE. UU. (proyectos grandes)'],
      copyright: '© 2026 JPJ Fix',
      legal: 'Privacidad · Términos',
    },
  },
};
