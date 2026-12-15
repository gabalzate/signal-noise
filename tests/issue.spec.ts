import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

async function audit(page: Page) {
  await page.evaluate(() => document.fonts.ready)
  const {violations} = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
  expect(violations.map(v => [v.id, v.nodes.map(n => [n.target,n.failureSummary])])).toEqual([])
  await fits(page)
}

async function fits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
}

for (const [width, height] of [[320,640],[390,844],[768,1024],[1024,768],[1440,900]]) {
  test('Cover, index and reader at ' + width, async ({page}) => {
    await page.setViewportSize({width,height})
    await page.emulateMedia({reducedMotion:'reduce'})
    const errors: string[] = []
    const origins = new Set<string>()
    page.on('request', request => { origins.add(new URL(request.url()).origin) })
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
    await page.goto('./')
    await expect(page.getByRole('heading', {level:1})).toHaveText('SIGNAL / NOISE')
    await audit(page)
    await expect(page.locator('.cover-action')).toBeInViewport()
    await expect(page.locator('.cover-art img')).toBeVisible()
    for (let i = 0; i < 3; i++) {
      await page.getByRole('button',{name:'Next featured story'}).click()
      await fits(page)
      if (width < 701) {
        const gap = await page.evaluate(() => {
          const range = new Range()
          range.selectNodeContents(document.querySelector('.cover .eyebrow')!)
          return document.querySelector('.slide-controls')!.getBoundingClientRect().left - range.getBoundingClientRect().right
        })
        expect(gap).toBeGreaterThan(0)
      }
    }
    await page.getByRole('link', {name:'Read story'}).click()
    await expect(page.locator('article h1')).toHaveText('The Internet Is Becoming a Place Without People')
    await audit(page)
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
    await page.getByRole('button',{name:'Larger text'}).click()
    await fits(page)
    await page.getByRole('button',{name:'Dark mode'}).click()
    if (width === 390 || width === 1440) await audit(page)
    await page.getByRole('button',{name:'Enlarge illustration'}).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()
    await page.locator('#replies').focus()
    await page.keyboard.press('ArrowLeft')
    await expect(page.locator('.feed .feed-grid .person')).toHaveCount(30)
    await page.getByRole('navigation').getByText('Index').click()
    await page.getByRole('button',{name:'Compact list'}).click()
    await expect(page.locator('.contents-list a')).toHaveCount(6)
    await fits(page)
    if (width === 390 || width === 1440) await audit(page)
    await page.locator('.story-05').click()
    await expect(page.locator('article h1')).toHaveText('In Praise of the Blinking Cursor')
    await page.goBack()
    await expect(page.locator('.contents-list')).toBeInViewport()
    expect(errors).toEqual([])
    expect([...origins]).toEqual([new URL(page.url()).origin])
  })
}

test('Keyboard navigation, deep links, themes and error recovery', async ({page, context}) => {
  await context.grantPermissions(['clipboard-write','clipboard-read'])
  await page.goto('./')
  await page.keyboard.press('Tab')
  await expect(page.locator('.skip-link')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await page.getByRole('button',{name:'Next featured story'}).focus()
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('.cover-link')).toHaveText('A Voice of One’s Own')
  await page.keyboard.press('ArrowRight')
  await page.locator('.cover-link').focus()
  await page.keyboard.press('Enter')
  await page.getByRole('button',{name:'Copy article link'}).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(page.url())
  await page.reload()
  await expect(page.locator('article h1')).toContainText('Without People')
  await page.getByRole('navigation').getByText('About').click()
  await audit(page)
  await page.getByRole('button',{name:'Dark mode'}).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
  await page.goto('./#/unknown')
  await page.getByText('Return to cover').click()
  await expect(page.locator('.masthead')).toBeVisible()
})

test('All six stories can be read in sequence', async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  await page.goto('./')
  await page.getByRole('link',{name:'Read story'}).click()
  const stories = new Set<string>()
  for (let i=0; i<6; i++) {
    await expect(page.locator('article p').first()).toBeVisible()
    await fits(page)
    stories.add(await page.locator('article h1').innerText())
    await page.locator('.up-next').click()
  }
  expect(stories.size).toBe(6)
  await expect(page.locator('article h1')).toContainText('Without People')
})
