import { expect, test } from '../../fixtures/test.fixture';

for (const mobile of [false, true]) {
  test(`jumping forward a week brings the selected ${mobile ? 'mobile day' : 'desktop column'} into view`, async ({
    page,
    plannerPage,
    workViewPage,
  }) => {
    await workViewPage.waitForTaskList();
    if (mobile) {
      await page.setViewportSize({ width: 390, height: 780 });
      await page.locator('mobile-bottom-nav .tour-planner').click();
    } else {
      await plannerPage.navigateToPlanner();
    }
    const first = page.locator('planner-day').first();
    const start = await first.getAttribute('data-day');
    const nextWeek = new Date(`${start}T00:00:00Z`);
    nextWeek.setUTCDate(nextWeek.getUTCDate() + 7);
    const target = page.locator(
      `planner-day[data-day="${nextWeek.toISOString().slice(0, 10)}"]`,
    );
    await expect(target).not.toBeInViewport();
    const heading = mobile ? page.locator('planner-calendar-nav') : first;
    await heading.getByTitle('Jump to date').click();
    const activeDay = page.locator('mat-calendar .mat-calendar-body-active');
    await expect(activeDay).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(activeDay).toHaveText(String(nextWeek.getUTCDate()));
    await expect(activeDay).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('mat-calendar')).toBeHidden();
    await expect(target.locator('.day-title')).toBeInViewport();
    await expect(first).not.toBeInViewport();
  });
}
