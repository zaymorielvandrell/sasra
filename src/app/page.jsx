import { IconCopy, IconTrash } from "@tabler/icons-react"

const languages = [
  { code: "en", name: "English" },
  { code: "id", name: "Indonesian" },
  { code: "jv", name: "Javanese" },
]

const tones = [
  { id: "friendly", name: "Friendly" },
  { id: "funny", name: "Funny" },
  { id: "neutral", name: "Neutral" },
  { id: "polite", name: "Polite" },
  { id: "witty", name: "Witty" },
]

const models = [
  { id: "gpt-5.4-mini", name: "GPT-5.4 mini" },
  { id: "gpt-5.4", name: "GPT-5.4" },
  { id: "gpt-5.5", name: "GPT-5.5" },
]

const Page = () => {
  return (
    <div className="mt-32 flex flex-col gap-2 lg:flex-row">
      <div className="card w-full">
        <div className="card-body">
          <div className="flex items-center gap-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Source Language</legend>
              <select defaultValue="id" className="select">
                {languages.map((language) => (
                  <option key={language.code} value={language.code}>
                    {language.name}
                  </option>
                ))}
              </select>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Tone of Voice</legend>
              <select defaultValue="neutral" className="select">
                {tones.map((tone) => (
                  <option key={tone.id} value={tone.id}>
                    {tone.name}
                  </option>
                ))}
              </select>
            </fieldset>
          </div>
          <textarea
            placeholder="Type or paste text here to translate"
            className="textarea min-h-60 w-full resize-none"></textarea>
          <div className="flex items-center justify-between">
            <button
              type="button"
              className="btn btn-square btn-ghost"
              aria-label="Clear source text">
              <IconTrash className="size-4" />
            </button>
            <div className="flex items-center gap-2">
              <select defaultValue="gpt-5.4-mini" className="select">
                {models.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.name}
                  </option>
                ))}
              </select>
              <button type="button" className="btn btn-primary">
                AI Translate
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="card w-full">
        <div className="card-body">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Target Language</legend>
            <select defaultValue="en" className="select w-fit">
              {languages.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.name}
                </option>
              ))}
            </select>
          </fieldset>
          <textarea
            placeholder="Translation"
            readOnly
            className="textarea min-h-60 w-full resize-none"></textarea>
          <div className="flex justify-end">
            <button
              type="button"
              className="btn btn-square btn-ghost"
              aria-label="Copy translation">
              <IconCopy className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page
