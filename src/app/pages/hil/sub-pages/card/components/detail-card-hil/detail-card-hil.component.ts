import { EventEmitter, Component, OnInit, Output, Input } from '@angular/core';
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
  Subject,
  catchError,
  distinctUntilChanged,
  map,
  takeUntil,
  tap,
} from 'rxjs';
import { Modal } from 'flowbite';
import { BaseComponent } from 'src/app/core/components/base.component';
import { ListCardHilDTO } from 'src/app/pages/hil/dto/card-list-hil.dto';
import { FollowOnItemDTO } from 'src/app/core/dtos/follow-on/list-follow-on.dto';
import { KeycloakService } from 'keycloak-angular';
import { UserSoeService } from 'src/app/core/services/user.soe.service';
import { LocalstorageService } from 'src/app/core/services/localstorage/localstorage.service';
import { LocalServiceEnum } from 'src/app/core/enums/local-service.enum';
import { PersonalInformationDTO } from 'src/app/core/dtos/personal-information-dto';
import { FormGroup } from '@angular/forms';
import { HilService } from '../../../../home.service';
import { RequestParamAddFollowOnHIL } from 'src/app/core/dtos/follow-on/request-follow-on.dto';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';
import { Store } from '@ngrx/store';
import { HilFeatureState } from 'src/app/pages/hil/states/dashboard.feature';
import { HilState } from 'src/app/pages/hil/states/dashboard.selector';
import * as HilAction from '../../../../states/dashboard.action';
import { PrintService } from './print/print.service';

@Component({
  selector: 'app-detail-card-hil',
  templateUrl: './detail-card-hil.component.html',
  styleUrls: ['./detail-card-hil.component.css'],
})
export class DetailCardHilComponent extends BaseComponent implements OnInit {
  @Input() detailData: ListCardHilDTO;
  @Input() listFollowOnData: FollowOnItemDTO[];
  @Output() closeDetail = new EventEmitter();
  @Output() openDetail = new EventEmitter();

  logger: LoggerService;
  personalInformation: PersonalInformationDTO = <PersonalInformationDTO>{};

  hilState$: Observable<HilFeatureState>;

  faChevronLeft = faChevronLeft;
  faCircleX = faCircleXmark;
  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faSearch = faSearch;
  faPrint = faPrint;
  faPensquer = faPenToSquare;
  faCirclePlus = faCirclePlus;

  modalAddNewOpen: boolean = false;
  modalChangeOptionOpen: boolean = false;

  followOnListState$: FollowOnItemDTO[] = [];
  detailHILState$: ListCardHilDTO;
  hilListState$: ListCardHilDTO[] = [];

  userRole: string = '';

  constructor(
    private readonly store: Store,
    private readonly keycloakService: KeycloakService,
    private readonly userSoeService: UserSoeService,
    private readonly localStorageService: LocalstorageService,
    private readonly hilService: HilService,
    private readonly printService: PrintService
  ) {
    super();
    this.logger = new LoggerService(DetailCardHilComponent.name);
    this.hilState$ = this.store.select(HilState);
    this.hilState$
      .pipe(
        distinctUntilChanged(),
        tap((res) => {
          this.followOnListState$ = res.listFollowOn;
          this.detailHILState$ = res.detailHil;
          this.hilListState$ = res.listHil;
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  ngOnInit() {
    this.getUserData();
  }

  onCloseClick() {
    this.closeDetail.emit();
  }

  onShowModalAdd(): void {
    this.modalAddNewOpen = true;
  }

  onShowModalChange(): void {
    this.modalChangeOptionOpen = true;
  }

  getRoleFromLocalStorage(): void {
    const _role: any = {
      ...this.localStorageService.getData(LocalServiceEnum.ROLE),
    };

    if (!_role._result) {
      const keycloackRole = this.keycloakService.getUserRoles();

      if (keycloackRole.includes('admin')) {
        this.userRole = 'ADMIN';
      } else if (keycloackRole.includes('user') || !keycloackRole) {
        this.userRole = 'USER';
      }
    } else {
      this.userRole = _role._result;
    }
  }

  getUserData(): void {
    this.userSoeService
      .getUser()
      .pipe(
        tap((res) => {
          this.personalInformation = res.body;
          this.getRoleFromLocalStorage();
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  getAddFollowOnForm(form: FormGroup): void {
    const bodyRequest: RequestParamAddFollowOnHIL = {
      uniqueIndex: this.detailData.uniqueIndex,
      hilItemId: this.detailData.hilItemId,
      followOnDescription: form.value.followOnDescription,
      authorUnit: form.value.authorUnit,
      authorName: form.value.authorName,
      nextHandlingUnit: form.value.nextHandlingUnit,
      reasonId: form.value.reasonId,
      followOnDate: form.value.followOnDate,
      snIn: form.value.snIn,
      snOut: form.value.snOut,
      partNumber: form.value.partNumber,
      partName: form.value.partName,
    };

    this.hilService
      .addFollowOnHil(bodyRequest)
      .pipe(
        catchError((err) => {
          this.logger.error(err.message);
          ToastNotif('error', err.error.message);
          return EMPTY;
        }),
        tap((res) => {
          if (res.meta.status === 'OK' && res.data) {
            ToastNotif('success', `Successfully adding new follow on data`);

            const detailHil = { ...this.detailHILState$ };
            this.store.dispatch(HilAction.onClearDetailHil());

            // replace one updated item on list state
            const followOnList = this.followOnListState$.map((list) => ({
              ...list,
            }));

            this.store.dispatch(HilAction.onClearListFollowOn());

            //load data on follow on list state
            this.store.dispatch(HilAction.onLoadListFollowOn(res.data));
            //load existing data follow on list state
            followOnList.map((data) => {
              this.store.dispatch(HilAction.onLoadListFollowOn(data));
            });

            detailHil.listFollowOn = this.followOnListState$;

            //reload the detail and selected item
            this.store.dispatch(HilAction.onLoadDetailLHil(detailHil));
            this.store.dispatch(HilAction.onLoadSelectedListHil(detailHil));

            // replace one updated detail on list hil state
            const hilList = this.hilListState$.map((list) => ({
              ...list,
            }));
            this.store.dispatch(HilAction.onClearListHil());

            let updatedListHil: ListCardHilDTO;
            hilList.map((data) => {
              if (data.uniqueIndex === detailHil.uniqueIndex) {
                data = detailHil;

                updatedListHil = data;
                updatedListHil.lastFollowOnDescription = bodyRequest.followOnDescription;
              }

              this.store.dispatch(HilAction.onLoadListHil(data));
            });
            this.modalAddNewOpen = false;
          } else {
            ToastNotif('error', `Error while adding new follow on data`);
          }
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  printDetail(): void {
    this.printService.print(this.personalInformation, this.detailData);
  }
}
