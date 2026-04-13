import { Component, OnInit } from '@angular/core';
import {
  faChevronLeft,
  faCircleXmark,
  faEye,
  faEyeSlash,
  faSearch,
  faPenToSquare,
  faPrint,
  faCirclePlus,
} from '@fortawesome/free-solid-svg-icons';
import {
  EMPTY,
  Observable,
  catchError,
  concatMap,
  distinctUntilChanged,
  from,
  map,
  of,
  takeUntil,
  tap,
} from 'rxjs';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { Store } from '@ngrx/store';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HilFeatureState } from '../../states/dashboard.feature';
import { HilState } from '../../states/dashboard.selector';
import * as HilAction from '../../states/dashboard.action';
import { HilService } from '../../home.service';
import { HilEnum } from 'src/app/core/enums/hil.enum';
import { FormGroup } from '@angular/forms';
import { RequestCardParamsDTO } from 'src/app/core/dtos/params.dto';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';
import { SearchAdvancedResultDTO } from 'src/app/core/dtos/result/search-advanced.result-dto';
import { BaseComponent } from 'src/app/core/components/base.component';
import { KeycloakService } from 'keycloak-angular';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css'],
  animations: [
    trigger('fadeInOut', [
      state('void', style({ opacity: 0, transform: 'translateX(100%)' })),
      transition('void <=> *', animate('500ms ease-in-out')), // Durasi 500ms, ease-in-out
    ]),
  ],
})
export class CardComponent extends BaseComponent implements OnInit {
  hilState$: Observable<HilFeatureState>;
  logger: LoggerService;
  totalAircraftData: number;
  moduleName: string = HilEnum.MODULE;

  selectedSort: { sortBy: string };

  sorts = [
    { sortBy: 'priority', sortByName: 'Priority' },
    { sortBy: 'acreg', sortByName: 'A/C Reg' },
  ];

  modalSearchOpen: boolean = false;

  faChevronLeft = faChevronLeft;
  faCircleX = faCircleXmark;
  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faSearch = faSearch;
  faPrint = faPrint;
  faPensquer = faPenToSquare;
  faCirclePlus = faCirclePlus;

  activedUser: string;

  isLoadMore: boolean = false;
  noDataExist: boolean = false;

  params: RequestCardParamsDTO = {
    page: 1,
    perPage: 30,
    status: 1,
  };

  isThereFilterResultValue: boolean = false;
  isThereSearchResultValue: boolean = false;

  searchResult: SearchAdvancedResultDTO = <SearchAdvancedResultDTO>{};
  isResetAnotherResult: boolean = false;

