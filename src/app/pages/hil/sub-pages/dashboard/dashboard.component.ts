import { Component, OnInit } from '@angular/core';
import {
  EMPTY,
  Observable,
  Subject,
  catchError,
  takeUntil,
  tap,
  timeout,
} from 'rxjs';
import { BaseComponent } from 'src/app/core/components/base.component';
import { HilService } from '../../home.service';
import { HILDasboardDTO } from '../../dto/hil-dashboard.dto';
import { ToastrService } from 'ngx-toastr';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HilFeatureState } from '../../states/dashboard.feature';
import { Store } from '@ngrx/store';
import { HilState } from '../../states/dashboard.selector';
import * as DashboardAction from '../../states/dashboard.action';
import { DashboardYearDTO } from '../../dto/dashboard-year.dto';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';
import { KeycloakService } from 'keycloak-angular';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent extends BaseComponent implements OnInit {
  hilState$: Observable<HilFeatureState>;

  logger: LoggerService;
  selectedYear: { year: string };

  years: DashboardYearDTO[] = [];
  role: string;

  hilDasboardData: HILDasboardDTO | undefined;

  params: {
    year: string;
    role?: string;
  };
  constructor(
    private readonly store: Store,
    private readonly hilService: HilService,
    protected readonly keycloak: KeycloakService
  ) {
    super();
    this.logger = new LoggerService(DashboardComponent.name);
    this.hilState$ = this.store.select(HilState);

    this.getRole();
  }

  onUpdateYear(event: DashboardYearDTO) {
    this.params = {
      year: event.year,
      role: this.role,
    };
    this.fetchDashboardData(this.params);
  }

  ngOnInit(): void {
    this.fetchDashboardData(this.params);

    //TODO: if want load more years just change param on the function below
    //GET Last 10 Years
    this.initYears(10);
  }

  initYears(yearCount: number) {
    const currentYear = new Date().getFullYear();
    for (let index = 0; index < yearCount; index++) {
      this.years.push({ year: String(currentYear - index) });
    }
  }

  override ngOnDestroy(): void {
    this._onDestroy$.next();
    this._onDestroy$.complete();
    this.store.dispatch(DashboardAction.resetHILState());
  }

  fetchDashboardData(params): void {
    this.store.dispatch(DashboardAction.onClearHilByAircraftTypePerWeek());
    this.store.dispatch(DashboardAction.onClearHilByOptionPerType());
    this.store.dispatch(DashboardAction.onClearListFollowOn());

    this.hilService
      .getHilDashboard(params)
      .pipe(
        timeout(500000),
        catchError((err) => {
          this.logger.error(err.message);
          if (err.status !== 404) {
            ToastNotif('error', err.message);
          }
          return EMPTY;
        }),
        tap((result) => {
          if (result !== null) {
            ToastNotif('success', 'Successfully fetching HIL dashboard data');

            const hilByAircraftTypePerWeek =
              result.data.hilByAircraftTypePerWeek;
            const hilByOptionPerType = result.data.hilByOptionPerType;
            const hilWithoutFollowOn = result.data.hilWithoutFollowOn;

            this.store.dispatch(
              DashboardAction.onLoadHilByAircraftTypePerWeek(
                hilByAircraftTypePerWeek
              )
            );
            this.store.dispatch(
              DashboardAction.onLoadHilByOptionPerType(hilByOptionPerType)
            );
            this.store.dispatch(
              DashboardAction.onLoadHILWithoutFollowOn(hilWithoutFollowOn)
            );
          }
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  getRole() {
    const userRoles = this.keycloak.getUserRoles();

    const roleMap: { [key: string]: string } = {
      user_ga: 'USER_GA',
      user_qg: 'USER_QG',
      admin: 'ADMIN',
      user_gmf: 'USER_GMF',
    };

    for (const role of userRoles) {
      if (roleMap[role]) {
        this.role = roleMap[role];
        break;
      }
    }

    this.params = {
      year: String(new Date().getFullYear()),
      role: this.role,
    };
    this.selectedYear = { year: String(new Date().getFullYear()) };
  }
}
