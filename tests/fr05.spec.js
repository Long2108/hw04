const { test, expect } = require('@playwright/test');
const cases = require('../data/fr05.json');
for (const c of cases) test(`${c.id} ${c.scenario}`, async ({ page }) => {
  if (c.kind === 'loading') {
    await page.route('**/api/products?*', async route => { await new Promise(r => setTimeout(r, 500)); await route.continue(); });
    await page.goto('/'); await expect(page.getByRole('heading', {name:'Danh sách sản phẩm'})).toBeVisible(); return;
  }
  if (c.kind === 'empty-db') await page.route('**/api/products?*', route => route.fulfill({json:[]}));
  await page.goto('/'); const search=page.getByPlaceholder('Tìm kiếm...');
  if (c.kind==='search'||c.kind==='xss') {
    await search.fill(c.query); await page.getByRole('button',{name:'Tìm'}).click();
    if(c.kind==='search'){ await expect(page.locator('main img')).toHaveCount(c.expectedCount); if(c.expectedName) await expect(page.getByRole('heading',{name:c.expectedName})).toBeVisible(); }
    else {
      await expect.poll(()=>page.evaluate(()=>window.__hw04xss)).toBeUndefined();
      const echoedQuery=page.locator('main span').last();
      await expect(echoedQuery).toHaveText(c.query);
      await expect(echoedQuery).toHaveJSProperty('childElementCount',0);
      await expect(page.locator('main script, main img[onerror], main [onclick]')).toHaveCount(0);
    }
    return;
  }
  if(c.kind==='empty-db'){await expect(page.locator('main img')).toHaveCount(0);return;}
  if(c.kind==='list'){await expect(page.locator('main img')).toHaveCount(c.expectedCount);return;}
  if(c.kind==='image'){const img=page.locator('main img').first();await expect(img).toBeVisible();await expect(img).toHaveAttribute('src',/https?:/);return;}
  if(c.kind==='alt'){for(const img of await page.locator('main img').all())await expect(img).toHaveAttribute('alt',/.+/);return;}
  if(c.kind==='heading'){await expect(page.locator('main h1')).toHaveCount(1);return;}
});
