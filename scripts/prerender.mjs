import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { render } from '../dist-server/entry-server.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const pages = ['/', '/about-us', '/treatments', '/contact-us', '/privacy-policy', '/terms-and-conditions', '/404']

for (const route of pages) {
  const { markup, helmet } = await render(route)
  const head = [
    helmet.title.toString(),
    helmet.meta.toString(),
    helmet.link.toString(),
    helmet.script.toString(),
  ].join('')
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/i, '')
    .replace('</head>', `${head}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
  const output = route === '/'
    ? path.join(dist, 'index.html')
    : route === '/404'
      ? path.join(dist, '404.html')
      : path.join(dist, `${route.slice(1)}.html`)

  await mkdir(path.dirname(output), { recursive: true })
  await writeFile(output, html)
  console.log(`Prerendered ${route}`)
}
