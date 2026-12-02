// Baut aus dist/index.html die Artifact-Seite (ohne doctype/head, Titel + Styles zuerst)
import { readFileSync, writeFileSync } from 'node:fs'
const html = readFileSync('dist/index.html', 'utf8')
const styles = [...html.matchAll(/<style[^>]*>[\s\S]*?<\/style>/g)].map((m) => m[0]).join('\n')
const scripts = [...html.matchAll(/<script type="module"[^>]*>[\s\S]*?<\/script>/g)].map((m) => m[0]).join('\n')
const out = `<title>Aula Repaso</title>
<meta name="claude:viewport-fit-sides" content="cover">
${styles}
<div id="root"></div>
${scripts}
`
writeFileSync('dist/aula-repaso.html', out)
console.log('ok', out.length)
