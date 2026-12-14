# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr05.spec.js >> TC-FR05-11 Product image has descriptive alt text
- Location: tests\fr05.spec.js:3:24

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: locator('main img').first()
Expected pattern: /.+/
Received string:  ""
Timeout: 2000ms

Call log:
  - Expect "toHaveAttribute" locator('main img').first() with timeout 2000ms
  - waiting for locator('main img').first()
    21 × locator resolved to <img alt="" class="w-full h-48 object-cover mb-4 rounded" src="https://placehold.co/300x300/png?text=iPhone+15"/>
       - unexpected value ""

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - link "EShop" [ref=e5]:
      - /url: ""
    - navigation [ref=e6]:
      - link "Giỏ hàng" [ref=e7]:
        - /url: cart
      - link "Đăng nhập" [ref=e8]:
        - /url: login
      - link "Đăng ký" [ref=e9]:
        - /url: register
  - main [ref=e10]:
    - generic [ref=e11]:
      - generic [ref=e12]:
        - heading "Danh sách sản phẩm" [level=1] [ref=e13]
        - generic [ref=e14]:
          - textbox "Tìm kiếm..." [ref=e15]
          - button "Tìm" [ref=e16] [cursor=pointer]
      - generic [ref=e17]:
        - generic [ref=e18]:
          - heading "iPhone 15 Pro Max" [level=2] [ref=e19]
          - paragraph [ref=e20]: 30,000,000 VND
          - generic [ref=e21]:
            - link "Xem chi tiết" [ref=e22]:
              - /url: product/1
            - button "Thêm vào giỏ" [ref=e23] [cursor=pointer]
        - generic [ref=e24]:
          - heading "Samsung Galaxy S24 Ultra" [level=2] [ref=e25]
          - paragraph [ref=e26]: 28,000,000 VND
          - generic [ref=e27]:
            - link "Xem chi tiết" [ref=e28]:
              - /url: product/2
            - button "Thêm vào giỏ" [ref=e29] [cursor=pointer]
        - generic [ref=e30]:
          - heading "MacBook Pro M3" [level=2] [ref=e31]
          - paragraph [ref=e32]: 45,000,000 VND
          - generic [ref=e33]:
            - link "Xem chi tiết" [ref=e34]:
              - /url: product/3
            - button "Thêm vào giỏ" [ref=e35] [cursor=pointer]
        - generic [ref=e36]:
          - heading "Tai nghe AirPods Pro 2" [level=2] [ref=e37]
          - paragraph [ref=e38]: 6,000,000 VND
          - generic [ref=e39]:
            - link "Xem chi tiết" [ref=e40]:
              - /url: product/4
            - button "Thêm vào giỏ" [ref=e41] [cursor=pointer]
        - generic [ref=e42]:
          - heading "Bàn phím cơ Keychron Q1" [level=2] [ref=e43]
          - paragraph [ref=e44]: 4,000,000 VND
          - generic [ref=e45]:
            - link "Xem chi tiết" [ref=e46]:
              - /url: product/5
            - button "Thêm vào giỏ" [ref=e47] [cursor=pointer]
      - heading "Hiển thị 5 sản phẩm" [level=1] [ref=e48]
  - contentinfo [ref=e49]: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const cases = require('../data/fr05.json');
  3  | for (const c of cases) test(`${c.id} ${c.scenario}`, async ({ page }) => {
  4  |   if (c.kind === 'loading') {
  5  |     await page.route('**/api/products?*', async route => { await new Promise(r => setTimeout(r, 500)); await route.continue(); });
  6  |     await page.goto('/'); await expect(page.getByRole('heading', {name:'Danh sách sản phẩm'})).toBeVisible(); return;
  7  |   }
  8  |   if (c.kind === 'empty-db') await page.route('**/api/products?*', route => route.fulfill({json:[]}));
  9  |   await page.goto('/'); const search=page.getByPlaceholder('Tìm kiếm...');
  10 |   if (c.kind==='search'||c.kind==='xss') {
  11 |     await search.fill(c.query); await page.getByRole('button',{name:'Tìm'}).click();
  12 |     if(c.kind==='search'){ await expect(page.locator('main img')).toHaveCount(c.expectedCount); if(c.expectedName) await expect(page.getByRole('heading',{name:c.expectedName})).toBeVisible(); }
  13 |     else {
  14 |       await expect.poll(()=>page.evaluate(()=>window.__hw04xss)).toBeUndefined();
  15 |       const echoedQuery=page.locator('main .mb-4 span');
  16 |       await expect(echoedQuery).toHaveText(c.query);
  17 |       await expect(echoedQuery).toHaveJSProperty('childElementCount',0);
  18 |       await expect(page.locator('main script, main img[onerror], main [onclick]')).toHaveCount(0);
  19 |     }
  20 |     return;
  21 |   }
  22 |   if(c.kind==='empty-db'){await expect(page.locator('main img')).toHaveCount(0);return;}
  23 |   if(c.kind==='list'){await expect(page.locator('main img')).toHaveCount(c.expectedCount);return;}
  24 |   if(c.kind==='image'){const img=page.locator('main img').first();await expect(img).toBeVisible();await expect(img).toHaveAttribute('src',/https?:/);return;}
> 25 |   if(c.kind==='alt'){for(const img of await page.locator('main img').all())await expect(img).toHaveAttribute('alt',/.+/);return;}
     |                                                                                              ^ Error: expect(locator).toHaveAttribute(expected) failed
  26 |   if(c.kind==='heading'){await expect(page.locator('main h1')).toHaveCount(1);return;}
  27 | });
  28 | 
```