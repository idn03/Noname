import { expect, test } from '@playwright/test';
import { io, type Socket } from 'socket.io-client';
import { LOBBY_EVENTS, type LobbyCommandReply } from '../../shared/lobby-contract';

test('Host starts with four connected players after confirming', async ({ page, baseURL }, testInfo) => {
  if (!baseURL) throw new Error('The browser test requires a configured baseURL.');
  const guests: Socket[] = [];
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('requestfailed', (request) => errors.push(`${request.url()}: ${request.failure()?.errorText}`));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'TẠO', exact: true }).click();
  const start = page.getByRole('button', { name: 'CHƠI', exact: true });
  await expect(start).toBeDisabled();
  await expect(page.getByText('Cần ít nhất 4 người chơi đang kết nối để bắt đầu.')).toBeVisible();

  try {
    for (let index = 0; index < 4; index++) {
      const guest = io(baseURL, { forceNew: true, autoConnect: false });
      guests.push(guest);
      await new Promise<void>((resolve, reject) => {
        guest.once('connect', resolve);
        guest.once('connect_error', reject);
        guest.connect();
      });
      const reply = await guest.timeout(5000).emitWithAck(LOBBY_EVENTS.join, { name: `Người chơi ${index + 1}` }) as LobbyCommandReply;
      expect(reply.ok).toBe(true);
      await expect(page.getByText(`${index + 1}/10 người chơi đã tham gia`)).toBeVisible();
      if (index < 3) await expect(start).toBeDisabled();
    }

    await expect(start).toBeEnabled();
    guests[3].disconnect();
    await expect(start).toBeDisabled();
    // Disconnected places remain in the roster and cannot satisfy the start minimum.
    const replacement = io(baseURL, { forceNew: true, autoConnect: false });
    guests.push(replacement);
    await new Promise<void>((resolve, reject) => {
      replacement.once('connect', resolve);
      replacement.once('connect_error', reject);
      replacement.connect();
    });
    expect((await replacement.timeout(5000).emitWithAck(LOBBY_EVENTS.join, { name: 'Người thay thế' }) as LobbyCommandReply).ok).toBe(true);
    await expect(start).toBeEnabled();
    await start.click();
    await expect(page.getByText('Bắt đầu với 4 người chơi?')).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath('four-player-confirmation.png') });
    await page.getByRole('button', { name: 'Xác nhận', exact: true }).click();
    await expect(page.locator('[data-team-roster="wolf"] li')).toHaveCount(2);
    await expect(page.locator('[data-team-roster="wolf"]')).toHaveCSS('color', 'rgb(0, 0, 0)');
    await expect(page.locator('[data-team-roster="sheep"] li')).toHaveCount(2);
    await page.screenshot({ path: testInfo.outputPath('two-players-per-team.png') });
    await page.getByRole('button', { name: 'Hủy trận', exact: true }).click();
    await page.getByRole('button', { name: 'Xác nhận', exact: true }).click();
    await expect(page.getByRole('button', { name: 'TẠO', exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  } finally {
    guests.forEach((guest) => { guest.disconnect(); });
    await testInfo.attach('browser-errors', { body: JSON.stringify(errors), contentType: 'application/json' });
  }
});
