// Indexa a saída do Vite, inclusive as imagens das coleções que o leitor ainda não abriu.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const packages = ['react', 'react-dom', 'scheduler', 'lucide-react', '@fontsource-variable/dm-sans', '@fontsource-variable/lora']
const licenses = packages.map(name => name + '\n\n' + readFileSync('node_modules/' + name + '/LICENSE', 'utf8'))
writeFileSync('dist/licencas.txt', licenses.join('\n\n'))

const worker = readFileSync('src/offline/sw.js', 'utf8')
const files = readdirSync('dist', {withFileTypes: true, recursive: true})
  .filter(entry => entry.isFile())
  .map(entry => relative('dist', join(entry.parentPath, entry.name)).split(sep).join('/'))
  .filter(path => path !== 'sw.js' && !path.split('/').some(name => name.startsWith('.')))
  .sort()
const digest = createHash('sha256').update(worker)
for (const path of files) digest.update(path).update(readFileSync('dist/' + path))
const version = digest.digest('hex').slice(0, 20)
writeFileSync('dist/sw.js', worker.replace('__VERSION__', version).replace('__FILES__', JSON.stringify(files)))
console.log('Versão offline', version, 'com', files.length, 'arquivos')
