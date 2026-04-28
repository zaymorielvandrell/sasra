import OpenAI from "openai"
import { languages, maxTextLength, models, tones } from "~/lib/translate"

const languageNames = new Map(
  languages.map((language) => [language.code, language.name])
)

const toneIds = new Set(tones.map((tone) => tone.id))

const modelIds = new Set(models.map((model) => model.id))

export const POST = async (request) => {
  if (!process.env.OPENAI_BASE_URL) {
    return Response.json(
      { error: "OPENAI_BASE_URL is not configured." },
      { status: 500 }
    )
  }

  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "OPENAI_API_KEY is not configured." },
      { status: 500 }
    )
  }

  const openai = new OpenAI({
    baseURL: process.env.OPENAI_BASE_URL,
    apiKey: process.env.OPENAI_API_KEY,
  })

  let body

  try {
    body = await request.json()
  } catch (error) {
    console.warn(error)

    return Response.json({ error: "Invalid JSON payload." }, { status: 400 })
  }

  const text = body?.text?.trim()
  const sourceLanguage = body?.sourceLanguage
  const targetLanguage = body?.targetLanguage
  const tone = body?.tone
  const model = body?.model

  if (!text) {
    return Response.json({ error: "Text is required." }, { status: 400 })
  }

  if (text.length > maxTextLength) {
    return Response.json(
      { error: `Text must be ${maxTextLength} characters or fewer.` },
      { status: 400 }
    )
  }

  if (
    !languageNames.has(sourceLanguage) ||
    !languageNames.has(targetLanguage)
  ) {
    return Response.json({ error: "Unsupported language." }, { status: 400 })
  }

  if (!toneIds.has(tone)) {
    return Response.json({ error: "Unsupported tone." }, { status: 400 })
  }

  if (!modelIds.has(model)) {
    return Response.json({ error: "Unsupported model." }, { status: 400 })
  }

  try {
    const response = await openai.responses.create({
      model,
      instructions:
        "You are a translation engine. Return only the translated text, with no explanations, labels, markdown, or quotes.",
      input: `Translate the following text from ${languageNames.get(sourceLanguage)} to ${languageNames.get(targetLanguage)}. Use a ${tone} tone while preserving the original meaning.\n\n${text}`,
    })

    const translation = response.output_text?.trim()

    if (!translation) {
      return Response.json(
        { error: "OpenAI returned an empty translation." },
        { status: 502 }
      )
    }

    return Response.json({ translation })
  } catch (error) {
    console.error(error)

    return Response.json(
      { error: "Failed to translate text." },
      { status: 502 }
    )
  }
}
