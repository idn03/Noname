import { expect, test } from '@playwright/test';

test('card catalog shows categories and their challenge lists', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/cards');

  await expect(page.getByRole('heading', { name: 'THẺ BÀI' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Quay lại/ })).toHaveCount(0);
  const musicCard = page.getByRole('button', { name: /Thẻ Âm Nhạc/ });
  await expect(musicCard).toBeVisible();
  await musicCard.click();

  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Danh sách thử thách' })).toBeVisible();
  await expect(page.getByText('Kể tên mười nhạc cụ dân tộc trong mười giây.')).toBeVisible();
  await page.getByRole('button', { name: 'Đóng bảng thử thách' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
});
