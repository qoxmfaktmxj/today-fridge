import { chromium } from 'playwright'
import { fileURLToPath } from 'url'
import path from 'path'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const screenshotsDir = path.join(__dirname, '../docs/screenshots')
fs.mkdirSync(screenshotsDir, { recursive: true })

const SAMPLE_DATA = JSON.stringify([
  { id: 1, name: '우유', category: '유제품', quantity: 1, storageType: '냉장', expireDate: '2026-03-27', memo: '아침용', isConsumed: false, createdAt: '2026-03-20T10:00:00' },
  { id: 2, name: '달걀', category: '유제품', quantity: 10, storageType: '냉장', expireDate: '2026-03-28', memo: '', isConsumed: false, createdAt: '2026-03-21T09:00:00' },
  { id: 3, name: '시금치', category: '채소', quantity: 1, storageType: '냉장', expireDate: '2026-03-27', memo: '무침용', isConsumed: false, createdAt: '2026-03-22T11:00:00' },
  { id: 4, name: '닭가슴살', category: '육류', quantity: 2, storageType: '냉동', expireDate: '2026-04-10', memo: '다이어트용', isConsumed: false, createdAt: '2026-03-18T14:00:00' },
  { id: 5, name: '두부', category: '가공식품', quantity: 1, storageType: '냉장', expireDate: '2026-03-30', memo: '', isConsumed: false, createdAt: '2026-03-23T08:00:00' },
  { id: 6, name: '오렌지주스', category: '음료', quantity: 1, storageType: '냉장', expireDate: '2026-03-25', memo: '', isConsumed: false, createdAt: '2026-03-19T16:00:00' },
  { id: 7, name: '사과', category: '과일', quantity: 5, storageType: '냉장', expireDate: '2026-04-02', memo: '', isConsumed: false, createdAt: '2026-03-24T10:00:00' },
  { id: 8, name: '된장', category: '양념', quantity: 1, storageType: '실온', expireDate: '2026-06-01', memo: '', isConsumed: true, createdAt: '2026-03-10T12:00:00' },
])

async function injectData(page) {
  await page.evaluate((data) => {
    localStorage.setItem('today-fridge-items', data)
  }, SAMPLE_DATA)
}

async function main() {
  const browser = await chromium.launch()

  // ── 01-home.png ───────────────────────────────────────────
  {
    const page = await browser.newPage()
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('http://localhost:5174/')
    await injectData(page)
    await page.reload()
    await page.waitForSelector('.intro-title')
    await page.waitForTimeout(400)
    await page.screenshot({ path: path.join(screenshotsDir, '01-home.png'), fullPage: true })
    console.log('✓ 01-home.png')
    await page.close()
  }

  // ── 02-inventory.png ──────────────────────────────────────
  {
    const page = await browser.newPage()
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('http://localhost:5174/')
    await injectData(page)
    await page.goto('http://localhost:5174/inventory')
    await page.waitForSelector('.view-title')
    await page.waitForTimeout(400)
    await page.screenshot({ path: path.join(screenshotsDir, '02-inventory.png'), fullPage: true })
    console.log('✓ 02-inventory.png')
    await page.close()
  }

  // ── 03-add-modal.png ──────────────────────────────────────
  {
    const page = await browser.newPage()
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('http://localhost:5174/')
    await injectData(page)
    await page.goto('http://localhost:5174/inventory')
    await page.waitForSelector('.btn-add')
    await page.click('.btn-add')
    await page.waitForSelector('.modal-box')
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(screenshotsDir, '03-add-modal.png') })
    console.log('✓ 03-add-modal.png')
    await page.close()
  }

  // ── 04-filtered-state.png ─────────────────────────────────
  {
    const page = await browser.newPage()
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('http://localhost:5174/')
    await injectData(page)
    await page.goto('http://localhost:5174/inventory')
    await page.waitForSelector('.status-tab')
    // Click "긴급" tab
    const tabs = await page.locator('.status-tab').all()
    for (const tab of tabs) {
      const text = await tab.textContent()
      if (text && text.trim().startsWith('긴급')) {
        await tab.click()
        break
      }
    }
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(screenshotsDir, '04-filtered-state.png'), fullPage: true })
    console.log('✓ 04-filtered-state.png')
    await page.close()
  }

  // ── 05-mobile-view.png ────────────────────────────────────
  {
    const page = await browser.newPage()
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('http://localhost:5174/')
    await injectData(page)
    await page.reload()
    await page.waitForSelector('.intro-title')
    await page.waitForTimeout(400)
    await page.screenshot({ path: path.join(screenshotsDir, '05-mobile-view.png'), fullPage: true })
    console.log('✓ 05-mobile-view.png')
    await page.close()
  }

  await browser.close()
  console.log('\n모든 스크린샷 저장 완료!')
}

main().catch((e) => { console.error(e); process.exit(1) })
