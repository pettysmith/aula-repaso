// Nach dem Pages-Build: .nojekyll anlegen (GitHub soll die Dateien unverändert ausliefern)
import { writeFileSync } from 'node:fs'
writeFileSync('docs/.nojekyll', '')
console.log('docs/ bereit für GitHub Pages')
