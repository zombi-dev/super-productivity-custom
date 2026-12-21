import { computed, Signal, signal, untracked } from '@angular/core';
import { Task, TaskState } from './task.model';

const canTrack = (task: Task | undefined): task is Task =>
  !!task && !task.isDone && !task.wontDoOn && !task.subTaskIds.length;

/**
 * The primary task owns the clock, focus session, system controls and presence.
 * Extra timers exist on this device for this session only. Time is accumulated
 * and synced per task using the same actions as ordinary single-task tracking.
 */
export class ParallelTimers {
  private readonly _ids = signal<ReadonlySet<string>>(new Set());
  private readonly _elapsed = new Map<string, { date: string; duration: number }>();
  readonly ids = this._ids.asReadonly();
  readonly tasks = computed(() => {
    const ids = this.ids();
    if (!ids.size) return [];
    const entities = this._entities();
    return [...ids].map((id) => entities[id]).filter(canTrack);
  });

  constructor(
    private readonly _primary: Signal<string | null>,
    private readonly _entities: Signal<TaskState['entities']>,
    private readonly _select: (id: string) => void,
    private readonly _flush: () => void,
  ) {}

  start(id: string): boolean {
    const primary = this._primary();
    if (!canTrack(this._entities()[id])) return false;
    if (!primary) {
      this._select(id);
    } else if (primary !== id && !this.ids().has(id)) {
      this._ids.set(new Set([...this.ids(), id]));
    }
    return true;
  }

  /** A row can stop individually. Global pause clears the whole group. */
  stop(id: string): boolean {
    if (this._primary() === id) {
      const next = this.tasks()[0];
      if (!next) return false;
      this._select(next.id);
      return true;
    }
    if (!this.ids().has(id)) return false;
    this._drop([id]);
    this._flush();
    return true;
  }

  /** Prune synchronously, including during a stop/resume in one event loop turn. */
  reconcile(state: TaskState): void {
    const ids = untracked(this.ids);
    if (!ids.size) return;
    const primary = state.currentTaskId;
    const invalid = [...ids].filter(
      (id) => !primary || primary === id || !canTrack(state.entities[id]),
    );
    if (invalid.length) this._drop(invalid);
  }

  tick(primary: Task, duration: number, date: string): Task[] {
    const extra = this.tasks().filter((task) => task.id !== primary.id);
    for (const task of extra) {
      const prev = this._elapsed.get(task.id);
      this._elapsed.set(task.id, {
        date,
        duration: duration + (prev?.date === date ? prev.duration : 0),
      });
    }
    return [primary, ...extra];
  }

  /** Never deduct time from before the additional timer was started. */
  idleAdjustments(idleMs: number): { id: string; date: string; duration: number }[] {
    return [...this._elapsed].map(([id, { date, duration }]) => ({
      id,
      date,
      duration: Math.min(idleMs, duration),
    }));
  }

  private _drop(ids: string[]): void {
    const next = new Set(untracked(this.ids));
    for (const id of ids) {
      next.delete(id);
      this._elapsed.delete(id);
    }
    this._ids.set(next);
  }
}
