import React from 'react'
import { renderToPipeableStream } from 'react-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import { StaticRouter } from 'react-router'
import { PassThrough } from 'node:stream'
import App from './App'

export function render(url) {
  return new Promise((resolve, reject) => {
    const helmetContext = {}
    let markup = ''
    const output = new PassThrough()
    output.setEncoding('utf8')
    output.on('data', (chunk) => { markup += chunk })
    output.on('error', reject)
    output.on('end', () => resolve({ markup, helmet: helmetContext.helmet }))

    const stream = renderToPipeableStream(
      <React.StrictMode>
        <HelmetProvider context={helmetContext}>
          <StaticRouter location={url}>
            <App />
          </StaticRouter>
        </HelmetProvider>
      </React.StrictMode>,
      {
        onAllReady() {
          stream.pipe(output)
        },
        onShellError(error) {
          reject(error)
        },
        onError(error) {
          console.error(`Prerender error for ${url}:`, error)
        },
      },
    )
  })
}
