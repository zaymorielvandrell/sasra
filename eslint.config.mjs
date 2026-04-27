import vitals from "eslint-config-next/core-web-vitals"
import { defineConfig, globalIgnores } from "eslint/config"

const config = defineConfig([
  ...vitals,
  globalIgnores([".next/**", "next-env.d.ts"]),
])

export default config
