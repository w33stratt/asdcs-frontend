import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { EMPTY, Observable, catchError, tap, timeout } from 'rxjs';
import { BaseComponent } from 'src/app/core/components/base.component';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';
import { ACRegDTO } from 'src/app/core/dtos/master-data/ac-reg.dto';
import { ACTypeDTO } from 'src/app/core/dtos/master-data/ac-type.dto';
import { ACRegParamsDTO } from 'src/app/core/dtos/params.dto';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { ACRegService } from 'src/app/core/services/master-data/ac-reg.service';
import { AppReducerState } from 'src/app/core/states/app.reducer';
import { selectAllStates } from 'src/app/core/states/app.selector';
import * as AppAction from '../../../../core/states/app.action';

@Component({
  selector: 'app-search-advance-modal',
  templateUrl: './search-advance-modal.component.html',
  styleUrls: ['./search-advance-modal.component.css'],
})
export class SearchAdvanceModalComponent
  extends BaseComponent
  implements OnInit
{
  @Input() modalOpen: boolean = false;
  @Output() modalOpenChange = new EventEmitter<boolean>();

  @Output() searchForm = new EventEmitter<FormGroup>();

  logger: LoggerService;
  appState$: Observable<AppReducerState>;

  form: FormGroup;

  acRegs: ACRegDTO[] = [];
  acTypes: ACTypeDTO[] = [];

  isSelectAllAcReg: boolean = false;
  isSelectAllActype: boolean = false;

  acRegsLoading: boolean = false;

  selectedAcRegs: ACRegDTO[] = [];

  isDateOccurFromValid: boolean = true;
  isDateOccurToValid: boolean = true;

  isDueDateFromValid: boolean = true;
  isDueDateToValid: boolean = true;

  isDateCloseFromValid: boolean = true;
  isDateCloseToValid: boolean = true;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly acRegService: ACRegService,
    private readonly store: Store<{ apps: AppReducerState }>
  ) {
    super();
    this.logger = new LoggerService(SearchAdvanceModalComponent.name);
    this.appState$ = this.store.select(selectAllStates);
  }

  ngOnInit() {
    this.createForm();
    this.appState$
      .pipe(
        tap((state) => {
          this.acTypes = state.acTypes.map((data) => ({
            ...data,
          }));

          this.selectAllForDropdownAcTypes(this.acTypes);
        })
      )
      .subscribe();
  }

  onKeyDownDate(event) {
    event.preventDefault();
  }

  createForm(): void {
    this.form = this.formBuilder.nonNullable.group({
      itemId: [''],
      subject: [''],
      ataNumber: [''],
      subAtaNumber: [''],
      dateOccurFrom: [''],
      dateOccurTo: [''],
      dueDateFrom: [''],
      dueDateTo: [''],
      dateCloseFrom: [''],
      dateCloseTo: [''],
      actype: [],
      acreg: [],
    });

    this.acreg.disable();
  }

  get actype() {
    return this.form.get('actype');
  }

  get acreg() {
    return this.form.get('acreg');
  }

  get dateOccurFrom() {
    return this.form.get('dateOccurFrom');
  }

  get dateOccurTo() {
    return this.form.get('dateOccurTo');
  }

  get dueDateFrom() {
    return this.form.get('dueDateFrom');
  }

  get dueDateTo() {
    return this.form.get('dueDateTo');
  }

  get dateCloseFrom() {
    return this.form.get('dateCloseFrom');
  }

  get dateCloseTo() {
    return this.form.get('dateCloseTo');
  }

  onChangeDateOccur(changeType: string) {
    const dateFrom = this.dateOccurFrom.value;
    const dateTo = this.dateOccurTo.value;

    if (changeType === 'from') {
      if (dateTo) {
        this.isDateOccurFromValid = this.validateDateRanges(dateFrom, dateTo);

        if (this.isDateOccurFromValid) {
          this.isDateOccurToValid = true;
        }
      }
    } else if (changeType === 'to') {
      if (dateFrom) {
        this.isDateOccurToValid = this.validateDateRanges(dateFrom, dateTo);

        if (this.isDateOccurToValid) {
          this.isDateOccurFromValid = true;
        }
      }
    }
  }

  onChangeDueDate(changeType: string) {
    const dateFrom = this.dueDateFrom.value;
    const dateTo = this.dueDateTo.value;

    if (changeType === 'from') {
      if (dateTo) {
        this.isDueDateFromValid = this.validateDateRanges(dateFrom, dateTo);
        if (this.isDueDateFromValid) {
          this.isDueDateToValid = true;
        }
      }
    } else if (changeType === 'to') {
      if (dateFrom) {
        this.isDueDateToValid = this.validateDateRanges(dateFrom, dateTo);

        if (this.isDueDateToValid) {
          this.isDueDateFromValid = true;
        }
      }
    }
  }

  onChangeDateClose(changeType: string) {
    const dateFrom = this.dateCloseFrom.value;
    const dateTo = this.dateCloseTo.value;

    if (changeType === 'from') {
      if (dateTo) {
        this.isDateCloseFromValid = this.validateDateRanges(dateFrom, dateTo);
        if (this.isDateCloseFromValid) {
          this.isDateCloseToValid = true;
        }
      }
    } else if (changeType === 'to') {
      if (dateFrom) {
        this.isDateCloseToValid = this.validateDateRanges(dateFrom, dateTo);

        if (this.isDateCloseToValid) {
          this.isDateCloseFromValid = true;
        }
      }
    }
  }

  fetchAcRegsBasedOnAcType(params: ACRegParamsDTO): void {
    this.acRegsLoading = true;
    this.actype.disable();
    this.acRegService
      .getACRegs(params)
      .pipe(
        timeout(30000),
        catchError((err) => {
          this.acRegsLoading = false;
          this.actype.enable();
          this.logger.error(err.message);
          ToastNotif('error', err.message);
          return EMPTY;
        }),
        tap((response) => {
          if (response !== null) {
            this.acRegs = response.data;
            this.isSelectAllAcReg =
              this.selectedAcRegs.length === this.acRegs.length;
            this.selectAllForDropdownAcRegs(this.acRegs);
          }
          ToastNotif(
            'success',
            'Successfully Fetching Aircraft Registrations based on Aircraft Types'
          );
          this.acRegsLoading = false;
          this.actype.enable();
        })
      )
      .subscribe();
  }

  onAcTypeGroupChange(event: ACTypeDTO[]) {
    this.isSelectAllActype = event.length === this.acTypes.length;

    if (event.length === 0) {
      this.actype.setValue(null);
      this.acreg.disable();
      this.acRegs = [];
      if (this.selectedAcRegs.length > 0) {
        this.selectedAcRegs = [];
        this.acreg.setValue(null);
        this.isSelectAllAcReg = false;
      }
    } else {
      this.acreg.enable();
      let aircraftType: string = '';
      const newAcregForm: string[] = [];
      const tempSelectedAcRegs: ACRegDTO[] = [];

      event.forEach((data, index) => {
        if (index !== event.length - 1) {
          aircraftType += data.aircraftType + ',';
        } else {
          aircraftType += data.aircraftType;
        }

        if (this.selectedAcRegs.length > 0) {
          this.selectedAcRegs.forEach((acReg) => {
            if (acReg.aircraftType === data.aircraftType) {
              newAcregForm.push(acReg.aircraftRegistration);
            }
          });
          const filteredAcRegs = this.selectedAcRegs.filter((acReg) => {
            return acReg.aircraftType === data.aircraftType;
          });

          filteredAcRegs.forEach((acReg) => {
            tempSelectedAcRegs.push(acReg);
          });

          this.acreg.setValue(newAcregForm);
        }
      });

      this.selectedAcRegs = tempSelectedAcRegs;
      this.store.dispatch(
        AppAction.onLoadSearchResultSelectedAcRegs({
          selectedAcRegs: tempSelectedAcRegs,
        })
      );

      const paramRequestAcRegs: ACRegParamsDTO = {
        aircraftType: aircraftType,
      };
      this.fetchAcRegsBasedOnAcType(paramRequestAcRegs);
    }
  }

  onAcRegGroupChange(event: ACRegDTO[]) {
    this.selectedAcRegs = event;
    this.store.dispatch(
      AppAction.onLoadSearchResultSelectedAcRegs({ selectedAcRegs: event })
    );
    if (event.length === 0) {
      this.acreg.setValue(null);
    }
    this.isSelectAllAcReg = event.length === this.acRegs.length;
  }

  selectAllForDropdownAcTypes(items: ACTypeDTO[]) {
    let allSelect = (items) => {
      items.forEach((element) => {
        element['selectedAllACTypes'] = 'selectedAllACTypes';
      });
    };

    allSelect(items);
  }

  selectAllForDropdownAcRegs(items: ACRegDTO[]) {
    let allSelect = (items) => {
      items.forEach((element) => {
        element['selectedAllACRegs'] = 'selectedAllACRegs';
      });
    };

    allSelect(items);
  }

  @Confirmable({
    title: 'Cancel Confirmation',
    html: 'Are you sure you want to cancel the action?',
    icon: 'question',
  })
  modalChange(event?: boolean) {
    this.form.reset();
    this.acreg.disable();
    this.isSelectAllAcReg = false;
    this.isSelectAllActype = false;
    this.selectedAcRegs = [];

    this.modalOpenChange.emit(event ?? false);
  }

  @Confirmable({
    title: 'Submit Confirmation',
    html: `Are you sure you want to use this feature? All results will be reset and replaced with new results, if they exist`,
    icon: 'warning',
  })
  onSubmit(): void {
    // Check if at least one value is truthy (non-null and non-undefined)
    const hasValue = Object.values(this.form.value).some(
      (value) => value !== null && value !== undefined && value !== ''
    );

    if (!hasValue) {
      ToastNotif(
        'warning',
        `You haven't inputted any data. Please input at least one piece of data.`
      );
      return;
    }

    this.actype.enable();
    this.acreg.enable();
    this.searchForm.emit(this.form);

    this.form.reset();
    this.acreg.disable();
    this.isSelectAllAcReg = false;
    this.isSelectAllActype = false;
    this.selectedAcRegs = [];
    this.modalOpenChange.emit(false);
  }

  private validateDateRanges(from: string, to: string): boolean {
    const dateFrom = new Date(from);
    const dateTo = new Date(to);

    if (dateFrom > dateTo || dateTo < dateFrom) {
      return false;
    }

    return true;
  }
}
