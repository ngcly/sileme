import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { chromium } from 'playwright'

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

export async function launchBrowser(args=[]) {
  try {
    return await chromium.launch({ headless: true,args })
  } catch (err) {
    const fallback = findCachedChromium()
    if (!fallback) throw err
    console.log(`  ℹ Using cached Chromium binary: ${fallback}`)
    return await chromium.launch({ headless: true,args, executablePath: fallback })
  }
}
