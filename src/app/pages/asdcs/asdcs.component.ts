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
  toArray,
} from 'rxjs';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { AsdcsEnum } from 'src/app/core/enums/asdcs.enum';
import { FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AsdcsService } from './asdcs.service';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { AsdcsState } from './states/dashboard.selector';
import { AsdcsFeatureState } from './states/dashboard.feature';
import * as AsdcsAction from '../asdcs/states/dashboard.action';
import { RequestCardParamsDTO } from 'src/app/core/dtos/params.dto';
import { SearchAdvancedResultDTO } from 'src/app/core/dtos/result/search-advanced.result-dto';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';
import { BaseComponent } from 'src/app/core/components/base.component';
import { KeycloakService } from 'keycloak-angular';

@Component({
  selector: 'app-asdcs',
  templateUrl: './asdcs.component.html',
  styleUrls: ['./asdcs.component.css'],
  animations: [
    trigger('fadeInOut', [
      state('void', style({ opacity: 0, transform: 'translateX(100%)' })),
      transition('void <=> *', animate('500ms ease-in-out')), // Durasi 500ms, ease-in-out
    ]),
    trigger('gridChange', [
      state('show', style({ gridTemplateColumns: '1fr 1fr 1fr' })),
      state('hide', style({ gridTemplateColumns: '1fr' })),
      transition('show <=> hide', animate('300ms')),
    ]),
  ],
})
export class AsdcsComponent extends BaseComponent implements OnInit {
  asdcsState$: Observable<AsdcsFeatureState>;
  totalAircraftData: number;
  logger: LoggerService;

  moduleName: string = AsdcsEnum.MODULE;

  selectedSort: { sortBy: string };

  sorts = [
    { sortBy: 'duedate', sortByName: 'Due Date' },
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

  isLoadMore: boolean = false;
  noDataExist: boolean = false;

  params: RequestCardParamsDTO = {
    page: 1,
    perPage: 30,
    status: 1,
  };

  isThereFilterResultValue: boolean = false;
  isThereSearchResultValue: boolean = false;

  searchResult: SearchAdvancedResultDTO | undefined;
  isResetAnotherResult: boolean = false;

  showDetailCard: boolean = false;

  activedUser: string;

  constructor(
    private readonly store: Store,
    private readonly asdcsService: AsdcsService,
    protected readonly keycloak: KeycloakService
  ) {
    super();
    this.logger = new LoggerService(AsdcsComponent.name);
    this.asdcsState$ = this.store.select(AsdcsState);
    this.asdcsState$
      .pipe(
        distinctUntilChanged(),
        map((res) => res.detailAsdcs),
        tap((detail) => {
          // if (detail) {
          //   this.scrollToTop();
          // }
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
    this.selectedSort = { sortBy: null };

    this.getRole();
  }

  ngOnInit() {
    this.fetchListAsdcs(this.params);
  }

  override ngOnDestroy(): void {
    this._onDestroy$.next();
    this._onDestroy$.complete();
    this.store.dispatch(AsdcsAction.resetASDCSState());
  }

  fetchListAsdcs(params?: RequestCardParamsDTO): void {
    this.store.dispatch(AsdcsAction.onClearListAsdcs());
    this.asdcsService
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
              differenceToDate: Math.abs(
                new Date(item.dueDate).getTime() - new Date().getTime()
              ),
            };
          } else {
            return null;
          }
        }),
        toArray(),
        // map((item) => {
        //   return item.sort((a, b) => a.differenceToDate - b.differenceToDate)
        // }),
        tap((item) => {
          if (item) {
            item.forEach((val) => {
              this.store.dispatch(AsdcsAction.onLoadListAsdcs(val));
            });
          }
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  onCloseDetail() {
    this.store.dispatch(AsdcsAction.onClearDetailAsdcs());
    this.store.dispatch(AsdcsAction.onClearSelectedListAsdcs());
  }

  onShowSearchModal(): void {
    this.modalSearchOpen = true;
  }

  onGetResetConfirmationFromFilterForm(event: boolean): void {
    this.isResetAnotherResult = event;
  }

  onGetFilterForm(form: FormGroup): void {
    this.store.dispatch(AsdcsAction.onClearDetailAsdcs());
    this.store.dispatch(AsdcsAction.onClearSelectedListAsdcs());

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
          noticeStatus: form.value.noticeStatus,
          reason: form.value.reason,
          actype: form.value.actype,
          acreg: form.value.acreg,
        };

        this.fetchListAsdcs(this.params);
      }
    } else {
      this.params = {
        ...this.params,
        status: form.value.status,
        customer: form.value.customer,
        noticeStatus: form.value.noticeStatus,
        reason: form.value.reason,
        actype: form.value.actype,
        acreg: form.value.acreg,
        repetitive: form.value.repetitive,
      };

      this.fetchListAsdcs(this.params);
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
    this.store.dispatch(AsdcsAction.onClearDetailAsdcs());
    this.store.dispatch(AsdcsAction.onClearSelectedListAsdcs());
    this.params.orderBy = event?.sortBy ?? '';
    this.fetchListAsdcs(this.params);
  }

  loadMoreData(): void {
    this.store.dispatch(AsdcsAction.onClearDetailAsdcs());
    this.store.dispatch(AsdcsAction.onClearSelectedListAsdcs());
    this.params.perPage += 30;
    this.fetchListAsdcs(this.params);
  }

  private updateSearchParams(params: any): void {
    this.resetValueFilter();
    this.store.dispatch(AsdcsAction.onClearDetailAsdcs());
    this.store.dispatch(AsdcsAction.onClearSelectedListAsdcs());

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

    this.fetchListAsdcs(this.params);
  }

  private resetValueFilter(): void {
    this.params = {
      ...this.params,
      status: 1,
      customer:
        this.activedUser !== 'ADMIN' && this.activedUser
          ? this.activedUser
          : null,
      reason: '',
      actype: null,
      acreg: null,
      noticeStatus: '',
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
    } else if (userRoles.includes('USER_GMF')) {
      this.activedUser = 'USER_GMF';
    } else {
      this.activedUser = null;
    }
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
