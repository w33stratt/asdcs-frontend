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
import { Observable, tap } from 'rxjs';
import { BaseComponent } from 'src/app/core/components/base.component';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { NextUnitDTO } from 'src/app/core/dtos/master-data/next-unit-dto';
import { ReasonDTO } from 'src/app/core/dtos/master-data/reason.dto';
import { PersonalInformationDTO } from 'src/app/core/dtos/personal-information-dto';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { AppReducerState } from 'src/app/core/states/app.reducer';
import { selectAllStates } from 'src/app/core/states/app.selector';

@Component({
  selector: 'app-add-follow-on-modal',
  templateUrl: './add-follow-on-modal.component.html',
  styleUrls: ['./add-follow-on-modal.component.css'],
})
export class AddFollowOnModalComponent
  extends BaseComponent
  implements OnInit, OnChanges
{
  @Input() modalOpen: boolean = false;
  @Output() modalOpenChange = new EventEmitter<boolean>();

  @Input() user: PersonalInformationDTO;

  @Output() formResult = new EventEmitter<FormGroup>();

  logger: LoggerService;
  appState$: Observable<AppReducerState>;

  nextUnits: NextUnitDTO[];
  reasons: ReasonDTO[];

  form: FormGroup;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly store: Store<{ apps: AppReducerState }>
  ) {
    super();
    this.logger = new LoggerService(AddFollowOnModalComponent.name);
    this.appState$ = this.store.select(selectAllStates);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['user'] &&
      changes['user'].currentValue !== changes['user'].previousValue
    ) {
      this.createForm();
    }

    if (
      changes['modalOpen'] &&
      changes['modalOpen'].currentValue !==
        changes['modalOpen'].previousValue &&
      changes['modalOpen'].currentValue === false
    ) {
      if (this.form) {
        //reset form
        this.form.reset();
        this.date.disable();
        this.unit.disable();
        this.by.disable();
      }
    }
  }

  ngOnInit() {
    this.appState$
      .pipe(
        tap((state) => {
          this.reasons = state.reasons;
          this.nextUnits = state.nextUnits;
        })
      )
      .subscribe();
  }

  createForm(): void {
    this.form = this.formBuilder.nonNullable.group({
      followOnDate: [this.formattedDateWithDateType(new Date())],
      authorUnit: [this.user.personalUnit ?? '-'],
      authorName: [this.user.personalName ?? '-'],
      nextHandlingUnit: [null, Validators.required],
      followOnDescription: ['', Validators.required],
      reasonId: [null, Validators.required],
      snIn: ['', Validators.required],
      snOut: ['', Validators.required],
      partNumber: ['', Validators.required],
      partName: ['', Validators.required],
    });
    this.date.disable();
    this.unit.disable();
    this.by.disable();
  }

  get date() {
    return this.form.get('followOnDate');
  }

  get unit() {
    return this.form.get('authorUnit');
  }

  get by() {
    return this.form.get('authorName');
  }

  get description() {
    return this.form.get('followOnDescription');
  }

  get reason() {
    return this.form.get('reasonId');
  }

  get nextUnit() {
    return this.form.get('nextHandlingUnit');
  }

  get snIn() {
    return this.form.get('snIn');
  }

  get snOut() {
    return this.form.get('snOut');
  }

  get partNumber() {
    return this.form.get('partNumber');
  }

  get partName() {
    return this.form.get('partName');
  }

  @Confirmable({
    title: 'Cancel Confirmation',
    html: 'Are you sure you want to cancel the action?',
    icon: 'question',
  })
  modalChange(event?: boolean) {
    this.form.reset();
    this.modalOpenChange.emit(event ?? false);
  }

  @Confirmable({
    title: 'Submit Confirmation',
    html: 'Are you sure you want to add new follow on?',
    icon: 'warning',
  })
  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }
    this.date.enable();
    this.unit.enable();
    this.by.enable();

    this.formResult.emit(this.form);
  }

  // Format the date as "YYYY-MM-DD"
  private formattedDateWithDateType(date: Date): string {
    const dateObj = new Date(date);

    const year = dateObj.getFullYear();
    const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
    const day = dateObj.getDate().toString().padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}
