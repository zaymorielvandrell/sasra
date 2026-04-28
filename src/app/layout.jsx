import { Geist, Geist_Mono } from "next/font/google"
import { cn } from "~/lib/utils"
import "~/styles/globals.css"

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] })
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] })

export const metadata = {
  title: "Sasra — AI Translator with Tone and Model Options",
  description:
    "Sasra is an AI-powered translation app with tone controls and model selection for adapting translations to different styles and use cases.",
}

const RootLayout = ({ children }) => {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", sans.variable, mono.variable)}>
      <body className="flex min-h-full flex-col">
        <main className="container">{children}</main>
      </body>
    </html>
  )
}

export default RootLayout
