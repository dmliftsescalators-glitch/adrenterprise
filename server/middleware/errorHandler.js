/**
 * Structured 404 handler for unmatched /api/* endpoints.
 */
export function apiNotFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    message: 'API endpoint not found.',
  })
}

/**
 * Centralized Express error handler.
 * Never leaks stack traces, credentials, or internal environment state.
 */
export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err)
  }

  if (err?.type === 'entity.too.large') {
    return res.status(413).json({
      success: false,
      message: 'Request payload exceeds the allowed size limit.',
    })
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON request payload.',
    })
  }

  if (process.env.NODE_ENV !== 'production') {
    console.error('[server error]', err?.message || 'Unknown error')
  }

  return res.status(err?.statusCode || 500).json({
    success: false,
    message: 'An unexpected server error occurred.',
  })
}
