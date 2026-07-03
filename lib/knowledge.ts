/**
 * Institutional knowledge base for UMAD AI (RAG grounding source).
 *
 * NOTE: This is demonstration content for the Universidad Madero (UMAD) assistant.
 * In the next phase this static base is replaced by a Postgres + pgvector store
 * with real document chunks and semantic retrieval managed from the admin panel.
 */

export type KnowledgeChunk = {
  id: string
  category: string
  title: string
  content: string
}

export const knowledgeBase: KnowledgeChunk[] = [
  {
    id: 'about-umad',
    category: 'Institución',
    title: 'Sobre la Universidad Madero',
    content:
      'La Universidad Madero (UMAD) es una institución de educación superior de inspiración metodista ubicada en Puebla, México. Su modelo educativo está centrado en la persona, la formación integral y los valores. Ofrece programas de bachillerato, licenciatura y posgrado. Su misión es formar profesionales competentes, con sentido humano y compromiso social.',
  },
  {
    id: 'campus-location',
    category: 'Institución',
    title: 'Ubicación y campus',
    content:
      'El campus principal de la UMAD se encuentra en Puebla, México. Cuenta con instalaciones que incluyen biblioteca, laboratorios, áreas deportivas, auditorios, cafetería y espacios de estudio. El horario general de atención administrativa es de lunes a viernes de 8:00 a 18:00 horas.',
  },
  {
    id: 'admissions-process',
    category: 'Admisiones',
    title: 'Proceso de admisión a licenciatura',
    content:
      'El proceso de admisión a licenciatura en la UMAD consta de los siguientes pasos: 1) Solicitar informes y agendar una cita con un asesor educativo. 2) Registrar tu solicitud de admisión en línea y pagar la ficha. 3) Presentar el examen de admisión y, en algunos programas, una entrevista. 4) Entregar la documentación requerida. 5) Realizar la inscripción y el pago correspondiente. El departamento de Admisiones acompaña al aspirante durante todo el proceso.',
  },
  {
    id: 'admissions-requirements',
    category: 'Admisiones',
    title: 'Requisitos de admisión',
    content:
      'Los documentos generales para ingresar a licenciatura son: acta de nacimiento, CURP, certificado de bachillerato (o constancia de estudios si está en proceso), comprobante de domicilio, fotografías tamaño infantil y el comprobante de pago de la ficha de admisión. Los alumnos extranjeros deben presentar documentación migratoria vigente y, en su caso, revalidación de estudios.',
  },
  {
    id: 'admissions-dates',
    category: 'Admisiones',
    title: 'Fechas y convocatorias',
    content:
      'La UMAD tiene admisiones para los periodos de otoño (agosto) y primavera (enero). Las inscripciones suelen abrir varios meses antes del inicio de clases y permanecen abiertas hasta cubrir el cupo. Para conocer las fechas exactas del periodo vigente se recomienda contactar al departamento de Admisiones, ya que pueden variar cada ciclo.',
  },
  {
    id: 'programs-undergraduate',
    category: 'Oferta académica',
    title: 'Licenciaturas',
    content:
      'La UMAD ofrece licenciaturas en áreas como: Administración de Empresas, Mercadotecnia, Contaduría Pública, Negocios Internacionales, Derecho, Psicología, Ciencias de la Comunicación, Diseño Gráfico, Arquitectura, Ingeniería Industrial, Ingeniería en Sistemas Computacionales, Ingeniería Mecatrónica, Gastronomía y Pedagogía. Cada programa cuenta con un plan de estudios, perfil de egreso y campo laboral definidos. La disponibilidad puede variar por periodo.',
  },
  {
    id: 'programs-graduate',
    category: 'Oferta académica',
    title: 'Posgrados',
    content:
      'La oferta de posgrado incluye maestrías y especialidades en áreas de negocios, educación, derecho y desarrollo humano, como la Maestría en Administración, Maestría en Educación, Maestría en Mercadotecnia y especialidades afines. Los posgrados están dirigidos a profesionales que buscan especializarse y avanzar en su carrera.',
  },
  {
    id: 'scholarships',
    category: 'Becas',
    title: 'Becas y financiamiento',
    content:
      'La UMAD ofrece distintos tipos de apoyo: becas académicas por promedio, becas por excelencia, becas deportivas y culturales, y convenios de financiamiento educativo. Los porcentajes de beca varían según el desempeño y la situación del estudiante. Para solicitar una beca se debe presentar la documentación correspondiente ante el departamento de Becas dentro de los plazos establecidos. Las becas suelen requerir mantener un promedio mínimo para conservarse.',
  },
  {
    id: 'scholarship-apply',
    category: 'Becas',
    title: 'Cómo solicitar una beca',
    content:
      'Para solicitar una beca en la UMAD: 1) Acércate al departamento de Becas o a tu asesor de Admisiones. 2) Revisa los tipos de beca disponibles y sus requisitos. 3) Reúne la documentación (comprobantes académicos y, en becas socioeconómicas, estudio de la situación familiar). 4) Entrega tu solicitud dentro del periodo establecido. 5) Espera el dictamen del comité de becas. Es importante respetar las fechas límite de cada convocatoria.',
  },
  {
    id: 'student-services',
    category: 'Servicios',
    title: 'Servicios al estudiante',
    content:
      'La UMAD ofrece servicios como biblioteca física y digital, centro de cómputo, tutorías académicas, orientación psicológica, actividades deportivas y culturales, programas de movilidad e intercambio internacional, y bolsa de trabajo para vinculación laboral. También cuenta con servicio médico básico y apoyo administrativo para trámites escolares.',
  },
  {
    id: 'student-life',
    category: 'Vida universitaria',
    title: 'Vida universitaria',
    content:
      'La vida en la UMAD incluye eventos culturales, conferencias, torneos deportivos, grupos estudiantiles y actividades de responsabilidad social. La universidad promueve la formación integral mediante actividades que complementan la vida académica, fomentando los valores y el sentido de comunidad.',
  },
  {
    id: 'contact',
    category: 'Contacto',
    title: 'Contacto',
    content:
      'Para más información, los aspirantes y estudiantes pueden contactar al departamento de Admisiones de la UMAD, visitar el campus en Puebla o comunicarse por los canales oficiales de la universidad. El asistente UMAD AI puede orientarte, pero los trámites formales se realizan con las áreas correspondientes.',
  },
]

/**
 * Lightweight keyword retrieval over the knowledge base.
 * Returns the most relevant chunks for a given query.
 * (Will be swapped for pgvector semantic search in the admin phase.)
 */
export function retrieveContext(query: string, limit = 5): KnowledgeChunk[] {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')

  const q = normalize(query)
  const terms = q.split(/\s+/).filter((t) => t.length > 2)

  if (terms.length === 0) return knowledgeBase.slice(0, limit)

  const scored = knowledgeBase.map((chunk) => {
    const haystack = normalize(`${chunk.title} ${chunk.category} ${chunk.content}`)
    let score = 0
    for (const term of terms) {
      if (haystack.includes(term)) score += 1
      if (normalize(chunk.title).includes(term)) score += 1
      if (normalize(chunk.category).includes(term)) score += 1
    }
    return { chunk, score }
  })

  const relevant = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.chunk)

  // Always return something useful even if no keyword matched.
  return relevant.length > 0 ? relevant : knowledgeBase.slice(0, limit)
}

export function buildKnowledgeContext(chunks: KnowledgeChunk[]): string {
  return chunks
    .map((c) => `### ${c.title} (${c.category})\n${c.content}`)
    .join('\n\n')
}
