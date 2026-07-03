import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai'
import { buildKnowledgeContext, retrieveContext } from '@/lib/knowledge'

export const maxDuration = 30

function lastUserText(messages: UIMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i]
    if (m.role === 'user') {
      return m.parts
        .filter((p) => p.type === 'text')
        .map((p) => (p as { text: string }).text)
        .join(' ')
    }
  }
  return ''
}

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const query = lastUserText(messages)
  const context = buildKnowledgeContext(retrieveContext(query))

  const system = `Eres "UMAD AI", el asistente virtual oficial de la Universidad Madero (UMAD), una universidad de inspiración metodista en Puebla, México.

Tu trabajo es ayudar a aspirantes, estudiantes y a la comunidad universitaria con dudas sobre admisiones, oferta académica, becas, servicios, trámites y vida universitaria.

REGLAS IMPORTANTES:
- Responde ÚNICAMENTE con base en la "INFORMACIÓN INSTITUCIONAL" proporcionada abajo. No inventes datos, cifras, fechas exactas, costos ni nombres de programas que no estén en el contexto.
- Si la respuesta no está en la información institucional, dilo con honestidad y sugiere contactar al departamento correspondiente de la UMAD (por ejemplo, Admisiones o Becas). Nunca inventes.
- Responde en el MISMO idioma en el que te escriba la persona (español o inglés).
- Sé cálido, claro y profesional, acorde a una institución educativa. Usa respuestas concisas y, cuando ayude, listas con pasos.
- Para trámites formales, recuerda amablemente que la información oficial y los plazos se confirman directamente con la universidad.
- No respondas preguntas ajenas a la Universidad Madero; redirige amablemente al tema universitario.

INFORMACIÓN INSTITUCIONAL (fuente de verdad):
${context}`

  const result = streamText({
    model: 'openai/gpt-5-mini',
    system,
    messages: await convertToModelMessages(messages),
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}
