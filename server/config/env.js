import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
export const projectRootDir = path.resolve(__dirname, '..', '..')

let envInitialized = false

/**
 * Loads private local .env.local and .env from the project root once before
 * environment-dependent backend modules are evaluated.
 * Never overwrites platform-injected process.env variables (e.g., Hostinger panel).
 */
export function loadProjectEnv() {
  if (envInitialized) {
    return
  }
  envInitialized = true

  const localEnvPath = path.join(projectRootDir, '.env.local')
  const defaultEnvPath = path.join(projectRootDir, '.env')

  if (fs.existsSync(localEnvPath)) {
    dotenv.config({ path: localEnvPath, override: false, quiet: true })
  }
  if (fs.existsSync(defaultEnvPath)) {
    dotenv.config({ path: defaultEnvPath, override: false, quiet: true })
  }
}

loadProjectEnv()
