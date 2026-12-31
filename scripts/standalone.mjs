// Empacota o resultado do Vite para uso local com um clique, sem servidor.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'

const read = file => readFileSync(join('dist', file), 'utf8')
function embed(path) {
  const ext = path.split('.').pop()
  const type = {svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2'}[ext]
  if (!type) throw new Error('Formato desconhecido ' + path)
  return 'data:' + type + ';base64,' + readFileSync(join('dist', path)).toString('base64')
}
const template = read('index.html')
const files = readdirSync('dist/assets')
const script = read('assets/' + files.find(f => f.endsWith('.js')))
const styles = read('assets/' + files.find(f => f.endsWith('.css')))
  .replace(/url\(([^)]+)\)/g, (_, path) => 'url(' + embed(join('assets', path)) + ')')
const art = {logo: embed('simbolo.svg')}
for (const file of readdirSync('dist/art')) {
  if (file.endsWith('.webp') && file !== 'pastor.webp') art[basename(file, '.webp')] = embed('art/' + file)
}
const html = template
  .replace(/<link rel="(?:manifest|apple-touch-icon)"[^>]*>/g, '')
  .replace('href="./simbolo.svg"', () => 'href="' + art.logo + '"')
  .replace('</body>', () => '<template id="licencas">' + read('licencas.txt').replaceAll('&', '&amp;').replaceAll('<', '&lt;') + '</template></body>')
  .replace(/<link rel="stylesheet"[^>]+>/, () => '<style>' + styles + '</style>')
  .replace(/<script type="module"[^>]*><\/script>/, () => '<script type="module">window.memoArt=' +
    JSON.stringify(art) + ';\n' + script.replace(/<\/script/gi, '<\\/script') + '</script>')
writeFileSync('MemoChristus.html', html)
console.log('Criado MemoChristus.html')
