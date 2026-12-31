import {checkPrintArt} from './print-art.mjs'
import {checkFinish} from './m16-cases.mjs'
import {checkReturns} from './m15-cases.mjs'
import {checkTrialArt} from './m14-cases.mjs'
import { checkFarewell } from './m13-cases.mjs'
import { checkDesk } from './m12-cases.mjs'
import { checkRadio } from './radio-cases.mjs'
import { checkPrintFlows } from './continuity-cases.mjs'
import { checkPrint } from './print-cases.mjs'
import { checkRehearsal } from './rehearsal-cases.mjs'
import { checkMatinee } from './m8-cases.mjs'
import { checkContinuity } from './m7-cases.mjs'
import { checkEdges, checkScenes } from './scene-cases.mjs'
import { checkWorld } from './world-smoke.mjs'
import { launchBrowser } from './browser.mjs'
import { checkHall, checkCrowdedHall } from './hall-smoke.mjs'

import {startStaticServer,resolveDistDir} from './static.mjs'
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

    await checkPrintArt(browser,url)
    await checkReturns(browser,url)
    await checkTrialArt(browser,url)
    await checkFinish(browser,url)
    await checkFarewell(browser,url)
    await checkDesk(browser,url)
    await checkRadio(browser,url)
    await checkPrint(browser,url)
    await checkPrintFlows(browser,url)
    await checkWorld(page,url,checkHall)
    await checkCrowdedHall(browser, url)
    await checkScenes()
    await checkRehearsal(browser,url)
    await checkEdges(browser,url)
    await checkContinuity(browser,url)
    await checkMatinee(browser,url)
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
