import { cssSelectors } from '../../constants/selectors';
import { expect, test } from '../../fixtures/test.fixture';
import { markdownEditor, openNotesEditor } from '../../utils/markdown-editor';

test('Today and checklist badges overlay the centered 24px task icons', async ({
  page,
  taskPage,
  workViewPage,
}) => {
  await workViewPage.gotoInbox();
  const title = 'Scheduled checklist';
  await workViewPage.addTask(title + ' @today', false, title);
  const row = taskPage.getTaskByText(title);
  const schedule = row.locator('.schedule-btn');
  await expect(schedule.locator('mat-icon')).toHaveText('wb_sunny');

  await taskPage.openTaskDetail(row);
  const editor = await openNotesEditor(page.locator(cssSelectors.DETAIL_PANEL));
  const notes = Array.from(
    { length: 183 },
    (_, i) => `- [${i < 49 ? 'x' : ' '}] Item ${i}`,
  ).join('\n');
  await markdownEditor(editor).click();
  await markdownEditor(editor).press('ControlOrMeta+a');
  await page.keyboard.insertText(notes);
  await markdownEditor(editor).blur();
  await row.locator(cssSelectors.DETAIL_PANEL_BTN).click();
  await expect(row.locator('.checklist-progress-btn .progress-badge')).toHaveText(
    '49/183',
  );
  await page.evaluate(() => document.fonts.ready);

  // A pair of icons can line up with each other and still both sit too high.
  // Measure each against its own button, as in the original desktop app.
  const checkBadge = async (selector: string, badge: string): Promise<void> => {
    const layout = await row.locator(selector).evaluate((button, label) => {
      const box = button.getBoundingClientRect();
      const icon = button.querySelector('mat-icon')!;
      const glyph = icon.getBoundingClientRect();
      const text = button.querySelector(label)!.getBoundingClientRect();
      return {
        size: [glyph.width, glyph.height],
        centerOffset: (glyph.top + glyph.bottom - box.top - box.bottom) / 2,
        labelOffset: (text.top + text.bottom - box.top - box.bottom) / 2,
        mask: getComputedStyle(icon).maskImage,
      };
    }, badge);
    expect(layout.size).toEqual([24, 24]);
    expect(Math.abs(layout.centerOffset)).toBeLessThanOrEqual(0.5);
    expect(layout.labelOffset).toBeCloseTo(12, 0);
    expect(layout.mask).not.toBe('none');
  };
  await checkBadge('.schedule-btn', '.time-badge');
  await checkBadge('.checklist-progress-btn', '.progress-badge');

  // Today suppresses its own date, leaving the checklist by itself.
  await page.goto('/#/tag/TODAY/tasks');
  await expect(schedule).toHaveCount(0);
  await expect(row).toHaveCount(1);
  await expect(row.locator('.checklist-progress-btn .progress-badge')).toHaveText(
    '49/183',
  );
  await checkBadge('.checklist-progress-btn', '.progress-badge');
});
