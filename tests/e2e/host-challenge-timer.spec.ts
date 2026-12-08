import { expect, test } from '@playwright/test';

test('Host sets challenge duration in thirty-second steps', async ({ page }, testInfo) => {
  test.setTimeout(60_000);
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('requestfailed', (request) => errors.push(`${request.url()}: ${request.failure()?.errorText}`));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const create = page.getByRole('button', { name: 'TẠO', exact: true });
  await expect(create).toBeEnabled();
  await create.dispatchEvent('pointerdown', { button: 0, pointerId: 1, pointerType: 'mouse' });
  await page.waitForTimeout(3100);
  const start = page.getByRole('button', { name: 'CHƠI', exact: true });
  await expect(start).toBeVisible();
  await start.click();
  const confirmation = page.getByRole('button', { name: 'Xác nhận', exact: true });
  if (await confirmation.isVisible().catch(() => false)) await confirmation.click();

  const management = page.getByRole('main', { name: 'Quản lý trận đấu' });
  await expect(management).toBeVisible({ timeout: 35_000 });
  const timerGroup = page.getByRole('group', { name: 'Thời lượng thử thách' });
  await expect(timerGroup).toHaveCSS('position', 'absolute');
  const desktopBox = await timerGroup.boundingBox();
  expect(desktopBox && desktopBox.x > 640).toBe(true);
  const footer = page.getByRole('navigation', { name: 'Điều khiển trận đấu' });
  const footerBox = await footer.boundingBox();
  expect(desktopBox && footerBox && Math.abs(desktopBox.y + desktopBox.height - footerBox.y - footerBox.height) < 4).toBe(true);
  const timer = timerGroup.locator('output');
  const startTimer = page.getByRole('button', { name: 'Bắt đầu đếm', exact: true });
  await expect(timer).toHaveText('0:00');
  await page.screenshot({ path: testInfo.outputPath('host-challenge-timer-desktop.png'), fullPage: true });

  await page.getByRole('button', { name: 'Tăng thời lượng thử thách' }).click();
  await expect(timer).toHaveText('0:30');
  await page.clock.install();
  await startTimer.click();
  await expect(page.getByRole('button', { name: 'Đang đếm…' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Tăng thời lượng thử thách' })).toBeDisabled();
  await page.clock.runFor(1000);
  await expect(timer).toHaveText('0:29');
  await page.clock.runFor(29_000);
  await expect(timer).toHaveText('0:00');
  await expect(startTimer).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Giảm thời lượng thử thách' })).toBeDisabled();

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileBox = await timerGroup.boundingBox();
  expect(mobileBox && mobileBox.x + mobileBox.width <= 390).toBe(true);
  await expect(timerGroup).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(timerGroup).toHaveCSS('border-top-width', '0px');
  await page.screenshot({ path: testInfo.outputPath('host-challenge-timer-mobile.png'), fullPage: true });
  expect(errors).toEqual([]);
  await testInfo.attach('browser-errors', { body: JSON.stringify(errors), contentType: 'application/json' });

  await page.getByRole('button', { name: 'Hủy trận', exact: true }).click();
  await page.getByRole('button', { name: 'Xác nhận', exact: true }).click();
  await expect(page.getByRole('button', { name: 'TẠO', exact: true })).toBeVisible();
});
