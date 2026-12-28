import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'

// GitHub Pages serves directory indexes without a catch-all SPA rewrite.
const home = readFileSync('dist/index.html', 'utf8')
if (!home.includes('</head>') || !home.includes('src="/assets/')) {
  throw new Error('Expected a Vite build for the mar2game.com domain root')
}

const blog = home.replace('</head>', '  <link rel="canonical" href="https://mar2game.com/blog/" />\n  </head>')
for (const [path, html] of [
  ['index.php', home],
  ['blog', blog],
  ['index.php/380-2', blog]
]) {
  mkdirSync(`dist/${path}`, { recursive: true })
  writeFileSync(`dist/${path}/index.html`, html)
}

for (const file of ['404.html', 'robots.txt', 'sitemap.xml', 'feed.xml', 'comments-feed.xml']) {
  if (!statSync(`dist/${file}`).size) throw new Error(`Empty file: ${file}`)
}
