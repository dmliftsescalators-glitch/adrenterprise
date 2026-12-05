import './config/env.js'
import app, { hasProductionDist } from './app.js'

const bootStartMs = Date.now()
let serverInstance = null

console.info(
  JSON.stringify({
    event: 'server_boot',
    stage: 'application_init_started',
    nodeVersion: process.version,
    processUptimeMs: Math.round(process.uptime() * 1000),
    timestampUtc: new Date(bootStartMs).toISOString(),
  })
)

export function resolveListenPort() {
  const parsed = Number.parseInt(String(process.env.PORT ?? '').trim(), 10)
  if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 65535) {
    return parsed
  }
  return process.env.NODE_ENV === 'production' ? 3000 : 5000
}

/**
 * Starts the HTTP listener immediately when server/index.js is executed directly
 * or loaded via a hosting runtime wrapper (e.g., Hostinger / Passenger).
 * Never blocks on SMTP verification or external network calls.
 */
export function startServer(portOverride) {
  if (serverInstance) {
    return serverInstance
  }

  const port =
    Number.isInteger(portOverride) && portOverride >= 0 && portOverride <= 65535
      ? portOverride
      : resolveListenPort()

  const frontendDistAvailable = hasProductionDist()

  console.info(
    JSON.stringify({
      event: 'server_boot',
      stage: 'express_app_initialized',
      nodeEnv: process.env.NODE_ENV || 'development',
      configuredPort: port,
      frontendDistAvailable,
    })
  )

  serverInstance = app.listen(port, () => {
    const addr = serverInstance.address()
    const boundPort = typeof addr === 'object' && addr ? addr.port : port
    const startupDurationMs = Math.round(process.uptime() * 1000)

    console.info(
      JSON.stringify({
        event: 'server_listening',
        stage: 'http_listener_started',
        port: boundPort,
        address: typeof addr === 'object' && addr ? addr.address : 'default',
        startupDurationMs,
        listenBindMs: Date.now() - bootStartMs,
        frontendDistAvailable,
      })
    )
  })

  serverInstance.on('error', (err) => {
    console.error(
      JSON.stringify({
        event: 'server_listen_error',
        code: err?.code || 'UNKNOWN',
        message: err?.message || 'HTTP server error',
      })
    )
  })

  return serverInstance
}

// Unconditional startup: ensures Hostinger/Passenger loaders never hang on direct-execution checks
const server = startServer()

export { app, server }
export default app
