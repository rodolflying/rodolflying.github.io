/**
 * Privacy policy, Spanish and English. Plain data so the page stays a thin renderer.
 * When a provider, the data asked for or a retention period changes, update `updated` too.
 */
export const PRIVACY_EMAIL = 'rodolfo.antonio.sep@gmail.com';

interface Section {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

interface Policy {
  title: string;
  subtitle: string;
  updated: string;
  sections: Section[];
}

export const PRIVACY: Record<'es' | 'en', Policy> = {
  es: {
    title: 'Política de privacidad',
    subtitle: 'Qué datos recibimos en este sitio, para qué los usamos y cómo puedes pedir que los corrijamos o borremos.',
    updated: 'Última actualización: 29 de noviembre de 2026',
    sections: [
      {
        title: 'Quién es responsable de tus datos',
        paragraphs: [
          `Star Apps SpA, RUT 77.373.407-0, Chile. Para cualquier consulta sobre tus datos personales escríbenos a ${PRIVACY_EMAIL} con el asunto «Datos personales».`,
          'Tratamos tus datos según la Ley N° 19.628 sobre protección de la vida privada y, desde su entrada en vigencia, la Ley N° 21.719 que la modifica.',
        ],
      },
      {
        title: 'Qué datos recibimos',
        items: [
          'Si nos escribes por el formulario de contacto: tu nombre, tu correo, el asunto, tu mensaje y la fecha y hora del envío. Te pedimos no incluir claves ni datos sensibles.',
          'Si nos escribes por correo o WhatsApp: lo que nos envíes por ese canal.',
          'Solo si aceptas la medición en el aviso de cookies: las páginas que visitas, los clics, hasta dónde bajas en cada página, el tipo de navegador y dispositivo, el país aproximado y una grabación de tu visita. En las grabaciones, lo que escribes en los campos queda oculto.',
        ],
      },
      {
        title: 'Para qué los usamos',
        items: [
          'Responder tu consulta, coordinar el diagnóstico gratuito y enviarte la propuesta que pidas. La base es tu solicitud y tu consentimiento al marcar la casilla del formulario.',
          'Entender cómo se usa el sitio para mejorarlo, solo si aceptaste la medición. Puedes retirar ese consentimiento cuando quieras.',
          'No vendemos ni cedemos tus datos, no te enviamos publicidad que no pediste y no tomamos decisiones automatizadas sobre ti.',
        ],
      },
      {
        title: 'Con quién los compartimos',
        paragraphs: ['Usamos proveedores que tratan los datos por encargo nuestro, con obligaciones de confidencialidad y seguridad. Tienen sus servidores fuera de Chile, principalmente en Estados Unidos:'],
        items: [
          'Vercel Inc.: recibe el formulario de contacto.',
          'Supabase Inc.: guarda los mensajes del formulario.',
          'Resend Inc.: envía el aviso interno y el correo de confirmación.',
          'Google LLC (Gmail): recibe los correos.',
          'GitHub Inc.: aloja este sitio.',
          'PostHog Inc.: mide el uso del sitio, solo si lo aceptaste.',
        ],
      },
      {
        title: 'Cookies y almacenamiento en tu navegador',
        items: [
          'Necesarios: guardamos en tu navegador tu elección del aviso de cookies y el estilo de ilustraciones que prefieres. No te identifican.',
          'Medición (PostHog): solo si aceptas. Guarda un identificador al azar para reconocer tu visita, por hasta un año. Si rechazas, no se carga.',
          'Puedes cambiar tu elección en cualquier momento con «Preferencias de cookies», al pie de cada página.',
        ],
      },
      {
        title: 'Cuánto tiempo los guardamos',
        items: [
          'Mensajes del formulario: hasta 12 meses desde el último contacto, salvo que empecemos a trabajar juntos; en ese caso, mientras dure el servicio y los plazos que exija la ley.',
          'Datos de medición: como máximo 12 meses.',
          'Cumplido el plazo, los borramos o los dejamos anónimos.',
        ],
      },
      {
        title: 'Tus derechos',
        paragraphs: [
          'Puedes pedir gratis acceder a tus datos, corregirlos, borrarlos, oponerte a su uso, recibirlos en un formato que puedas llevarte, bloquearlos mientras revisamos una solicitud o retirar tu consentimiento.',
          `Escríbenos a ${PRIVACY_EMAIL} indicando tu nombre y qué necesitas. Podemos pedirte una verificación razonable de identidad. Te respondemos en un máximo de 30 días corridos. Si no quedas conforme, puedes reclamar ante la Agencia de Protección de Datos Personales cuando entre en funciones.`,
        ],
      },
      {
        title: 'Seguridad',
        paragraphs: ['El sitio y el formulario usan conexiones cifradas (HTTPS), la base de datos solo acepta escrituras desde el formulario y el acceso a los mensajes está restringido a nuestro equipo.'],
      },
      {
        title: 'Cambios a esta política',
        paragraphs: ['Si cambian los datos que pedimos, los proveedores o los plazos, actualizamos esta página y su fecha.'],
      },
    ],
  },
  en: {
    title: 'Privacy policy',
    subtitle: 'What data this site receives, what we use it for and how you can ask us to correct or delete it.',
    updated: 'Last updated: November 29, 2026',
    sections: [
      {
        title: 'Who is responsible for your data',
        paragraphs: [
          `Star Apps SpA, tax ID (RUT) 77.373.407-0, Chile. For any question about your personal data, write to ${PRIVACY_EMAIL} with the subject "Personal data".`,
          'We process your data under Chilean Law 19.628 on the protection of private life and, once in force, Law 21.719, which amends it.',
        ],
      },
      {
        title: 'What data we receive',
        items: [
          'If you write through the contact form: your name, email, subject, message and the date and time it was sent. Please do not include passwords or sensitive data.',
          'If you write by email or WhatsApp: whatever you send us there.',
          'Only if you accept measurement in the cookie notice: the pages you visit, clicks, how far you scroll, your browser and device type, your approximate country and a recording of your visit. Recordings hide whatever you type in form fields.',
        ],
      },
      {
        title: 'What we use it for',
        items: [
          'To answer your enquiry, arrange the free diagnosis and send you the proposal you ask for. The basis is your request and your consent when you tick the form checkbox.',
          'To understand how the site is used and improve it, only if you accepted measurement. You can withdraw that consent at any time.',
          'We do not sell or share your data, we do not send you advertising you did not ask for, and we make no automated decisions about you.',
        ],
      },
      {
        title: 'Who we share it with',
        paragraphs: ['We use providers that process data on our behalf, under confidentiality and security obligations. Their servers are outside Chile, mainly in the United States:'],
        items: [
          'Vercel Inc.: receives the contact form.',
          'Supabase Inc.: stores the form messages.',
          'Resend Inc.: sends the internal notice and the confirmation email.',
          'Google LLC (Gmail): receives the emails.',
          'GitHub Inc.: hosts this site.',
          'PostHog Inc.: measures site usage, only if you accepted it.',
        ],
      },
      {
        title: 'Cookies and browser storage',
        items: [
          'Necessary: your browser keeps your cookie-notice choice and your preferred illustration style. They do not identify you.',
          'Measurement (PostHog): only if you accept. It stores a random identifier to recognise your visit, for up to one year. If you reject it, it does not load.',
          'You can change your choice at any time with "Cookie preferences" at the bottom of every page.',
        ],
      },
      {
        title: 'How long we keep it',
        items: [
          'Form messages: up to 12 months after the last contact, unless we start working together; then for as long as the service lasts plus any period the law requires.',
          'Measurement data: 12 months at most.',
          'After that, we delete it or make it anonymous.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'You can ask, free of charge, to access your data, correct it, delete it, object to its use, receive it in a portable format, block it while we review a request, or withdraw your consent.',
          `Write to ${PRIVACY_EMAIL} with your name and what you need. We may ask for reasonable proof of identity. We answer within 30 calendar days. If you are not satisfied, you can complain to Chile's Personal Data Protection Agency once it is operating.`,
        ],
      },
      {
        title: 'Security',
        paragraphs: ['The site and the form use encrypted connections (HTTPS), the database only accepts writes from the form, and access to messages is restricted to our team.'],
      },
      {
        title: 'Changes to this policy',
        paragraphs: ['If the data we ask for, our providers or the retention periods change, we update this page and its date.'],
      },
    ],
  },
};
