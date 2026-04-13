import { FormBuilder, FormGroup, NgSelectOption } from '@angular/forms';
import { AsdcsEnum } from '../../../core/enums/asdcs.enum';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  QueryList,
  SimpleChanges,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { faEye } from '@fortawesome/free-solid-svg-icons';
import {
  EMPTY,
  Observable,
  Subject,
  catchError,
  combineLatest,
  debounceTime,
  pipe,
  takeUntil,
  tap,
  timeout,
} from 'rxjs';
import { MasterEnum } from 'src/app/core/enums/master/master.enum';
import { HilEnum } from 'src/app/core/enums/hil.enum';
import { ACRegService } from 'src/app/core/services/master-data/ac-reg.service';
import { ACTypeService } from 'src/app/core/services/master-data/ac-type.service';
import { CategoryService } from 'src/app/core/services/master-data/category.service';
import { CustomerService } from 'src/app/core/services/master-data/customer.service';
import { NoticeStatusService } from 'src/app/core/services/master-data/notice-status.service';
import { OptionService } from 'src/app/core/services/master-data/option.service';
import { PriorityService } from 'src/app/core/services/master-data/priority.service';
import { ReasonService } from 'src/app/core/services/master-data/reason.service';
import { StatusService } from 'src/app/core/services/master-data/status.service';
import { BaseComponent } from 'src/app/core/components/base.component';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { AppReducerState } from 'src/app/core/states/app.reducer';
import { Store } from '@ngrx/store';
import { selectAllStates } from 'src/app/core/states/app.selector';
import * as AppAction from '../../../core/states/app.action';
import { NextUnitService } from 'src/app/core/services/master-data/next-unit.service';
import Swal from 'sweetalert2';
import { animate, style, transition, trigger } from '@angular/animations';
import { ACTypeDTO } from 'src/app/core/dtos/master-data/ac-type.dto';
import { ACRegDTO } from 'src/app/core/dtos/master-data/ac-reg.dto';
import {
  ACRegParamsDTO,
  ACTypeParamsDTO,
  NoticeStatusParamsDTO,
  StatusParamsDTO,
} from 'src/app/core/dtos/params.dto';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';
import { StatusDTO } from 'src/app/core/dtos/master-data/status.dto';
import { CustomerDTO } from 'src/app/core/dtos/master-data/customer.dto';
import { PriorityDTO } from 'src/app/core/dtos/master-data/priority.dto';
import { CategoryDTO } from 'src/app/core/dtos/master-data/category.dto';
import { OptionDTO } from 'src/app/core/dtos/master-data/option.dto';
import { ReasonDTO } from 'src/app/core/dtos/master-data/reason.dto';
import { KeycloakService } from 'keycloak-angular';
import { RepetitiveDTO } from 'src/app/core/dtos/master-data/repetitive.dto';
import { NoticeStatusDTO } from 'src/app/core/dtos/master-data/notice-status.dto';
import { SearchAdvancedResultDTO } from 'src/app/core/dtos/result/search-advanced.result-dto';
import { NgSelectComponent, NgSelectConfig } from '@ng-select/ng-select';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.css'],
  animations: [
    trigger('slide', [
      transition(':enter', [
        style({ height: '0', opacity: 0 }),
        animate('0.2s', style({ height: '*', opacity: 1 })),
      ]),
      transition(':leave', [
        style({ height: '*', opacity: 1 }),
        animate('0.2s', style({ height: 0, opacity: 0 })),
      ]),
    ]),
  ],
})
export class FilterComponent
  extends BaseComponent
  implements OnInit, OnChanges, AfterViewInit
{
  @Input() selectedModule!: string;
  @Output() selectedForm = new EventEmitter<FormGroup>();
  @Input() advanceSearchOpen: boolean = true;
  @Input() isAnotherValueExist: boolean;

  @Output() isResetConfirmation = new EventEmitter<boolean>();

  @ViewChildren(NgSelectComponent)
  private selectableInput!: QueryList<NgSelectComponent>;
  logger: LoggerService;
  appState$: Observable<AppReducerState>;

  faEye = faEye;

  hilEnum = HilEnum;
  asdcsEnum = AsdcsEnum;
  masterEnum = MasterEnum;

  form: FormGroup;

  role: string = null;

  status: StatusDTO[] = [];
  customers: CustomerDTO[] = [];
  noticeStatuses: NoticeStatusDTO[] = [];
  priorities: PriorityDTO[] = [];
  acRegs: ACRegDTO[] = [];
  acTypes: ACTypeDTO[] = [];
  categories: CategoryDTO[] = [];
  options: OptionDTO[] = [];
  reasons: ReasonDTO[] = [];
  repetitive: RepetitiveDTO[] = [];

  selectedStatus: StatusDTO[] = [];
  selectedCustomer: CustomerDTO[] = [];
  selectedPriority: PriorityDTO[] = [];
  selectedNoticeStatus: NoticeStatusDTO[] = [];
  selectedAcType: ACTypeDTO[] = [];
  selectedAcRegs: ACRegDTO[] = [];
  selectedCategory: CategoryDTO[] = [];
  selectedOption: OptionDTO[] = [];
  selectedReason: ReasonDTO[] = [];
  selectedRepetitive: RepetitiveDTO[] = [];

  acRegsLoading: boolean = false;
  acTypesLoading: boolean = false;
  categoriesLoading: boolean = false;
  customersLoading: boolean = false;
  optionsLoading: boolean = false;
  prioritiesLoading: boolean = false;
  reasonsLoading: boolean = false;
  statusesLoading: boolean = false;
  noticeStatusesLoading: boolean = false;

  isFilterButtonDisabled: boolean = true;
  isCustomerOptionDisabled: boolean = true;

  isSelectAllStatus: boolean = false;
  isSelectAllCustomer: boolean = false;
  isSelectAllPriority: boolean = false;
  isSelectAllNoticeStatus: boolean = false;
  isSelectAllActype: boolean = false;
  isSelectAllAcReg: boolean = false;
  isSelectAllCategory: boolean = false;
  isSelectAllOption: boolean = false;
  isSelectAllReason: boolean = false;
  isSelectAllRepetitive: boolean = false;

  repetitiveItem = [
    {
      label: 'Yes',
      value: true,
    },
    {
      label: 'No',
      value: false,
    },
  ];

  acReg$ = this.acRegService.getACRegs().pipe(
    timeout(30000),
    catchError((err) => {
      this.acRegsLoading = false;
      this.logger.error(err.message);
      return EMPTY;
    }),
    tap((response) => {
      if (response !== null) {
        this.store.dispatch(
          AppAction.onLoadMasterAcRegs({ acRegs: response.data })
        );
      }
      this.acRegsLoading = false;
    })
  );

  acType$ = this.acTypeService.getACTypes().pipe(
    timeout(30000),
    catchError((err) => {
      this.acTypesLoading = false;
      this.logger.error(err.message);
      return EMPTY;
    }),
    tap((response) => {
      if (response !== null) {
        this.selectAllForDropdownAcTypes(this.acTypes);
        this.store.dispatch(
          AppAction.onLoadMasterAcTypes({ acTypes: response.data })
        );
      }
      this.acTypesLoading = false;
    })
  );

  category$ = this.categoryService.getCategories().pipe(
    timeout(30000),
    catchError((err) => {
      this.categoriesLoading = false;
      this.logger.error(err.message);
      return EMPTY;
    }),
    tap((response) => {
      if (response !== null) {
        this.store.dispatch(
          AppAction.onLoadMasterCategories({ categories: response.data })
        );
      }
      this.categoriesLoading = false;
    })
  );

  customer$ = this.customerService.getCustomers().pipe(
    timeout(30000),
    catchError((err) => {
      this.customersLoading = false;
      this.logger.error(err.message);
      return EMPTY;
    }),
    tap((response) => {
      if (response !== null) {
        this.store.dispatch(
          AppAction.onLoadMasterCustomers({ customers: response.data })
        );
      }
      this.customersLoading = false;
    })
  );

  option$ = this.optionService.getOptions().pipe(
    timeout(30000),
    catchError((err) => {
      this.optionsLoading = false;
      this.logger.error(err.message);
      return EMPTY;
    }),
    tap((response) => {
      if (response !== null) {
        this.store.dispatch(
          AppAction.onLoadMasterOptions({ options: response.data })
        );
      }
      this.optionsLoading = false;
    }),
    takeUntil(this._onDestroy$)
  );

  priority$ = this.priorityService.getPriorities().pipe(
    timeout(30000),
    catchError((err) => {
      this.prioritiesLoading = false;
      this.logger.error(err.message);
      return EMPTY;
    }),
    tap((response) => {
      if (response !== null) {
        this.store.dispatch(
          AppAction.onLoadMasterPriorities({ priorities: response.data })
        );
      }
      this.prioritiesLoading = false;
    })
  );

  reason$ = this.reasonService.getReasons().pipe(
    timeout(30000),
    catchError((err) => {
      this.reasonsLoading = false;
      this.logger.error(err.message);
      return EMPTY;
    }),
    tap((response) => {
      if (response !== null) {
        this.store.dispatch(
          AppAction.onLoadMasterReasons({ reasons: response.data })
        );
      }
      this.reasonsLoading = false;
    })
  );

  masterStatusParams: StatusParamsDTO = {
    appType: '',
  };

  status$;

  masterNoticeStatusParams: NoticeStatusParamsDTO = {
    type: '',
  };

  noticeStatus$;

  nextUnit$ = this.nextUnitService.getNextUnits().pipe(
    timeout(30000),
    catchError((err) => {
      this.logger.error(err.message);
      return EMPTY;
    }),
    tap((response) => {
      if (response !== null) {
        this.store.dispatch(
          AppAction.onLoadMasterNextUnits({
            nextUnits: response.body,
          })
        );
      }
    })
  );

  ataNumberValue$ = new Subject<string>();
  subAtaNumberValue$ = new Subject<string>();
  itemIdValue$ = new Subject<string>();
  subjectValue$ = new Subject<string>();

  customClass: string;
  placeholderText: string;

  constructor(
    private readonly acRegService: ACRegService,
    private readonly acTypeService: ACTypeService,
    private readonly categoryService: CategoryService,
    private readonly customerService: CustomerService,
    private readonly optionService: OptionService,
    private readonly priorityService: PriorityService,
    private readonly reasonService: ReasonService,
    private readonly statusService: StatusService,
    private readonly noticeStatusService: NoticeStatusService,
    private readonly nextUnitService: NextUnitService,
    private readonly formBuilder: FormBuilder,
    protected readonly keycloak: KeycloakService,
    private readonly store: Store<{ apps: AppReducerState }>,
    private readonly cdr: ChangeDetectorRef
  ) {
    super();
    this.logger = new LoggerService(FilterComponent.name);
    this.appState$ = this.store.select(selectAllStates);
    this.getRole();
    this.handleAtaNumberChange();
    this.handleSubAtaNumberChange();
    this.handleItemIdChange();
    this.handleSubjectChange();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['isAnotherValueExist'] &&
      changes['isAnotherValueExist']?.previousValue !==
        changes['isAnotherValueExist']?.currentValue &&
      changes['isAnotherValueExist']?.currentValue === true
    ) {
      if (this.form) {
        this.form.reset();
      }
    }

    if (changes['selectedModule']) {
      this.masterStatusParams.appType =
        this.selectedModule === this.hilEnum.MODULE ? 'HIL' : 'ASDCS';

      this.status$ = this.statusService
        .getStatuses(this.masterStatusParams)
        .pipe(
          timeout(30000),
          catchError((err) => {
            this.statusesLoading = false;
            this.logger.error(err.message);
            return EMPTY;
          }),
          tap((response) => {
            if (response !== null) {
              this.store.dispatch(
                AppAction.onLoadMasterStatuses({ statuses: response.data })
              );
            }
            this.statusesLoading = false;
          })
        );

      this.masterNoticeStatusParams = {
        type: this.selectedModule === HilEnum.MODULE ? 'CABIN' : 'STRUCTURE',
      };

      this.noticeStatus$ = this.noticeStatusService
        .getNoticeStatuses(this.masterNoticeStatusParams)
        .pipe(
          timeout(30000),
          catchError((err) => {
            this.noticeStatusesLoading = false;
            this.logger.error(err.message);
            return EMPTY;
          }),
          tap((response) => {
            if (response !== null) {
              this.store.dispatch(
                AppAction.onLoadMasterNoticeStatuses({
                  noticeStatuses: response.data,
                })
              );
            }
            this.noticeStatusesLoading = false;
          })
        );
    }
  }

  ngOnInit(): void {
    this.createForm();
    this.fetchAllData();
    this.onValueChangesForm();

    this.getAcType();
    this.getStatus();
    this.getCustomer();
    this.getPriority();
    this.getCategory();
    this.getOption();
    this.getReason();
    this.getRepetitive();
    this.getNoticeStatus();

    this.acreg.disable();

    this.setPropertyValue();
  }

  ngAfterViewInit(): void {
    this.selectableInput.forEach((item) => {
      item.multiple = this.selectedModule === this.hilEnum.MODULE;
      item.selectableGroup = this.selectedModule === this.hilEnum.MODULE;
      item.selectableGroupAsModel = this.selectedModule !== this.hilEnum.MODULE;
      item.closeOnSelect = this.selectedModule !== this.hilEnum.MODULE;
    });
    this.cdr.detectChanges(); // Trigger change detection to avoid ExpressionChangedAfterItHasBeenCheckedError
  }

  private setPropertyValue() {
    this.customClass =
      this.selectedModule === this.hilEnum.MODULE
        ? 'custom-multiple'
        : 'custom';

    this.placeholderText =
      this.selectedModule === this.hilEnum.MODULE
        ? 'Select at least one'
        : 'Select one';
  }
  // Generate the array of observables based on the selected module
  private getCombinedObservables(): Observable<any>[] {
    switch (this.selectedModule) {
      case HilEnum.MODULE:
        return [
          this.status$,
          this.customer$,
          this.acReg$,
          // this.acType$,
          this.reason$,
          this.priority$,
          this.category$,
          this.option$,
          this.nextUnit$,
          this.noticeStatus$,
        ];
      case AsdcsEnum.MODULE:
        return [
          this.status$,
          this.customer$,
          this.acReg$,
          // this.acType$,
          this.reason$,
          this.noticeStatus$,
          this.nextUnit$,
        ];
      default:
        return [this.nextUnit$];
    }
  }

  fetchAllData(): void {
    this.onClearData();
    this.onChangeLoading();
    combineLatest(this.getCombinedObservables())
      .pipe(takeUntil(this._onDestroy$))
      .subscribe();
  }

  private createForm(): void {
    const activeUser =
      this.role !== 'ADMIN' && this.role !== 'USER_GMF' ? this.role : null;

    var commonFields = {
      status: this.selectedModule === this.hilEnum.MODULE ? [[1]] : [1],
      customer:
        this.selectedModule === this.hilEnum.MODULE && activeUser !== null
          ? [[activeUser]]
          : [activeUser],
      actype: [],
      acreg: [],
      reason: [],
      repetitive: [],
      noticeStatus: [],
    };

    switch (this.selectedModule) {
      case HilEnum.MODULE:
        this.form = this.formBuilder.nonNullable.group({
          ...commonFields,
          priorityId: [],
          categoryId: [],
          optionId: [],
          // tambahan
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
          repetitive: [''],
        });
        break;
      case AsdcsEnum.MODULE:
        this.form = this.formBuilder.nonNullable.group({
          ...commonFields,
        });
        break;
      default:
        break;
    }
  }

  private onChangeLoading() {
    this.acRegsLoading = true;
    this.acTypesLoading = true;
    this.customersLoading = true;
    this.reasonsLoading = true;
    this.statusesLoading = true;
    this.noticeStatusesLoading = true;

    switch (this.selectedModule) {
      case HilEnum.MODULE:
        this.categoriesLoading = true;
        this.prioritiesLoading = true;
        this.optionsLoading = true;
        break;
    }
  }

  private onClearData(): void {
    this.store.dispatch(AppAction.onClearMasterAcRegs());
    this.store.dispatch(AppAction.onClearMasterAcTypes());
    this.store.dispatch(AppAction.onClearMasterCategories());
    this.store.dispatch(AppAction.onClearMasterCustomers());
    this.store.dispatch(AppAction.onClearMasterNextUnits());
    this.store.dispatch(AppAction.onClearMasterNoticeStatuses());
    this.store.dispatch(AppAction.onClearMasterOptions());
    this.store.dispatch(AppAction.onClearMasterPriorities());
    this.store.dispatch(AppAction.onClearMasterStatuses());
    this.store.dispatch(AppAction.onClearMasterReasons());
  }

  getRole() {
    const userRoles = this.keycloak.getUserRoles();
    const roleMap: { [key: string]: string } = {
      user_ga: 'GA',
      user_qg: 'QG',
      admin: 'ADMIN',
      user_gmf: 'USER_GMF',
    };

    for (const role of userRoles) {
      if (roleMap[role]) {
        this.role = roleMap[role];
        break;
      }
    }
  }

  onKeyDownDate(event) {
    event.preventDefault();
  }

  onValueChangesForm() {
    this.form.valueChanges.subscribe((changes) => {
      const hasValue = Object.values(this.form.value).some(
        (value) => value !== null && value !== undefined && value !== ''
      );
      this.isFilterButtonDisabled = !hasValue;
    });
  }

  onSelect() {
    // Check if at least one value is truthy (non-null and non-undefined)
    const hasValue = Object.values(this.form.value).some(
      (value) => value !== null && value !== undefined && value !== ''
    );

    if (this.isAnotherValueExist) {
      Swal.fire({
        icon: 'warning',
        title: 'Action Confirmation',
        text: 'Are you sure you want to use this feature? All results will be reset and replaced with new results, if they exist',
        showConfirmButton: true,
        buttonsStyling: false,
        showDenyButton: true,
        confirmButtonText: 'Yes',
        denyButtonText: 'No',
      }).then((res) => {
        this.isResetConfirmation.emit(res.value);
        if (res.value) {
          this.isFilterButtonDisabled = !hasValue;
          this.selectedForm.emit(this.form);
        } else {
          this.form.reset();
          this.selectedForm.emit(this.form);
        }
      });
    } else {
      this.isFilterButtonDisabled = !hasValue;
      this.selectedForm.emit(this.form);
    }
  }

  onAtaNumberChange(event) {
    this.ataNumberValue$.next(event.target.value);
  }

  onSubAtaNumberChange(event) {
    this.subAtaNumberValue$.next(event.target.value);
  }

  onItemIdChange(event) {
    this.itemIdValue$.next(event.target.value);
  }

  onSubjectChange(event) {
    this.subjectValue$.next(event.target.value);
  }

  handleAtaNumberChange() {
    this.ataNumberValue$
      .pipe(
        debounceTime(1000),
        tap((value) => {
          this.selectedForm.emit(this.form);
        })
      )
      .subscribe();
  }

  handleSubAtaNumberChange() {
    this.subAtaNumberValue$
      .pipe(
        debounceTime(1000),
        tap((value) => {
          this.selectedForm.emit(this.form);
        })
      )
      .subscribe();
  }

  handleItemIdChange() {
    this.itemIdValue$
      .pipe(
        debounceTime(1000),
        tap((value) => {
          this.selectedForm.emit(this.form);
        })
      )
      .subscribe();
  }

  handleSubjectChange() {
    this.subjectValue$
      .pipe(
        debounceTime(1000),
        tap((value) => {
          this.selectedForm.emit(this.form);
        })
      )
      .subscribe();
  }

  onAdvancedSearch() {
    this.advanceSearchOpen = !this.advanceSearchOpen;
  }

  getStatus() {
    this.appState$
      .pipe(
        tap((state) => {
          this.status = state.statuses.map((data) => ({
            ...data,
          }));

          this.selectAllForDropdownStatus(this.status);
        })
      )
      .subscribe();
  }

  getCustomer() {
    this.appState$
      .pipe(
        tap((state) => {
          this.customers = state.customers.map((data) => ({
            ...data,
          }));

          this.selectAllForDropdownCustomer(this.customers);
        })
      )
      .subscribe();
  }

  getPriority() {
    this.appState$
      .pipe(
        tap((state) => {
          this.priorities = state.priorities.map((data) => ({
            ...data,
          }));
          this.selectAllForDropdownPriority(this.priorities);
        })
      )
      .subscribe();
  }

  getNoticeStatus() {
    this.appState$
      .pipe(
        tap((state) => {
          this.noticeStatuses = state.noticeStatuses.map((data) => ({
            ...data,
          }));
          this.selectAllForDropdownNoticeStatuses(this.noticeStatuses);
        })
      )
      .subscribe();
  }

  getRepetitive() {
    this.repetitive = this.repetitiveItem;

    this.selectAllForDropdownRepetitive(this.repetitive);
  }

  getAcType(params?) {
    const paramRequestAcType = {
      customer: params?.length
        ? params
        : this.role !== 'ADMIN' && this.role !== 'USER_GMF'
        ? this.role
        : null,
    };

    this.acTypeService
      .getACTypes(paramRequestAcType)
      .pipe(
        timeout(30000),
        catchError((err) => {
          this.acTypesLoading = false;
          this.actype.disable();
          this.logger.error(err.message);
          ToastNotif('error', err.message);
          return EMPTY;
        }),
        tap((response) => {
          if (response !== null) {
            this.acTypes = response.data;
            this.isSelectAllActype =
              this.selectedAcType.length === this.acTypes.length;
            this.selectAllForDropdownAcTypes(this.acTypes);
          }
          this.acTypesLoading = false;

          this.store.dispatch(
            AppAction.onLoadMasterAcTypes({ acTypes: response.data })
          );

          paramRequestAcType.customer && paramRequestAcType.customer?.length
            ? this.actype.enable()
            : this.actype.disable();
        })
      )
      .subscribe();
  }

  getCategory() {
    this.appState$
      .pipe(
        tap((state) => {
          this.categories = state.categories.map((data) => ({
            ...data,
          }));

          this.selectAllForDropdownCategory(this.categories);
        })
      )
      .subscribe();
  }

  getOption() {
    this.appState$
      .pipe(
        tap((state) => {
          this.options = state.options.map((data) => ({
            ...data,
          }));

          this.selectAllForDropdownOption(this.options);
        })
      )
      .subscribe();
  }

  getReason() {
    this.appState$
      .pipe(
        tap((state) => {
          this.reasons = state.reasons.map((data) => ({
            ...data,
          }));

          this.selectAllForDropdownReason(this.reasons);
        })
      )
      .subscribe();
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
          this.actype.disable();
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
    const selectedLength =
      this.selectedModule === this.hilEnum.MODULE
        ? event.length
        : event
        ? 1
        : 0;

    const activeUser =
      this.role !== 'ADMIN' && this.role !== 'USER_GMF' ? this.role : null;

    this.isSelectAllActype = selectedLength === this.acTypes.length;
    if (selectedLength === 0) {
      this.actype.setValue(null);
      this.acreg.setValue(null);
      this.acreg.disable();
      this.acRegs = [];

      if (this.selectedAcRegs.length > 0) {
        this.selectedAcRegs = [];
        this.acreg.setValue(null);
        this.isSelectAllAcReg = false;
      }

      this.selectedForm.emit(this.form);
    } else {
      this.acreg.enable();
      let aircraftType: string = '';
      const newAcregForm: string[] = [];
      const tempSelectedAcRegs: ACRegDTO[] = [];

      if (this.selectedModule === this.hilEnum.MODULE) {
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
      } else {
        Object.keys(event).forEach((key) => {
          if (key === 'aircraftType') {
            aircraftType = event[key];
          }
        });
      }

      this.selectedAcRegs = tempSelectedAcRegs;
      this.store.dispatch(
        AppAction.onLoadSearchResultSelectedAcRegs({
          selectedAcRegs: tempSelectedAcRegs,
        })
      );

      let customerParams: string = '';

      Array.isArray(this.selectedCustomer)
        ? this.selectedCustomer?.forEach((data, index) => {
            if (index !== this.selectedCustomer.length - 1) {
              customerParams += data.customer + ',';
            } else {
              customerParams += data.customer;
            }
          })
        : (customerParams = this.customer.value);

      const paramRequestAcRegs: ACRegParamsDTO = {
        aircraftType: aircraftType,
        customer: activeUser ? activeUser : customerParams,
      };
      this.selectedForm.emit(this.form);
      this.fetchAcRegsBasedOnAcType(paramRequestAcRegs);
    }
  }

  selectAllForDropdownStatus(items: StatusDTO[]) {
    let allSelect = (items) => {
      items.forEach((element) => {
        element['selectedAllStatus'] = 'selectedAllStatus';
      });
    };

    allSelect(items);
  }

  selectAllForDropdownCustomer(items: CustomerDTO[]) {
    let allSelect = (items) => {
      items.forEach((element) => {
        element['selectedAllCustomer'] = 'selectedAllCustomer';
      });
    };

    allSelect(items);
  }

  selectAllForDropdownPriority(items: PriorityDTO[]) {
    let allSelect = (items) => {
      items.forEach((element) => {
        element['selectedAllPriority'] = 'selectedAllPriority';
      });
    };

    allSelect(items);
  }

  selectAllForDropdownNoticeStatuses(items: NoticeStatusDTO[]) {
    let allSelect = (items) => {
      items.forEach((element) => {
        element['selectedAllNoticeStatus'] = 'selectedAllNoticeStatus';
      });
    };

    allSelect(items);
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

  selectAllForDropdownCategory(items: CategoryDTO[]) {
    let allSelect = (items) => {
      items.forEach((element) => {
        element['selectedAllCategory'] = 'selectedAllCategory';
      });
    };

    allSelect(items);
  }

  selectAllForDropdownOption(items: OptionDTO[]) {
    let allSelect = (items) => {
      items.forEach((element) => {
        element['selectedAllOptions'] = 'selectedAllOptions';
      });
    };

    allSelect(items);
  }

  selectAllForDropdownReason(items: ReasonDTO[]) {
    let allSelect = (items) => {
      items.forEach((element) => {
        element['selectedAllReasons'] = 'selectedAllReasons';
      });
    };

    allSelect(items);
  }

  selectAllForDropdownRepetitive(items: RepetitiveDTO[]) {
    let allSelect = (items) => {
      items.forEach((element) => {
        element['selectedAllRepetitive'] = 'selectedAllRepetitive';
      });
    };

    allSelect(items);
  }

  onAcRegGroupChange(event: ACRegDTO[]) {
    const selectedLength =
      this.selectedModule === this.hilEnum.MODULE
        ? event.length
        : event
        ? 1
        : 0;

    if (selectedLength === 0) {
      this.acreg.setValue(null);
    }

    this.selectedForm.emit(this.form);
    this.selectedAcRegs = event;
    this.store.dispatch(
      AppAction.onLoadSearchResultSelectedAcRegs({ selectedAcRegs: event })
    );
    this.isSelectAllAcReg = selectedLength === this.acRegs.length;
  }

  onStatusGroupChange(event: StatusDTO[]) {
    if (event.length === 0) {
      this.form.get('status').setValue(null);
    }

    this.selectedForm.emit(this.form);
    this.selectedStatus = event;
    this.store.dispatch(
      AppAction.onLoadSearchResultSelectedStatus({ selectedStatuses: event })
    );
    this.isSelectAllStatus = event.length === this.status.length;
  }

  onCustomerGroupChange(event: CustomerDTO[]) {
    const activeUser =
      this.role !== 'ADMIN' && this.role !== 'USER_GMF' ? this.role : null;

    if (event?.length === 0 || !event) {
      this.customer.setValue(activeUser);
      this.actype.setValue(null);
      this.acreg.setValue(null);
      this.acreg.disable();
    }
    this.selectedForm.emit(this.form);
    this.selectedCustomer = event;
    this.store.dispatch(
      AppAction.onLoadSearchResultSelectedCustomer({ selectedCustomer: event })
    );
    this.isSelectAllCustomer = event?.length === this.customers.length;

    let customerParams = [];

    Array.isArray(event)
      ? event.forEach((item) => customerParams.push(item.customer))
      : (customerParams = this.customer.value);

    this.getAcType(activeUser ? activeUser : customerParams);
  }

  onPriorityGroupChange(event: PriorityDTO[]) {
    if (event.length === 0) {
      this.priority.setValue(null);
    }
    this.selectedForm.emit(this.form);
    this.selectedPriority = event;
    this.store.dispatch(
      AppAction.onLoadSearchResultSelectedPriority({ selectedPriority: event })
    );
    this.isSelectAllPriority = event.length === this.priorities.length;
  }

  onCategoryGroupChange(event: CategoryDTO[]) {
    if (event.length === 0) {
      this.category.setValue(null);
    }
    this.selectedForm.emit(this.form);
    this.selectedCategory = event;
    this.store.dispatch(
      AppAction.onLoadSearchResultSelectedCategory({ selectedCategory: event })
    );
    this.isSelectAllCategory = event.length === this.categories.length;
  }

  onOptionGroupChange(event: OptionDTO[]) {
    if (event.length === 0) {
      this.option.setValue(null);
    }
    this.selectedForm.emit(this.form);
    this.selectedOption = event;
    this.store.dispatch(
      AppAction.onLoadSearchResultSelectedOption({ selectedOption: event })
    );
    this.isSelectAllOption = event.length === this.options.length;
  }

  onReasonGroupChange(event: ReasonDTO[]) {
    if (event.length === 0) {
      this.reason.setValue(null);
    }
    this.selectedForm.emit(this.form);
    this.selectedReason = event;
    this.store.dispatch(
      AppAction.onLoadSearchResultSelectedReason({ selectedReason: event })
    );
    this.isSelectAllReason = event.length === this.reasons.length;
  }

  onRepetitiveGroupChange(event: RepetitiveDTO[]) {
    const selectedLength =
      this.selectedModule === this.hilEnum.MODULE
        ? event.length
        : event
        ? 1
        : 0;

    if (selectedLength === 0) {
      this.repetitiveForm.setValue(null);
    }
    this.selectedForm.emit(this.form);
    this.selectedRepetitive = event;

    this.isSelectAllRepetitive = selectedLength === this.repetitive.length;
  }

  onNoticeOfStatusGroupChange(event: NoticeStatusDTO[]) {
    if (event.length === 0) {
      this.noticeStatus.setValue(null);
    }
    this.selectedForm.emit(this.form);
    this.selectedNoticeStatus = event;
    this.store.dispatch(
      AppAction.onLoadSearchResultSelectedNoticeStatus({
        selectedNoticeStatus: event,
      })
    );
    this.isSelectAllNoticeStatus = event.length === this.noticeStatuses.length;
  }

  get statuses() {
    return this.form.get('status');
  }

  get noticeStatus() {
    return this.form.get('noticeStatus');
  }

  get customer() {
    return this.form.get('customer');
  }

  get priority() {
    return this.form.get('priorityId');
  }

  get category() {
    return this.form.get('categoryId');
  }

  get option() {
    return this.form.get('optionId');
  }

  get reason() {
    return this.form.get('reason');
  }

  get actype() {
    return this.form.get('actype');
  }

  get acreg() {
    return this.form.get('acreg');
  }

  get repetitiveForm() {
    return this.form.get('repetitive');
  }

  onSubmit(): void {
    this.form.reset();
    this.isSelectAllActype = false;
    this.isSelectAllAcReg = false;
    this.isSelectAllCategory = false;
    this.isSelectAllCustomer = false;
    this.isSelectAllOption = false;
    this.isSelectAllPriority = false;
    this.isSelectAllReason = false;
    this.isSelectAllStatus = false;
    this.isSelectAllRepetitive = false;

    this.selectedForm.emit(this.form);
  }
}
