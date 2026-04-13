import {
  EventEmitter,
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  Output,
  Input,
} from '@angular/core';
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
  takeUntil,
  tap,
} from 'rxjs';
import { BaseComponent } from 'src/app/core/components/base.component';
import { ListCardAsdcsDTO } from '../../dto/list-card-asdcs.dto';
import { PersonalInformationDTO } from 'src/app/core/dtos/personal-information-dto';
import { KeycloakService } from 'keycloak-angular';
import { UserSoeService } from 'src/app/core/services/user.soe.service';
import { LocalstorageService } from 'src/app/core/services/localstorage/localstorage.service';
import { LocalServiceEnum } from 'src/app/core/enums/local-service.enum';
import { Store } from '@ngrx/store';
import { AsdcsService } from '../../asdcs.service';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { AsdcsFeatureState } from '../../states/dashboard.feature';
import { AsdcsState } from '../../states/dashboard.selector';
import { FormGroup } from '@angular/forms';
import { RequestParamAddFollowOnASDCS } from 'src/app/core/dtos/follow-on/request-follow-on.dto';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';
import * as AsdcsAction from '../../states/dashboard.action';
import { FollowOnItemDTO } from 'src/app/core/dtos/follow-on/list-follow-on.dto';
import { PrintService } from './print/print.service';

@Component({
  selector: 'app-detail-card',
  templateUrl: './detail-card.component.html',
  styleUrls: ['./detail-card.component.css'],
})
export class DetailCardComponent extends BaseComponent implements OnInit {
  @Input() detailData: ListCardAsdcsDTO;
  @Input() listFollowOnData: FollowOnItemDTO[];
  @Output() closeDetail = new EventEmitter();
  @Output() openDetail = new EventEmitter();

  logger: LoggerService;
  personalInformation: PersonalInformationDTO = <PersonalInformationDTO>{};

  asdcsState$: Observable<AsdcsFeatureState>;

  faChevronLeft = faChevronLeft;
  faCircleX = faCircleXmark;
  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faSearch = faSearch;
  faPrint = faPrint;
  faPensquer = faPenToSquare;
  faCirclePlus = faCirclePlus;

  modalAddOpen: boolean = false;

  followOnListState$: FollowOnItemDTO[] = [];
  detailAsdcsState$: ListCardAsdcsDTO;
  asdcsListState$: ListCardAsdcsDTO[] = [];

  userRole: string = '';

  constructor(
    private readonly store: Store,
    private readonly keycloakService: KeycloakService,
    private readonly userSoeService: UserSoeService,
    private readonly localStorageService: LocalstorageService,
    private readonly asdcsService: AsdcsService,
    private readonly printService: PrintService
  ) {
    super();
    this.logger = new LoggerService(DetailCardComponent.name);
    this.asdcsState$ = this.store.select(AsdcsState);
    this.asdcsState$
      .pipe(
        distinctUntilChanged(),
        tap((res) => {
          this.followOnListState$ = res.listAsdcsFollowOn;
          this.detailAsdcsState$ = res.detailAsdcs;
          this.asdcsListState$ = res.listAsdcs;
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  ngOnInit() {
    this.getUserData();
  }

  onCloseClick() {
    this.store.dispatch(AsdcsAction.onClearDetailAsdcs());
    this.store.dispatch(AsdcsAction.onClearSelectedListAsdcs());
  }

  onShowModalAdd(): void {
    this.modalAddOpen = true;
  }

  getRoleFromLocalStorage(): void {
    const _role: any = {
      ...this.localStorageService.getData(LocalServiceEnum.ROLE),
    };

    if (!_role._result) {
      const keycloackRole = this.keycloakService.getUserRoles();

      if (keycloackRole.includes('admin')) {
        this.userRole = 'ADMIN';
      } else {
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
    const bodyRequest: RequestParamAddFollowOnASDCS = {
      uniqueIndex: this.detailData.uniqueIndex,
      // asdcsItemId: this.detailData.asdcsItemId, //TODO: uncomment it later
      hilItemId: this.detailData.asdcsItemId, //TODO: delete it later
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

    this.asdcsService
      .addFollowOnAsdcs(bodyRequest)
      .pipe(
        catchError((err) => {
          this.logger.error(err.message);
          console.log(err);
          ToastNotif('error', err.error.message);
          return EMPTY;
        }),
        tap((res) => {
          if (res.meta.status === 'OK' && res.data) {
            ToastNotif('success', `Successfully adding new follow on data`);

            const detailAsdcs = { ...this.detailAsdcsState$ };
            this.store.dispatch(AsdcsAction.onClearDetailAsdcs());

            // replace one updated item on list state
            const followOnList = this.followOnListState$.map((list) => ({
              ...list,
            }));

            this.store.dispatch(AsdcsAction.onClearListFollowOn());

            //load data on follow on list state
            this.store.dispatch(AsdcsAction.onLoadListFollowOn(res.data));
            //load existing data follow on list state
            followOnList.map((data) => {
              this.store.dispatch(AsdcsAction.onLoadListFollowOn(data));
            });

            detailAsdcs.listFollowOn = this.followOnListState$;

            //reload the detail and selected item
            this.store.dispatch(AsdcsAction.onLoadDetailLAsdcs(detailAsdcs));
            this.store.dispatch(
              AsdcsAction.onLoadSelectedListAsdcs(detailAsdcs)
            );

            // replace one updated detail on list hil state
            const hilList = this.asdcsListState$.map((list) => ({
              ...list,
            }));
            this.store.dispatch(AsdcsAction.onClearListAsdcs());
            hilList.map((data) => {
              if (data.uniqueIndex === detailAsdcs.uniqueIndex) {
                data = detailAsdcs;
              }
              this.store.dispatch(AsdcsAction.onLoadListAsdcs(data));
            });

            this.modalAddOpen = false;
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
