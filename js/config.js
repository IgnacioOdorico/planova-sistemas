/**
 * Planova Sistemas - site configuration.
 *
 * This is the ONLY file the owner needs to edit to update contact data,
 * social links, the Founders program and testimonials.
 * It is loaded with a plain <script> tag (no modules), so it also works
 * when index.html is opened directly from disk (file://).
 */
window.PLANOVA_CONFIG = {
  // Main WhatsApp number in international format, digits only.
  // Argentina: 54 + 9 + area code (no leading 0) + number (no 15).
  // Used by every [data-wa] button and the floating button.
  whatsapp: '5492613014463',

  // Message used by every WhatsApp button that has no specific message.
  whatsappDefaultMessage: 'Hola Planova! Quiero consultar por un sistema para mi comercio.',

  // Public contact email.
  email: 'planovasistemas86@gmail.com',

  // Social profile URLs (full https:// links).
  // Leave a value empty ('') and that link disappears from the page.
  social: {
    instagram: 'https://www.instagram.com/planova_sistemas/',
    facebook: '',
    tiktok: 'https://www.tiktok.com/@planova_sistemas',
    linkedin: '',
  },

  // Team members listed in the contact section ("O escribinos directo").
  // Entry shape: { name, whatsapp (digits only), display (human-readable number),
  //   link?: { label, url } } - the optional link is shown as a small text link.
  // Keep the array EMPTY to hide the whole block.
  team: [
    {
      name: 'Ignacio',
      whatsapp: '5492613014463',
      display: '+54 9 261 301-4463',
      link: { label: 'Ver portfolio', url: 'https://ignacioodorico.github.io/portafolio-ignacio-odorico/pag1-intro/index.html' },
    },
    { name: 'Candela', whatsapp: '5492664745296', display: '+54 9 2664 74-5296' },
  ],

  // Text shown next to the contact details.
  locationText: 'Atendemos comercios de todo el país, de forma online.',

  // Founders program.
  // enabled: false hides the section, the top announcement bar and every link to it.
  // slots: number of places shown in the copy.
  // TODO: review the benefits - only promise what you can deliver.
  founders: {
    enabled: true,
    slots: 10,
    benefits: [
      'Condiciones especiales de lanzamiento',
      'Primer mes de mantenimiento sin cargo',
      'Prioridad en nuevas funciones',
    ],
    // Shown under the benefits list. Leave empty ('') to hide it.
    condition: 'A cambio, solo te pedimos que nos cuentes tu experiencia.',
  },

  // Testimonials: keep this array EMPTY until you have real, authorised ones.
  // While it is empty the whole section stays hidden.
  // Entry shape: { quote, name, business, rubro, avatar? }
  // avatar is an optional image path/URL; initials are used when missing.
  testimonials: [],
};
