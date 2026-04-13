import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import {
  EMPTY,
  Observable,
  catchError,
  distinctUntilChanged,
  from,
  map,
  mergeMap,
  of,
  takeUntil,
  tap,
  timeout,
} from 'rxjs';
import { BaseComponent } from 'src/app/core/components/base.component';
import { MasterFormEnum } from 'src/app/core/enums/master/master-form.enum';
import { MasterEnum } from 'src/app/core/enums/master/master.enum';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { AppReducerState } from 'src/app/core/states/app.reducer';
import { selectAllStates } from 'src/app/core/states/app.selector';
import { ListCardHilDTO } from '../../../../dto/card-list-hil.dto';
import { HilFeatureState } from 'src/app/pages/hil/states/dashboard.feature';
import { HilState } from 'src/app/pages/hil/states/dashboard.selector';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { HilService } from 'src/app/pages/hil/home.service';
import { BodyParamChangeOption } from 'src/app/pages/hil/dto/change-option.dto';
import * as HilAction from '../../../../states/dashboard.action';
import { OptionDTO } from 'src/app/core/dtos/master-data/option.dto';

@Component({
  selector: 'app-modal-change-option',
  templateUrl: './modal-change-option.component.html',
  styleUrls: ['./modal-change-option.component.css'],
})
export class ModalChangeOptionComponent
  extends BaseComponent
  implements OnInit, OnChanges
{
  @Input() modalOpen: boolean = false;
  @Output() modalOpenChange = new EventEmitter<boolean>();

  @Input() hilDetail: ListCardHilDTO;

  logger: LoggerService;
  appState$: Observable<AppReducerState>;
  hilState$: Observable<HilFeatureState>;

  masterEnum = MasterEnum;
  masterFormEnum = MasterFormEnum;

  hilListState$: ListCardHilDTO[] = [];

  form: FormGroup;

  options: OptionDTO[] = [];
  options$: OptionDTO[] = [];

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly hilService: HilService,
    private readonly store: Store<{ apps: AppReducerState }>
  ) {
    super();
    this.logger = new LoggerService(ModalChangeOptionComponent.name);
    this.appState$ = this.store.select(selectAllStates);
    this.appState$
      .pipe(
        map((state) => state.options),
        distinctUntilChanged(),
        tap((state) => {
          this.options$ = state;
          this.options = state.map((list) => ({
            ...list,
          }));
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
    this.hilState$ = this.store.select(HilState);
    this.hilState$
      .pipe(
        map((state) => state.listHil),
        distinctUntilChanged(),
        tap((hilState) => {
          this.hilListState$ = hilState;
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['hilDetail'] &&
      changes['hilDetail'].currentValue !== changes['hilDetail'].previousValue
    ) {
      if (this.hilDetail && this.hilDetail.listFollowOn?.length > 0) {
        this.options = this.options.filter((option) => {
          return option.longName !== 'No Follow On';
        });
      } else {
        this.options = this.options$;
      }

      this.createForm();
    }
  }

  ngOnInit() {}

  createForm(): void {
    const fetchValue =
      this.hilDetail.optionId !== null ? Number(this.hilDetail.optionId) : null;
    this.form = this.formBuilder.nonNullable.group({
      optionId: [fetchValue, Validators.required],
    });
  }

  @Confirmable({
    title: 'Cancel Confirmation',
    html: 'Are you sure you want to cancel the action?',
    icon: 'question',
  })
  modalChange(event: boolean) {
    this.form.reset();
    this.modalOpenChange.emit(event);
  }

  @Confirmable({
    title: 'Cancel Confirmation',
    html: 'Are you sure you want to cancel the action?',
    icon: 'question',
  })
  closeModal() {
    this.form.reset();
    this.modalOpenChange.emit(false);
  }

  get optionId() {
    return this.form.get('optionId');
  }

  @Confirmable({
    title: 'Submit Confirmation',
    html: 'Are you sure you want to change the option?',
    icon: 'warning',
  })
  onConfirm(): void {
    if (this.form.invalid) {
      return;
    }

    if (
      this.optionId.value === Number(this.hilDetail.optionId) &&
      this.hilDetail.optionId
    ) {
      ToastNotif(
        'error',
        'Cannot change the option because it has the same value as before'
      );
      return;
    }

    const bodyRequest: BodyParamChangeOption = {
      hilItemId: this.hilDetail.hilItemId,
      optionId: this.optionId.value,
    };

    this.hilService
      .updateHilOption(this.hilDetail.uniqueIndex, bodyRequest)
      .pipe(
        catchError((err) => {
          this.logger.error(err.message);
          ToastNotif('error', err.message);
          return EMPTY;
        }),
        map((res) => {
          if (res.meta.status === 'OK' && res.data) {
            ToastNotif('success', `Successfully updating data`);
            return {
              ...res.data,
              listFollowOn:
                res.data.listFollowOn && res.data.listFollowOn.length > 0
                  ? res.data.listFollowOn.sort((a, b) => b.id - a.id)
                  : res.data.listFollowOn,
            };
          } else {
            ToastNotif('error', `Error while updating the option`);
            return null;
          }
        }),
        tap((item) => {
          if (item) {
            this.store.dispatch(HilAction.onLoadDetailLHil(item));
            this.store.dispatch(HilAction.onLoadSelectedListHil(item));

            // replace one updated item on list hil state
            const hilList = this.hilListState$.map((list) => ({
              ...list,
            }));
            this.store.dispatch(HilAction.onClearListHil());
            hilList.map((data) => {
              if (data.uniqueIndex === item.uniqueIndex) {
                data = item;
              }
              this.store.dispatch(HilAction.onLoadListHil(data));
            });
          }
          this.form.reset();
          this.modalOpenChange.emit(false);
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  resetModal(): void {
    this.form.reset();
  }
}
