import { Component, OnInit, ViewChild } from '@angular/core';
import { BaseComponent } from 'src/app/core/components/base.component';
import { InputGuidanceComponent } from '../../../components/input-guidance/input-guidance.component';
import { GuidanceDTO } from '../../../dtos/get/guidance.dto';
import { PersonalInformationDTO } from 'src/app/core/dtos/personal-information-dto';
import { ActivatedRoute, Router } from '@angular/router';
import { LocalstorageService } from 'src/app/core/services/localstorage/localstorage.service';
import { LocalServiceEnum } from 'src/app/core/enums/local-service.enum';
import { EMPTY, catchError, takeUntil, tap } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { GuidancePutDTO } from '../../../dtos/put/guidance-put.dto';
import { KeycloakService } from 'keycloak-angular';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';
import { GuidanceService } from '../../../guidance.service';

@Component({
  selector: 'app-detail-guidance',
  templateUrl: './detail-guidance.component.html',
  styleUrls: ['./detail-guidance.component.css'],
})
export class DetailGuidanceComponent extends BaseComponent implements OnInit {
  @ViewChild(InputGuidanceComponent) child: InputGuidanceComponent;

  uniqueGuidanceId: string;
  detailGuidance: GuidanceDTO;
  isLoadingPage: boolean = false;
  isLoadingBtn: boolean = false;
  isEditActive: boolean = false;
  role: string = '';
  userInfo: PersonalInformationDTO;

  constructor(
    private readonly guidanceService: GuidanceService,
    private readonly route: ActivatedRoute,
    private readonly localStorageService: LocalstorageService,
    private readonly router: Router,
    private readonly keycloakService: KeycloakService
  ) {
    super();
    let _uniqueId: string = this.route.snapshot.paramMap.get('uniqueId');

    this.uniqueGuidanceId = _uniqueId;
  }

  ngOnInit(): void {
    this.getRoleFromLocalStorage();
    if (this.role !== 'ADMIN') {
      this.router.navigate(['/guidance-application']);
    }

    this.isLoadingPage = true;
    this.getGuidanceDataById();
  }

  getRoleFromLocalStorage(): void {
    let _userInfo: any = {
      ...this.localStorageService.getData(LocalServiceEnum.USER_INFO),
    };
    this.userInfo = JSON.parse(_userInfo._result);

    const _role: any = {
      ...this.localStorageService.getData(LocalServiceEnum.ROLE),
    };

    if (!_role._result) {
      const keycloackRole = this.keycloakService.getUserRoles();

      if (keycloackRole.includes('admin')) {
        this.role = 'ADMIN';
      } else if (keycloackRole.includes('user') || !keycloackRole) {
        this.role = 'USER';
      }
    } else {
      this.role = _role._result;
    }
  }

  getGuidanceDataById(): void {
    this.guidanceService
      .getDetailData(this.uniqueGuidanceId)
      .pipe(
        catchError((err) => {
          this.isLoadingPage = false;
          ToastNotif('error', err.message);
          return EMPTY;
        }),
        tap((val) => {
          if (val) {
            ToastNotif('success', 'Successfully Fetching Detail Guidance');
            this.detailGuidance = val.data;
          }
          this.isLoadingPage = false;
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to edit this data?',
    icon: 'question',
  })
  toggleEditActive() {
    this.isEditActive = true;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to cancel this edit process?',
    icon: 'question',
  })
  toggleEditDeactive() {
    this.isEditActive = false;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to update this data?',
    icon: 'question',
  })
  editGuidance(): void {
    this.isLoadingBtn = true;
    const _object: GuidancePutDTO = {
      ...this.child.guidanceForm.value,
      title: this.child.guidanceForm.value.title,
      description: JSON.stringify({
        data: this.child.guidanceForm.value.description,
      }),
      updatedBy: this.userInfo.personalNumber,
      updatedAt: new Date(),
    };
    console.log(_object);

    if (
      _object.title === this.detailGuidance.title &&
      _object.description === this.detailGuidance.description
    ) {
      ToastNotif(
        'error',
        'All edited content is the same as the previous content'
      );
      this.isLoadingBtn = false;
    } else if (
      _object.title === '' &&
      _object.description === '{"data":[""]}'
    ) {
      ToastNotif('error', 'Title or description should not be empty');
      this.isLoadingBtn = false;
      return;
    } else if (_object.title === '') {
      ToastNotif('error', 'Title should not be empty');
      this.isLoadingBtn = false;
      return;
    } else if (_object.description === '{"data":[""]}') {
      ToastNotif('error', 'Description should not be empty');
      this.isLoadingBtn = false;
      return;
    }
    this.guidanceService
      .updateData(this.uniqueGuidanceId, _object)
      .pipe(
        tap({
          next: (val) => {
            ToastNotif('success', 'Update guidance successfully');
            setTimeout(() => {
              this.isLoadingBtn = false;
              this.router.navigate(['/guidance-application/manage']);
            }, 1000);
          },
          error: (error) => {
            this.isLoadingBtn = false;
            ToastNotif('error', 'Something went wrong, nothing changed');
          },
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteGuidance(id: string): void {
    this.isLoadingBtn = true;
    this.guidanceService
      .deleteData(id)
      .pipe(
        tap({
          next: (val) => {
            ToastNotif('success', 'Delete guidance successfully');
            setTimeout(() => {
              this.isLoadingBtn = false;
              this.router.navigate(['/guidance-application/manage']);
            }, 1000);
          },
          error: (error) => {
            this.isLoadingBtn = false;
            ToastNotif('error', 'Something went wrong, nothing changed');
          },
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }
}
