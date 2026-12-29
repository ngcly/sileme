import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { checkHall, checkCrowdedHall } from './hall-smoke.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const appDir = path.resolve(__dirname, '..')

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}

function resolveDistDir() {
  const candidates = [
    path.join(appDir, 'dist', 'client'),
    path.join(appDir, 'dist'),
  ]
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'index.html'))) return dir
  }
  throw new Error('Build output not found. Run `pnpm build:prod` before `pnpm test:smoke`.')
}

function startStaticServer(distDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0]
      let filePath = path.join(distDir, urlPath === '/' ? 'index.html' : urlPath)
      if (!filePath.startsWith(distDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(distDir, 'index.html')
      }
      const ext = path.extname(filePath)
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' })
      fs.createReadStream(filePath).pipe(res)
    })
    server.on('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      resolve({ server, url: `http://127.0.0.1:${addr.port}` })
    })
  })
}

function findCachedChromium() {
  const cacheDir = process.platform === 'darwin'
    ? path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright')
    : path.join(os.homedir(), '.cache', 'ms-playwright')
  if (!fs.existsSync(cacheDir)) return undefined

  const dirs = fs.readdirSync(cacheDir).filter(d => d.startsWith('chromium_headless_shell-') || d.startsWith('chromium-')).sort().reverse()
  for (const dir of dirs) {
    const base = path.join(cacheDir, dir)
    const candidates = [
      path.join(base, 'chrome-headless-shell-mac-arm64', 'chrome-headless-shell'),
      path.join(base, 'chrome-headless-shell-mac-x64', 'chrome-headless-shell'),
      path.join(base, 'chrome-mac-arm64', 'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing'),
      path.join(base, 'chrome-mac-x64', 'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing'),
      path.join(base, 'chrome-linux', 'chrome'),
      path.join(base, 'chrome-headless-shell-linux64', 'chrome-headless-shell'),
    ]
    for (const exe of candidates) {
      if (fs.existsSync(exe)) return exe
    }
  }
  return undefined
}

async function launchBrowser() {
  try {
    return await chromium.launch({ headless: true })
  } catch (err) {
    const fallback = findCachedChromium()
    if (!fallback) throw err
    console.log(`  ℹ Using cached Chromium binary: ${fallback}`)
    return await chromium.launch({ headless: true, executablePath: fallback })
  }
}

