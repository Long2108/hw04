const { test, expect } = require('@playwright/test');
const env = require('../data/environment.json');
const cases = require('../data/fr11.json');
const statusCases = cases.filter(c => c.kind === 'status');
function sampleOrders(count=1, status='pending') { return Array.from({length:count},(_,i)=>({id:900+i,total_amount:120000+i*1000,status,created_at:'2026-12-01 10:00:00'})); }
async function profileWithOrders(page, orders) {
  await page.addInitScript(() => localStorage.setItem('token','hw04-mocked-token'));
  await page.route('**/api/users/me', route => route.fulfill({json:{id:2,name:'Test User',email:env.user.email,phone:'',shipping_address:''}}));
  await page.route('**/api/orders/my-orders', route => route.fulfill({json:orders}));
  await page.goto('/profile');
}
for (const c of cases) test(`${c.id} ${c.scenario}`, async ({page,request}) => {
  if (c.kind==='guest') { await page.goto('/profile'); await expect(page.getByText('Vui lòng đăng nhập')).toBeVisible(); await expect(page.getByText('Lịch sử đơn hàng')).toHaveCount(0); return; }
  if (c.kind==='isolation') {
    const login=await request.post(`${env.apiUrl}/login`,{data:env.user});
    const {token}=await login.json();
    const created=await request.post(`${env.apiUrl}/checkout`,{headers:{Authorization:`Bearer ${token}`},data:{total_amount:777000,shipping_address:'isolation test'}});
    const {orderId}=await created.json();
    const ownerResponse=await request.get(`${env.apiUrl}/orders/${orderId}`,{headers:{Authorization:`Bearer ${token}`}});
    expect(ownerResponse.status(),'owner access is the positive control for this order').toBe(200);
    expect((await ownerResponse.json()).id).toBe(orderId);
    const orderUrl=`${env.apiUrl}/orders/${orderId}`;
    const response=await request.get(orderUrl);
    await page.goto(orderUrl);
    expect(response.status(), 'private order endpoint must deny unauthenticated access').toBe(401); return;
  }
  const orders = c.kind==='empty' ? [] : c.kind==='multiple' ? sampleOrders(3) : c.kind==='status' ? sampleOrders(1,c.status) : sampleOrders(1);
  await profileWithOrders(page,orders);
  await expect(page.getByRole('heading',{name:'Lịch sử đơn hàng'})).toBeVisible();
  if (c.kind==='empty') { await expect(page.getByText('Bạn chưa có đơn hàng nào.')).toBeVisible(); return; }
  if (c.kind==='multiple') { await expect(page.locator('tbody tr')).toHaveCount(3); return; }
  if (c.kind==='status') { await expect(page.getByText(c.label)).toBeVisible(); return; }
  if (c.kind==='fields') { const row=page.locator('tbody tr').first(); for (const text of ['#900','120,000','Chờ xác nhận']) await expect(row).toContainText(text); return; }
  if (c.kind==='color') { const badge=page.getByText('Chờ xác nhận'); await expect(badge).toHaveClass(/bg-yellow/); return; }
  await expect(page.locator('tbody tr')).toHaveCount(1);
});
