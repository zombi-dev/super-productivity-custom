import { cssSelectors } from '../../constants/selectors';
import { expect, test } from '../../fixtures/test.fixture';
import { fillMarkdownEditor, openNotesEditor } from '../../utils/markdown-editor';

test('Today and checklist icons line up without clipping the sun or its label', async ({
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
  await fillMarkdownEditor(editor, '- [ ] Item');
  await editor.locator('.cm-content').blur();
  await row.locator(cssSelectors.DETAIL_PANEL_BTN).click();
  await expect(row.locator('.checklist-progress-btn .progress-badge')).toHaveText('0/1');
  await page.evaluate(() => document.fonts.ready);

  const layout = await row.evaluate((task) => {
    const icon = task.querySelector('.schedule-btn mat-icon')!;
    const sun = icon.getBoundingClientRect();
    const checklist = task
      .querySelector('.checklist-progress-btn mat-icon')!
      .getBoundingClientRect();
    const date = task.querySelector('.schedule-btn .time-badge')!.getBoundingClientRect();
    const count = task
      .querySelector('.checklist-progress-btn .progress-badge')!
      .getBoundingClientRect();
    const center = (rect: DOMRect): number => (rect.top + rect.bottom) / 2;
    const button = task.querySelector('.schedule-btn')!.getBoundingClientRect();
    return {
      offset: Math.abs(center(sun) - center(checklist)),
      labelOffset: Math.abs(center(date) - center(count)),
      mask: getComputedStyle(icon).maskImage,
      gap: date.top - sun.bottom,
      contained: sun.top >= button.top && date.bottom <= button.bottom,
    };
  });
  expect(layout.offset).toBeLessThanOrEqual(1);
  expect(layout.labelOffset).toBeLessThanOrEqual(1);
  expect(layout.mask).toBe('none');
  expect(layout.gap).toBeGreaterThanOrEqual(0);
  expect(layout.contained).toBe(true);
});
