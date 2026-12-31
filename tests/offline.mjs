import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { preview } from 'vite'

const external = process.argv[2]
const server = external ? null : await preview({
  base: '/MemoChristus/',
  preview: {host: '127.0.0.1', port: 4190, strictPort: true},
})
const url = external || 'http://127.0.0.1:4190/MemoChristus/'
let browser
try {
  browser = await chromium.launch()
  for (const width of [390, 1366]) {
    const context = await browser.newContext({
      viewport:{width, height:844}, isMobile:width === 390, hasTouch:width === 390, locale:'pt-BR',
    })
    const errors = []
    context.on('weberror', err => errors.push(String(err.error())))
    context.setDefaultTimeout(15000)
    const first = await context.newPage()
    const response = await first.goto(url)
    assert.equal(response.status(), 200)
    await first.getByText('Pronto para usar offline').waitFor()
    await first.waitForFunction(() => Boolean(navigator.serviceWorker.controller))
    const assets = await first.evaluate(async () => {
      const names = await caches.keys()
      const cache = await caches.open(names.find(n => n.startsWith('memochristus:')))
      return (await cache.keys()).map(r => r.url)
    })
    for (const path of ['index.html', 'manifest.webmanifest', 'icons/app-512.png', 'art/versiculos.webp']) {
      assert.ok(assets.includes(new URL(path, url).href))
    }
    await first.close()

    // O restante do teste acontece com a rede desligada, em uma aba nova.
    const page = await context.newPage()
    await context.setOffline(true)
    await page.waitForFunction(() => !navigator.onLine)
    const load = await page.goto(url)
    assert.ok(load.fromServiceWorker())
    assert.ok(await page.evaluate(async () => {
      try {
        await fetch('./verificacao-de-rede', {cache:'no-store'})
        return false
      } catch { return true }
    }), 'A aba deve estar sem rede')
    await page.locator('nav a[href="#memorizar"]').click()
    await page.locator('.page .deck').first().waitFor()
    assert.equal(await page.locator('.deck').count(), 6)
    await page.evaluate(() => Promise.all([...document.images].map(img => img.decode())))
    await page.locator('a[href="#estudo/mandamentos"]').click()
    await page.getByText('Mostrar resposta').click()
    await page.getByText('Memorizei', {exact: true}).click()
    await page.getByText('Cartão 2 de 10').waitFor()
    assert.ok((await page.reload()).fromServiceWorker())
    await page.getByText('Cartão 2 de 10').waitFor()
    await page.locator('nav a[href="#quiz"]').click()
    await page.getByRole('button',{name:'5',exact:true}).click()
    await page.getByText('Começar quiz').click()
    for (let i = 1; i <= 5; i++) {
      await page.getByText('Pergunta ' + i + ' de 5').waitFor()
      await page.locator('.answers button').first().click()
      await page.getByText(i === 5 ? 'Ver resultado' : 'Próxima pergunta').click()
    }
    await page.locator('.score').waitFor()
    const profile = await page.evaluate(() => JSON.parse(localStorage.getItem('memochristus:v1')))
    assert.equal(profile.scores.length, 1)
    assert.equal(profile.learned.length, 1)
    await context.setOffline(false)
    await page.waitForFunction(() => navigator.onLine)
    await context.setOffline(true)
    await page.getByText("Você está offline").waitFor()
    await page.locator("footer a").click()
    await page.getByText("Conecte-se à internet para abrir o site da SBB.").waitFor()
    assert.deepEqual(errors, [])
    console.log('OK', url, width + 'px', assets.length, 'arquivos offline, cartões, progresso e quiz')
    await context.close()
  }
} finally {
  await browser?.close()
  await server?.close()
}
