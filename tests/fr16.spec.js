const { test, expect } = require('@playwright/test');
const env = require('../data/environment.json');
const cases = require('../data/fr16.json');
async function adminLogin(page) {
  await page.goto(env.adminUrl);
  await page.getByPlaceholder('Email').fill(env.admin.email);
  await page.locator('input[type="password"]').fill(env.admin.password);
  await page.getByRole('button',{name:'Login'}).click();
  await page.getByText('Sản phẩm',{exact:true}).click();
  await expect(page.getByText('Import sản phẩm từ CSV')).toBeVisible();
}
for (const c of cases) test(`${c.id} ${c.scenario}`, async ({page,request}) => {
  await adminLogin(page);
  const input=page.locator('input[type="file"]');
  await input.setInputFiles({name:c.filename,mimeType:'text/csv',buffer:Buffer.from(c.csv)});
  const importButton=page.getByRole('button',{name:/Import \d+ sản phẩm/});
  await expect(importButton).toBeEnabled(); await importButton.click();
  const result=page.locator('.mt-2.p-3'); await expect(result).toBeVisible();
  if (c.expected==='success') await expect(result).toContainText('Import hoàn tất: 1/1');
  if (c.expected==='three') await expect(result).toContainText('3/3');
  if (c.expected==='reject-extension' || c.expected==='reject-header' || c.expected==='reject-malformed') {
    const firstRow=c.csv.split('\n')[1] || '';
    const name=firstRow.split(',')[0];
    if (name) {
      const products=await request.get(`${env.apiUrl}/products`);
      const rows=await products.json();
      expect(rows.some(p=>p.name===name), `${c.id} must not add a rejected row`).toBe(false);
    } else {
      await expect(result).toContainText(/Hàng 2|error|lỗi|không hợp lệ/i);
      await expect(result).not.toContainText('1/1');
    }
  }
  if (c.expected==='row-error' || c.expected==='error-report') await expect(result).toContainText(/Hàng|error|lỗi/i);
  if (c.expected==='row-error') {
    const attemptedName=(c.csv.split(/\r?\n/)[1]||'').split(',')[0].trim();
    if (attemptedName) {
      const products=await request.get(`${env.apiUrl}/products`);
      const rows=await products.json();
      expect(rows.some(p=>p.name===attemptedName),`${c.id} rejected product must not be persisted`).toBe(false);
    }
  }
  if (c.expected==='rollback') {
    const products=await request.get(`${env.apiUrl}/products`); const rows=await products.json();
    const attemptedNames=c.csv.split(/\r?\n/).slice(1).map(line=>line.split(',')[0].trim()).filter(Boolean);
    const persistedNames=rows.filter(p=>attemptedNames.includes(p.name)).map(p=>p.name);
    expect(persistedNames,`${c.id} must leave no partial rows after rollback`).toEqual([]);
  }
  if (c.expected==='success-description') {
    await expect(result).toContainText('1/1');
    const products=await request.get(`${env.apiUrl}/products`);
    const rows=await products.json();
    const imported=rows.find(p=>p.name===c.csv.split('\n')[1].split(',')[0]);
    expect(imported,`${c.id} product should be persisted`).toBeTruthy();
    expect(imported.description,`${c.id} should preserve a quoted comma`).toBe(c.expectedDescription);
  }
});
