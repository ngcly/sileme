import assert from 'node:assert/strict'

export async function checkHall(page) {
  const button = name => page.getByRole('button', { name, exact: typeof name === 'string' })
  const tap = name => button(name).click({ timeout: 4000 })
  const menu = async name => { await tap('更多'); await tap(name) }
  const exit = () => tap('关闭')
  const skip = () => tap('跳过动画')
  const preview = async span => { await menu('时光预览'); await tap(span) }
  const leavePreview = () => tap(/退出预览/)
  const count = async (selector, expected) => assert.equal(await page.locator(selector).count(), expected, selector)

  await tap(/庄重祭拜/)
  await button('查看张建国的纪念像').waitFor({ timeout: 5000 })
  await tap('上香')
  await page.locator('.hall-bundle.inserting').waitFor({ timeout: 3000 })
  await skip()
  await count('.hall-bundle', 2)
  await tap('献花')
  await tap('百合')
  await page.getByLabel('花签寄语').fill('今天想您了。')
  await tap('献上百合')
  await skip()
  await count('.hall-bouquet', 1)
  await tap('叩首')
  await page.locator('.hall-visitor').waitFor({ timeout: 2000 })
  await skip()
  await preview('45 分钟')
  await count('.hall-bundle', 0)
  await count('.hall-bouquet', 1)
  await leavePreview()
  await preview('7 天')
  await count('.hall-bouquet', 0)
  await count('.hall-flame', 0)
  await leavePreview()
  await count('.hall-bundle', 2)
  await tap('翻阅桌上花签')
  await page.getByText('今天想您了。').waitFor({ timeout: 3000 })
  await exit()
  await tap('翻阅生平册')
  await tap('下一页')
  await page.getByText('1974 年').waitFor({ timeout: 3000 })
  await exit()
  await tap('翻阅影集')
  await tap('下一页')
  await page.getByText('柳树下的老位子').waitFor({ timeout: 3000 })
  await exit()
  await tap('查看旧物')
  await page.getByText('爸爸的紫砂壶').waitFor({ timeout: 3000 })
  await exit()
  await tap('打开留言簿')
  await tap('写一封信')
  await page.getByLabel('信件内容').fill('展信安好')
  await tap('放入留言簿')
  await page.getByText('展信安好').waitFor({ timeout: 3000 })
  await exit()
  await menu(/切换灵堂/)
  await tap(/李秀英/)
  await count('.hall-tablet-name', 1)
  await count('.hall-bundle', 0)
  await tap('打开留言簿')
  assert.equal(await page.getByText('展信安好').count(), 0)
  await exit()
  await menu(/切换灵堂/)
  await tap(/张建国/)
  await tap('回到小屋')
  await tap('返回')
  await page.getByRole('heading',{name:/本机签到/}).waitFor({timeout:5000})
  await page.reload()
  await page.getByText('回忆小屋').first().click({ timeout: 5000 })
  await tap(/庄重祭拜/)
  await button('查看张建国的纪念像').waitFor({ timeout: 5000 })
  await count('.hall-bundle', 2)
  await tap('打开留言簿')
  await page.getByText('展信安好').waitFor({ timeout: 3000 })
  await exit()
  await menu('整理供桌')
  await tap('确认整理')
  await page.getByText('今天想您了。').waitFor({ timeout: 3000 })
  await exit()
  await count('.hall-bundle', 0)
  await count('.hall-bouquet', 0)
  await tap('回到小屋')
  await tap('返回')
  await page.getByRole('heading',{name:/本机签到/}).waitFor({timeout:5000})
  console.log('  ✓ hall gestures, elapsed time, books, memorial isolation and persistence verified')
}

// Use a fresh browser context so the stress fixture never leaks into the normal smoke test.
export async function checkCrowdedHall(browser, url) {
  const page = await browser.newPage({ viewport: { width: 320, height: 568 }, reducedMotion: 'reduce' })
  try {
    await page.goto(url + '/?hall=2')
    await page.getByText(/庄重祭拜/).click()
    await page.getByText('李秀英之灵位', { exact: true }).waitFor({ timeout: 5000 })
    await page.goto(url)
    await page.evaluate(() => {
      const events = []
      for (let i = 0; i < 100; i++) {
        for (const kind of ['incense', 'flowers']) {
          const createdAt = Date.now() - i * 24000
          events.push({
            kind, id: kind + i, visitorId: String(i), visitorName: '亲友', memorialId: '1',
            flower: 'lily', message: '花签' + i, createdAt,
            expiresAt: createdAt + (kind === 'incense' ? 45 * 60000 : 7 * 86400000),
          })
        }
      }
      localStorage.setItem('sileme:hall:v1:1', JSON.stringify(events))
    })
    await page.getByText('回忆小屋').first().click({ timeout: 5000 })
    await page.getByText(/庄重祭拜/).click()
    await page.locator('.hall-censer').waitFor({ timeout: 5000 })
    assert.equal(await page.locator('.hall-bundle i').count(), 21)
    assert.equal(await page.locator('.hall-bouquet').count(), 8)
    await page.getByRole('button', { name: '翻阅桌上花签' }).click({ timeout: 3000 })
    assert.equal(await page.locator('.hall-log h3').count(), 100)
    await page.getByRole('button', { name: '关闭', exact: true }).click({ timeout: 3000 })
    await page.getByRole('button', { name: '叩首' }).click({ timeout: 3000 })
    assert.equal(await page.locator('.hall-visitor').count(), 0)
    await page.getByText('行了一次叩首礼').waitFor({ timeout: 2000 })
    console.log('  ✓ crowded hall, complete flower tags and reduced motion verified')
  } finally {
    await page.close()
  }
}
