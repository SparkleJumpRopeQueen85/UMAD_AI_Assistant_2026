export type Lang = 'es' | 'en'

export const dictionary = {
  es: {
    nav: {
      about: 'Nosotros',
      programs: 'Oferta académica',
      admissions: 'Admisiones',
      assistant: 'Asistente IA',
      openChat: 'Abrir asistente',
    },
    hero: {
      badge: 'Asistente con Inteligencia Artificial',
      title: 'El asistente inteligente de la Universidad Madero',
      subtitle:
        'Resuelve tus dudas sobre admisiones, oferta académica, becas, trámites y vida universitaria al instante. Disponible 24/7, en español e inglés.',
      ctaPrimary: 'Hablar con UMAD AI',
      ctaSecondary: 'Conocer la universidad',
      stat1: 'Respuestas al instante',
      stat1label: 'sin esperas',
      stat2: 'Disponible',
      stat2label: 'todos los días',
      stat3: 'Bilingüe',
      stat3label: 'español e inglés',
    },
    features: {
      title: 'Una sola conversación para todo lo que necesitas',
      subtitle:
        'UMAD AI está entrenado con información institucional verificada para darte respuestas confiables.',
      items: [
        {
          title: 'Admisiones y trámites',
          desc: 'Fechas de convocatoria, requisitos, fichas de registro y proceso de inscripción paso a paso.',
        },
        {
          title: 'Oferta académica',
          desc: 'Licenciaturas, posgrados y planes de estudio con perfiles de egreso y campo laboral.',
        },
        {
          title: 'Becas y financiamiento',
          desc: 'Tipos de beca, porcentajes, requisitos y cómo aplicar para apoyo económico.',
        },
        {
          title: 'Servicios al estudiante',
          desc: 'Biblioteca, deportes, tutorías, movilidad internacional y bolsa de trabajo.',
        },
        {
          title: 'Vida universitaria',
          desc: 'Calendario, eventos, actividades culturales y comunidad estudiantil.',
        },
        {
          title: 'Atención bilingüe',
          desc: 'Pregunta en español o inglés y recibe respuestas claras en tu idioma.',
        },
      ],
    },
    chat: {
      heading: 'Pruébalo ahora',
      title: 'Conversa con UMAD AI',
      subtitle:
        'Escribe tu pregunta sobre la Universidad Madero y obtén una respuesta basada en información oficial.',
      placeholder: 'Escribe tu pregunta… p. ej. ¿Qué licenciaturas ofrece la UMAD?',
      send: 'Enviar',
      thinking: 'Pensando…',
      disclaimer:
        'UMAD AI puede cometer errores. Verifica la información importante con la universidad.',
      emptyTitle: '¿En qué puedo ayudarte hoy?',
      emptySubtitle: 'Elige una pregunta frecuente o escribe la tuya.',
      suggestions: [
        '¿Cuáles son los requisitos de admisión?',
        '¿Qué licenciaturas ofrece la UMAD?',
        '¿Cómo solicito una beca?',
        '¿Cuándo abren las inscripciones?',
      ],
      newChat: 'Nueva conversación',
      error: 'Ocurrió un error. Intenta de nuevo.',
    },
    faq: {
      title: 'Preguntas frecuentes',
      items: [
        {
          q: '¿Qué es UMAD AI?',
          a: 'Es el asistente virtual de la Universidad Madero, basado en inteligencia artificial, que responde preguntas usando información institucional verificada.',
        },
        {
          q: '¿La información es oficial?',
          a: 'UMAD AI se basa en una base de conocimiento institucional. Para trámites formales siempre confirma con las áreas correspondientes de la universidad.',
        },
        {
          q: '¿Tiene costo?',
          a: 'No. UMAD AI es un servicio gratuito para aspirantes, estudiantes y comunidad de la Universidad Madero.',
        },
        {
          q: '¿En qué idiomas responde?',
          a: 'En español e inglés. Puedes cambiar el idioma de la interfaz y escribir en cualquiera de los dos.',
        },
      ],
    },
    footer: {
      tagline: 'Inteligencia artificial al servicio de la comunidad universitaria.',
      product: 'Producto',
      resources: 'Recursos',
      institution: 'Institución',
      rights: 'Todos los derechos reservados.',
      builtWith: 'Demostración construida por Samantha.',
    },
  },
  en: {
    nav: {
      about: 'About',
      programs: 'Programs',
      admissions: 'Admissions',
      assistant: 'AI Assistant',
      openChat: 'Open assistant',
    },
    hero: {
      badge: 'AI-Powered Assistant',
      title: 'The intelligent assistant for Universidad Madero',
      subtitle:
        'Get instant answers about admissions, programs, scholarships, paperwork and campus life. Available 24/7, in Spanish and English.',
      ctaPrimary: 'Chat with UMAD AI',
      ctaSecondary: 'Explore the university',
      stat1: 'Instant answers',
      stat1label: 'no waiting',
      stat2: 'Available',
      stat2label: 'every day',
      stat3: 'Bilingual',
      stat3label: 'Spanish & English',
    },
    features: {
      title: 'One conversation for everything you need',
      subtitle:
        'UMAD AI is grounded in verified institutional information to give you reliable answers.',
      items: [
        {
          title: 'Admissions & paperwork',
          desc: 'Application dates, requirements, registration forms and the step-by-step enrollment process.',
        },
        {
          title: 'Academic programs',
          desc: 'Undergraduate and graduate degrees with curricula, graduate profiles and career paths.',
        },
        {
          title: 'Scholarships & aid',
          desc: 'Scholarship types, percentages, requirements and how to apply for financial support.',
        },
        {
          title: 'Student services',
          desc: 'Library, sports, tutoring, international mobility and job placement.',
        },
        {
          title: 'Campus life',
          desc: 'Calendar, events, cultural activities and the student community.',
        },
        {
          title: 'Bilingual support',
          desc: 'Ask in Spanish or English and get clear answers in your language.',
        },
      ],
    },
    chat: {
      heading: 'Try it now',
      title: 'Chat with UMAD AI',
      subtitle:
        'Type your question about Universidad Madero and get an answer based on official information.',
      placeholder: 'Type your question… e.g. What degrees does UMAD offer?',
      send: 'Send',
      thinking: 'Thinking…',
      disclaimer:
        'UMAD AI can make mistakes. Verify important information with the university.',
      emptyTitle: 'How can I help you today?',
      emptySubtitle: 'Pick a frequent question or type your own.',
      suggestions: [
        'What are the admission requirements?',
        'What degrees does UMAD offer?',
        'How do I apply for a scholarship?',
        'When does enrollment open?',
      ],
      newChat: 'New chat',
      error: 'Something went wrong. Please try again.',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'What is UMAD AI?',
          a: 'It is the AI-powered virtual assistant of Universidad Madero that answers questions using verified institutional information.',
        },
        {
          q: 'Is the information official?',
          a: 'UMAD AI is grounded in an institutional knowledge base. For formal procedures, always confirm with the relevant university offices.',
        },
        {
          q: 'Is it free?',
          a: 'Yes. UMAD AI is a free service for applicants, students and the Universidad Madero community.',
        },
        {
          q: 'What languages does it support?',
          a: 'Spanish and English. You can switch the interface language and write in either one.',
        },
      ],
    },
    footer: {
      tagline: 'Artificial intelligence at the service of the university community.',
      product: 'Product',
      resources: 'Resources',
      institution: 'Institution',
      rights: 'All rights reserved.',
      builtWith: 'Demo built with v0.',
    },
  },
} as const

export type Dictionary = (typeof dictionary)['es']
