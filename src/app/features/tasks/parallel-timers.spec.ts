import { signal, WritableSignal } from '@angular/core';
import { DEFAULT_TASK, Task, TaskState } from './task.model';
import { ParallelTimers } from './parallel-timers';

describe('ParallelTimers', () => {
  const task = (id: string, changes: Partial<Task> = {}): Task => ({
    ...DEFAULT_TASK,
    projectId: 'p1',
    id,
    ...changes,
  });
  const day = '2026-12-21';
  const setup = (): {
    primary: WritableSignal<string | null>;
    entities: WritableSignal<TaskState['entities']>;
    timers: ParallelTimers;
    reconcile: () => void;
    flush: jasmine.Spy;
  } => {
    const primary = signal<string | null>(null);
    const entities = signal<TaskState['entities']>({
      a: task('a'),
      b: task('b'),
      c: task('c'),
    });
    const flush = jasmine.createSpy('flush');
    const timers = new ParallelTimers(primary, entities, (id) => primary.set(id), flush);
    const reconcile = (): void =>
      timers.reconcile({ entities: entities(), currentTaskId: primary() } as TaskState);
    return { primary, entities, timers, reconcile, flush };
  };

  it('starts once per id, hands off and never credits an id twice', () => {
    const { primary, timers, reconcile } = setup();
    for (const id of ['a', 'a', 'b', 'b', 'c']) expect(timers.start(id)).toBeTrue();
    expect(primary()).toBe('a');
    expect(timers.tick(task('a'), 1000, day).map((t) => t.id)).toEqual(['a', 'b', 'c']);
    expect(timers.stop('a')).toBeTrue();
    reconcile();
    expect(primary()).toBe('b');
    expect(timers.tick(task('b'), 1000, day).map((t) => t.id)).toEqual(['b', 'c']);
  });

  it('flushes on an individual pause and clears on global stop', () => {
    const { primary, timers, reconcile, flush } = setup();
    ['a', 'b', 'c'].forEach((id) => timers.start(id));
    timers.stop('c');
    expect(flush).toHaveBeenCalledTimes(1);
    expect([...timers.ids()]).toEqual(['b']);
    primary.set(null);
    reconcile();
    primary.set('a');
    expect(timers.tasks()).toEqual([]);
  });

  it('prunes completed, deleted and newly parent tasks and rejects them on restart', () => {
    const { timers, reconcile, entities } = setup();
    ['a', 'b', 'c'].forEach((id) => timers.start(id));
    entities.set({
      a: task('a'),
      b: task('b', { isDone: true }),
      c: task('c', { subTaskIds: ['d'] }),
    });
    reconcile();
    expect(timers.tasks()).toEqual([]);
    for (const id of ['b', 'c', 'missing']) expect(timers.start(id)).toBeFalse();
    entities.set({ a: task('a'), b: task('b') });
    timers.start('b');
    entities.set({ a: task('a') });
    reconcile();
    expect(timers.ids().size).toBe(0);
  });

  it('caps idle correction at the time this timer earned on its last logical day', () => {
    const { timers } = setup();
    timers.start('a');
    timers.start('b');
    timers.tick(task('a'), 3500, day);
    timers.tick(task('a'), 1200, '2026-12-22');
    expect(timers.idleAdjustments(2000)).toEqual([
      { id: 'b', date: '2026-12-22', duration: 1200 },
    ]);
    timers.stop('b');
    expect(timers.idleAdjustments(2000)).toEqual([]);
  });
});