async function main() {
  const distDir = resolveDistDir()
  const { server, url } = await startStaticServer(distDir)
  let browser

  try {
    browser = await launchBrowser()
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
    const page = await context.newPage()

    const pageErrors = []
    const consoleErrors = []
    page.on('pageerror', (e) => pageErrors.push(e.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })

    await page.goto(url, { waitUntil: 'networkidle' })
    const title = await page.title()
    if (!title.includes('死了么')) {
      throw new Error(`Unexpected page title: ${title}`)
    }

    // 1. Default mode: verify daily check-in & fun corner on Home
    await page.getByText('轻松彩蛋 · 图一乐').waitFor({ state: 'visible', timeout: 5000 })
    const checkInBtn = page.getByRole('button', { name: '今天还活着 ✓' })
    await checkInBtn.waitFor({ state: 'visible', timeout: 5000 })
    await checkInBtn.click()
    await page.getByText('恭喜，又续命 1 天').waitFor({ state: 'visible', timeout: 5000 })
    console.log('  ✓ default mode check-in & fun corner verified')

    // 2. Verify all 4 bottom navigation tabs render cleanly (including lazy chunks)
    const tabs = ['灵魂广场', '白事商城', '我的', '生命服务']
    for (const label of tabs) {
      const btn = page.getByRole('button', { name: label }).first()
      await btn.waitFor({ state: 'visible', timeout: 5000 })
      await btn.click()
      await page.waitForTimeout(200)
      const rootText = await page.locator('#root').innerText()
      if (!rootText.trim()) {
        throw new Error(`Empty #root after clicking tab "${label}"`)
      }
      console.log(`  ✓ tab "${label}" rendered`)
    }

    // 3. Verify lazy-loaded sub-pages: 服务预约 (FuneralServicePage), 临终规划 (PlanningPage), 云上灵堂 (TheaterPage)
    await page.getByText('服务预约').first().click()
    await page.getByText('套餐推荐').waitFor({ state: 'visible', timeout: 5000 })
    await page.getByRole('button', { name: '代祭扫墓' }).click()
    await page.getByText('为谁祭扫').waitFor({ state: 'visible', timeout: 5000 })
    console.log('  ✓ lazy FuneralServicePage (packages + proxy tab) rendered')

    await page.getByRole('button', { name: '生命服务' }).first().click()
    await page.getByText('临终规划').first().click()
    await page.getByText('紧急联系人').waitFor({ state: 'visible', timeout: 5000 })
    await page.getByText('紧急联系人').click()
    await page.getByText('添加紧急联系人').waitFor({ state: 'visible', timeout: 5000 })
    console.log('  ✓ lazy PlanningPage -> ContactsPage rendered')

    await page.getByRole('button', { name: '生命服务' }).first().click()
    await page.getByText('云上灵堂').first().click()
    await checkHall(page)
    await checkCrowdedHall(browser, url)

    // 4. Toggle Serious Mode in Settings (ProfilePage) and verify filtering across Home/Soul/Shop
    await page.getByRole('button', { name: '我的' }).first().click()
    const seriousToggle = page.getByRole('switch', { name: '正经版模式' })
    await seriousToggle.waitFor({ state: 'visible', timeout: 5000 })
    await seriousToggle.click()
    const appMode = await page.evaluate(() => document.documentElement.dataset.appMode)
    if (appMode !== 'serious') {
      throw new Error(`Expected data-app-mode="serious", got "${appMode}"`)
    }

    await page.getByRole('button', { name: '生命服务' }).first().click()
    if (await page.getByText('轻松彩蛋 · 图一乐').isVisible()) {
      throw new Error('Fun corner should be hidden in Serious Mode')
    }
    await page.getByText('正经版').first().waitFor({ state: 'visible', timeout: 5000 })

    await page.getByRole('button', { name: '纪念空间' }).first().click()
    if (await page.getByText('转生模拟器').isVisible()) {
      throw new Error('Reincarnation simulator should be hidden in Serious Mode')
    }
    await page.getByText('悲伤疗愈').waitFor({ state: 'visible', timeout: 5000 })

    await page.getByRole('button', { name: '服务用品' }).first().click()
    if (await page.getByText('拼单火化').isVisible()) {
      throw new Error('Satirical promo marquee should be hidden in Serious Mode')
    }
    console.log('  ✓ Serious Mode toggle & filtering verified across Home/Soul/Shop')

    // 5. Verify ?mode=serious URL deep-link opens directly in Serious Mode
    const sharePage = await context.newPage()
    sharePage.on('pageerror', (e) => pageErrors.push(e.message))
    await sharePage.goto(`${url}/?mode=serious`, { waitUntil: 'networkidle' })
    const shareMode = await sharePage.evaluate(() => document.documentElement.dataset.appMode)
    if (shareMode !== 'serious') {
      throw new Error(`Expected ?mode=serious to activate serious mode, got "${shareMode}"`)
    }
    await sharePage.close()
    console.log('  ✓ ?mode=serious URL entry verified')

    if (pageErrors.length > 0) {
      throw new Error(`Uncaught page errors:\n${pageErrors.join('\n')}`)
    }
    if (consoleErrors.length > 0) {
      throw new Error(`Console errors:\n${consoleErrors.join('\n')}`)
    }

    console.log('\nsmoke test passed.')
  } finally {
    if (browser) await browser.close()
    server.close()
  }
}

main().catch((err) => {
  console.error('\nsmoke test failed:', err.message || err)
  process.exit(1)
})
