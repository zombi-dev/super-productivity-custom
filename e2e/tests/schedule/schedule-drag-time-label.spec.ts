import { expect, test } from '../../fixtures/test.fixture';

// The AM/PM range and duration can be wider than a day in the phone week view.
test.use({ locale: 'en-US' });

test('keeps the drag time visible on the first day of a narrow week (#12965)', async ({
  page,
  workViewPage,
}) => {
  await workViewPage.waitForTaskList();
  await page.getByRole('menuitem', { name: 'Schedule', exact: true }).click();
  await page.setViewportSize({ width: 374, height: 800 });
  await page.getByRole('button', { name: 'View Week' }).click();
  const day = page.locator('schedule-week .col:not(.end-of-day)[data-day]').first();
  await day.click({
    position: { x: 40, y: await day.evaluate((el) => el.clientHeight / 2) },
  });
  const input = page.getByRole('combobox', { name: 'Schedule task...' });
  await input.fill('Read chapters 30m');
  await input.press('Enter');
  const block = page
    .locator('schedule-event.ScheduledTask')
    .filter({ hasText: 'Read chapters' });
  await block.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  const box = (await block.boundingBox())!;
  const halfWidth = box.width / 2;
  const halfHeight = box.height / 2;
  const x = box.x + halfWidth;
  const y = box.y + halfHeight;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + 70, { steps: 12 });
  const label = page.locator('schedule-week .drag-preview-time-badge');
  await expect(label).toContainText(/[AP]M.*[AP]M/);
  // The preview scales by 1.02. Check both edges directly to avoid rounding
  // of the intersection ratio for fractional pixels.
  const bounds = (await label.boundingBox())!;
  expect(bounds.x).toBeGreaterThanOrEqual(0);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.mouse.up();
});
