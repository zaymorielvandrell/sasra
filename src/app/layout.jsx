import { Geist, Geist_Mono } from "next/font/google"
import { cn } from "~/lib/utils"
import "~/styles/globals.css"

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] })
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] })

export const metadata = {
  title: "Sasra — Free AI Translator for Fast, Accurate Results",
  description:
    "Sasra is a free AI translator that turns text into clear, accurate translations instantly. Simple, fast, and built for everyday use.",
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
