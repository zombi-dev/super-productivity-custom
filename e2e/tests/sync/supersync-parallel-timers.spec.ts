import { readFileSync } from 'node:fs';
import { ImportPage } from '../../pages/import.page';
import { test, expect } from '../../fixtures/supersync.fixture';
import { serveReleasedClientAssets } from '../../utils/released-client-assets';
import {
  createTestUser,
  getSuperSyncConfig,
  createSimulatedClient,
  closeClient,
  waitForTask,
  getTaskElement,
  startTimeTracking,
  stopTimeTracking,
  type SimulatedE2EClient,
} from '../../utils/supersync-helpers';

// Use a user export on both clients. Release builds have no store inspector,
// and the IndexedDB snapshot can legitimately lag the operation log.
const totals = async (client: SimulatedE2EClient, names: string[]): Promise<number[]> => {
  const imex = new ImportPage(client.page);
  await imex.navigateToImportPage();
  const download = client.page.waitForEvent('download');
  await imex.exportBackupBtn.click();
  const {
    data,
  }: {
    data: { task: { entities: Record<string, { title: string; timeSpent: number }> } };
  } = JSON.parse(readFileSync(await (await download).path(), 'utf8'));
  const tasks = Object.values(data.task.entities);
  return names.map(
    (name) => tasks.find((task) => task.title.endsWith(name))?.timeSpent ?? 0,
  );
};

test('@supersync parallel timers sync both totals once, including a primary handoff', async ({
  browser,
  baseURL,
  testRunId,
}) => {
  const config = getSuperSyncConfig(await createTestUser(testRunId));
  const a = await createSimulatedClient(browser, baseURL!, 'A', testRunId);
  let b: SimulatedE2EClient | undefined;
  let released: Awaited<ReturnType<typeof serveReleasedClientAssets>> | undefined;
  try {
    await a.sync.setupSuperSync(config);
    const first = 'First-' + testRunId;
    const second = 'Second-' + testRunId;
    await a.workView.addTask(first);
    await a.workView.addTask(second);
    await startTimeTracking(a, first);
    const row = getTaskElement(a, second);
    await row.hover();
    await row.locator('.start-task-btn').click({ modifiers: ['Control'] });
    await expect(a.page.locator('task.isCurrent')).toHaveCount(2);
    await expect(
      a.page.locator('main-header button').filter({ hasText: '+1' }),
    ).toBeVisible();
    // Allow two genuine one-second timer ticks, including on release builds
    // where the live store inspector is disabled.
    await a.page.waitForTimeout(2300);
    await stopTimeTracking(a, first);
    await expect(row).toHaveClass(/isCurrent/);
    await stopTimeTracking(a, second);
    await expect(a.page.locator('task.isCurrent')).toHaveCount(0);
    await a.sync.syncAndWait();
    const recorded = await totals(a, [first, second]);
    expect(recorded[0]).toBeGreaterThan(0);
    expect(recorded[1]).toBeGreaterThan(0);
    // The receiver only needs ordinary tracked-time ops. Exercise that contract
    // against a published client when its unmodified bundle is available.
    const assets = process.env.COMPAT_OLD_ASSETS;
    if (assets) {
      released = await serveReleasedClientAssets({ old: assets, new: assets }, 0);
    }
    b = await createSimulatedClient(browser, released?.url ?? baseURL!, 'B', testRunId, {
      serviceWorkers: released ? 'block' : 'allow',
    });
    await b.sync.setupSuperSync(config);
    await b.sync.syncAndWait();
    await waitForTask(b.page, first);
    await waitForTask(b.page, second);
    await expect(b.page.locator('task.isCurrent')).toHaveCount(0);
    await b.sync.syncAndWait();
    expect(await totals(b, [first, second])).toEqual(recorded);
  } finally {
    if (b) await closeClient(b);
    await released?.close();
    await closeClient(a);
  }
});
