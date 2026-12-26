import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { MatDatepicker, MatDatepickerInput } from '@angular/material/datepicker';
import { TranslatePipe } from '@ngx-translate/core';
import { GlobalTrackingIntervalService } from '../../../core/global-tracking-interval/global-tracking-interval.service';
import { T } from '../../../t.const';
import { getDbDateStr } from '../../../util/get-db-date-str';
import { parseDbDateStr } from '../../../util/parse-db-date-str';

@Component({
  selector: 'planner-date-jump',
  templateUrl: './planner-date-jump.component.html',
  styleUrl: './planner-date-jump.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatDatepicker, MatDatepickerInput, TranslatePipe],
})
export class PlannerDateJumpComponent {
  private _globalTrackingIntervalService = inject(GlobalTrackingIntervalService);

  private readonly _injector = inject(Injector);
  private readonly _picker = viewChild(MatDatepicker);
  readonly isChoosing = signal(false);
  visibleDayDate = input<string | null>(null);
  dateSelected = output<string>();

  readonly T = T;

  startAt = computed(() =>
    parseDbDateStr(
      this.visibleDayDate() || this._globalTrackingIntervalService.todayDateStr(),
    ),
  );

  minDate = computed(() =>
    parseDbDateStr(this._globalTrackingIntervalService.todayDateStr()),
  );

  // The planner renders every intervening day. Keep a single jump bounded.
  readonly maxDate = computed(() => {
    const last = new Date(this.minDate());
    last.setFullYear(last.getFullYear() + 1);
    return last;
  });

  open(): void {
    // A long plan needs a picker only for the date the user clicked.
    this.isChoosing.set(true);
    afterNextRender(() => this._picker()?.open(), { injector: this._injector });
  }

  onDateSelected(date: Date | null): void {
    if (date && date >= this.minDate() && date <= this.maxDate()) {
      this.dateSelected.emit(getDbDateStr(date));
    }
  }
}
