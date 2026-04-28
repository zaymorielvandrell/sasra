"use client"

import { useState, useTransition } from "react"
import { languages, models, tones } from "~/lib/translate"

const Page = () => {
  const [text, setText] = useState("")
  const [sourceLanguage, setSourceLanguage] = useState(languages[1].code)
  const [targetLanguage, setTargetLanguage] = useState(languages[0].code)
  const [tone, setTone] = useState(tones[2].id)
  const [model, setModel] = useState(models[0].id)
  const [translation, setTranslation] = useState("")
  const [error, setError] = useState("")
  const [isTranslating, startTranslateTransition] = useTransition()
  const [isCopyPending, startCopyTransition] = useTransition()

  const handleTranslate = () => {
    if (!text.trim()) {
      setError("Enter text to translate.")
      return
    }

    startTranslateTransition(async () => {
      setError("")

      try {
        const response = await fetch("/api/translate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text,
            sourceLanguage,
            targetLanguage,
            tone,
            model,
          }),
        })

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.error || "Failed to translate text.")
        }

        startTranslateTransition(() => {
          setTranslation(result.translation)
        })
      } catch (error) {
        startTranslateTransition(() => {
          setError(error.message)
        })
      }
    })
  }

  const handleCopyTranslation = () => {
    if (!translation) {
      return
    }

    startCopyTransition(async () => {
      await Promise.all([
        navigator.clipboard.writeText(translation),
        new Promise((resolve) => setTimeout(resolve, 1000)),
      ])
    })
  }

  return (
    <div className="mt-32 flex flex-col gap-2 lg:flex-row">
      <div className="card w-full">
        <div className="card-body">
          <div className="flex gap-2">
            <select
              className="select w-fit"
              value={sourceLanguage}
              onChange={(event) => setSourceLanguage(event.target.value)}>
              {languages.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.name}
                </option>
              ))}
            </select>
            <select
              className="select w-fit"
              value={tone}
              onChange={(event) => setTone(event.target.value)}>
              {tones.map((tone) => (
                <option key={tone.id} value={tone.id}>
                  {tone.name}
                </option>
              ))}
            </select>
          </div>
          <textarea
            className="textarea min-h-80 w-full resize-none"
            placeholder="Type or paste text here to translate"
            value={text}
            onChange={(event) => setText(event.target.value)}></textarea>
          {error && <p className="text-error">{error}</p>}
          <div className="flex justify-end gap-2">
            <select
              className="select w-fit"
              value={model}
              onChange={(event) => setModel(event.target.value)}>
              {models.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn btn-primary"
              disabled={isTranslating}
              onClick={handleTranslate}>
              {isTranslating ? "Translating..." : "AI Translate"}
            </button>
          </div>
        </div>
      </div>
      <div className="card w-full">
        <div className="card-body">
          <select
            className="select w-fit"
            value={targetLanguage}
            onChange={(event) => setTargetLanguage(event.target.value)}>
            {languages.map((language) => (
              <option key={language.code} value={language.code}>
                {language.name}
              </option>
            ))}
          </select>
          <textarea
            className="textarea min-h-80 w-full resize-none"
            placeholder="..."
            readOnly
            value={translation}></textarea>
          {translation && (
            <div className="flex justify-end">
              <button
                type="button"
                className="btn btn-ghost"
                disabled={isCopyPending}
                onClick={handleCopyTranslation}>
                {isCopyPending ? "Copying..." : "Copy"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Page