  constructor(
    private readonly store: Store,
    private readonly hilService: HilService,
    protected readonly keycloak: KeycloakService
  ) {
    super();
    this.logger = new LoggerService(CardComponent.name);
    this.hilState$ = this.store.select(HilState);
    this.hilState$
      .pipe(
        distinctUntilChanged(),
        map((res) => res.detailHil),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
    this.selectedSort = { sortBy: null };

    this.getRole();
  }

  ngOnInit() {
    this.fetchListHil(this.params);
  }

  override ngOnDestroy(): void {
    this._onDestroy$.next();
    this._onDestroy$.complete();
    this.store.dispatch(HilAction.resetHILState());
  }

  fetchListHil(params?: RequestCardParamsDTO): void {
    this.searchResult = Object.entries(params).reduce((acc, [key, value]) => {
      if (key !== 'page' && key !== 'perPage') {
        acc[key] = value ? [].concat(value) : null;
      }
      return acc;
    }, {});

    this.store.dispatch(HilAction.onClearListHil());
    this.hilService
      .getListCard(params)
      .pipe(
        catchError((err) => {
          this.logger.error(err.message);
          ToastNotif('error', err.message);
          this.noDataExist = true;
          return EMPTY;
        }),
        concatMap((res) => {
          this.totalAircraftData = res.meta.pagination.totalItems;
          if (res.meta.status === 'OK') {
            ToastNotif(
              'success',
              res.data.length > 0
                ? `Successfully fetching ${res.data.length} data`
                : 'Fetching was successful, but no data was returned'
            );
            this.noDataExist = res.data.length === 0;
            this.isLoadMore = res.meta.pagination.hasNext;
            return from(res.data); // Emit each item one by one
          } else {
            this.noDataExist = true;
            this.isLoadMore = false;
            return of(null); // Emit a null value if the status is not 'Success' or 'data' is missing
          }
        }),
        map((item) => {
          if (item) {
            return {
              ...item,
              listFollowOn:
                item.listFollowOn && item.listFollowOn.length > 0
                  ? item.listFollowOn.sort((a, b) => b.id - a.id)
                  : item.listFollowOn,
            };
          } else {
            return null;
          }
        }),
        tap((item) => {
          if (item) {
            this.store.dispatch(HilAction.onLoadListHil(item));
          }

          if (!params.customer) {
            this.searchResult.actype = null;
          }
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  closeDetail() {
    this.store.dispatch(HilAction.onClearDetailHil());
    this.store.dispatch(HilAction.onClearSelectedListHil());
  }

  onShowSearchModal(): void {
    this.modalSearchOpen = true;
  }

  onGetResetConfirmationFromFilterForm(event: boolean): void {
    this.isResetAnotherResult = event;
  }

  onGetFilterForm(form: FormGroup): void {
    this.store.dispatch(HilAction.onClearDetailHil());
    this.store.dispatch(HilAction.onClearSelectedListHil());

    if (this.isThereSearchResultValue) {
      if (this.isResetAnotherResult) {
        this.resetValueSearch();
        this.searchResult = {
          acreg: null,
          actype: null,
          ataNumber: '',
          dateCloseFrom: '',
          dateCloseTo: '',
          dateOccurFrom: '',
          dateOccurTo: '',
          dueDateFrom: '',
          dueDateTo: '',
          itemId: '',
          subAtaNumber: '',
          subject: '',
        };

        this.params = {
          ...this.params,
          status: form.value.status,
          customer: form.value.customer,
          priorityId: form.value.priorityId,
          categoryId: form.value.categoryId,
          optionId: form.value.optionId,
          reason: form.value.reason,
          actype: form.value.actype,
          acreg: form.value.acreg,
          itemId: form.value.itemId,
          repetitive: form.value.repetitive,
          noticeStatus: form.value.noticeStatus,
        };

        this.fetchListHil(this.params);
      }
    } else {
      this.params = {
        ...this.params,
        status: form.value.status,
        customer: form.value.customer,
        priorityId: form.value.priorityId,
        categoryId: form.value.categoryId,
        optionId: form.value.optionId,
        reason: form.value.reason,
        actype: form.value.actype,
        acreg: form.value.acreg,
        itemId: form.value.itemId,
        subject: form.value.subject,
        ataNumber: form.value.ataNumber,
        subAtaNumber: form.value.subAtaNumber,
        dateOccurFrom: form.value.dateOccurFrom,
        dateOccurTo: form.value.dateOccurTo,
        dueDateFrom: form.value.dueDateFrom,
        dueDateTo: form.value.dueDateTo,
        dateCloseFrom: form.value.dateCloseFrom,
        dateCloseTo: form.value.dateCloseTo,
        repetitive: form.value.repetitive,
        noticeStatus: form.value.noticeStatus,
      };
      this.fetchListHil(this.params);
    }
  }

  onGetSearchForm(form: FormGroup): void {
    this.searchResult = form.value;
    this.updateSearchParams(form.value);
  }

  onSearchResultChange(): void {
    this.updateSearchParams(this.searchResult);
  }

  onUpdateSort(event: { sortBy: string; sortByName: string }) {
    this.store.dispatch(HilAction.onClearDetailHil());
    this.store.dispatch(HilAction.onClearSelectedListHil());
    this.params.orderBy = event?.sortBy ?? '';
    this.fetchListHil(this.params);
  }

  loadMoreData(): void {
    this.store.dispatch(HilAction.onClearDetailHil());
    this.store.dispatch(HilAction.onClearSelectedListHil());
    this.params.perPage += 30;
    this.fetchListHil(this.params);
  }

  private updateSearchParams(params: any): void {
    this.resetValueFilter();
    this.store.dispatch(HilAction.onClearDetailHil());
    this.store.dispatch(HilAction.onClearSelectedListHil());

    // Check if at least one value is truthy (non-null and non-undefined)
    const hasValue = Object.values(params).some(
      (value) => value !== null && value !== undefined && value !== ''
    );
    this.isThereSearchResultValue = hasValue;

    this.params = {
      ...this.params,
      itemId: params.itemId,
      subject: params.subject,
      ataNumber: params.ataNumber,
      subAtaNumber: params.subAtaNumber,
      dateOccurFrom: params.dateOccurFrom,
      dateOccurTo: params.dateOccurTo,
      dueDateFrom: params.dueDateFrom,
      dueDateTo: params.dueDateTo,
      dateCloseFrom: params.dateCloseFrom,
      dateCloseTo: params.dateCloseTo,
    };

    this.params.actype = this.formatArrayToString(params.actype);
    this.params.acreg = this.formatArrayToString(params.acreg);
    // --------------
    this.params.customer =
      this.activedUser !== 'ADMIN' && this.activedUser !== 'USER_GMF'
        ? this.activedUser
        : null;
    this.fetchListHil(this.params);
  }

  private resetValueFilter(): void {
    this.params = {
      ...this.params,
      status: 1,
      customer: this.activedUser,
      priorityId: '',
      categoryId: '',
      optionId: null,
      reason: '',
      actype: null,
      acreg: null,
      repetitive: null,
    };
  }

  private resetValueSearch(): void {
    this.params = {
      ...this.params,
      itemId: '',
      subject: '',
      ataNumber: '',
      subAtaNumber: '',
      dateOccurFrom: '',
      dateOccurTo: '',
      dueDateFrom: '',
      dueDateTo: '',
      dateCloseFrom: '',
      dateCloseTo: '',
      actype: null,
      acreg: null,
    };

    this.isThereSearchResultValue = false;
  }

  getRole() {
    const userRoles = this.keycloak.getUserRoles();
    if (userRoles.includes('user_ga')) {
      this.activedUser = 'GA';
      this.params.customer = 'GA';
    } else if (userRoles.includes('user_qg')) {
      this.activedUser = 'QG';
      this.params.customer = 'QG';
    } else if (userRoles.includes('admin')) {
      this.activedUser = 'ADMIN';
    }
  }

  onExport() {
    let params = {
      status: this.params.status,
      customer: this.params.customer,
      priorityId: this.params.priorityId,
      categoryId: this.params.categoryId,
      optionId: this.params.optionId,
      reason: this.params.reason,
      actype: this.params.actype,
      acreg: this.params.acreg,
      itemId: this.params.itemId,
      subject: this.params.subject,
      ataNumber: this.params.ataNumber,
      subAtaNumber: this.params.subAtaNumber,
      dateOccurFrom: this.params.dateOccurFrom,
      dateOccurTo: this.params.dateOccurTo,
      dueDateFrom: this.params.dueDateFrom,
      dueDateTo: this.params.dueDateTo,
      dateCloseFrom: this.params.dateCloseFrom,
      dateCloseTo: this.params.dateCloseTo,
      repetitive: this.params.repetitive,
      noticeStatus: this.params.noticeStatus,
    };

    this.hilService.onExport(params).subscribe((data: Blob) => {
      this.downloadFile(data);
    });
  }
  private downloadFile(data: Blob): void {
    const blob = new Blob([data], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'exported_data.xlsx'; // Nama file yang ingin Anda berikan
    link.click();
    window.URL.revokeObjectURL(url);
    link.remove();
  }

  private formatArrayToString(arr: string[] | null): string {
    if (!arr || arr.length === 0) return '';
    return arr.join(',');
  }

  //scrolling to the top when item is selected
  private scrollToTop() {
    // Scroll the window to the top
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Use 'auto' for instant scrolling
  }
}
