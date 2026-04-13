import { Component, OnInit, ViewChild } from '@angular/core';
import { BaseComponent } from 'src/app/core/components/base.component';
import { InputGuidanceComponent } from '../../../components/input-guidance/input-guidance.component';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { takeUntil, tap } from 'rxjs';
import { PersonalInformationDTO } from 'src/app/core/dtos/personal-information-dto';
import { LocalstorageService } from 'src/app/core/services/localstorage/localstorage.service';
import { Router } from '@angular/router';
import { LocalServiceEnum } from 'src/app/core/enums/local-service.enum';
import { GuidancePostDTO } from '../../../dtos/post/guidance-post.dto';
import { KeycloakService } from 'keycloak-angular';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';
import { GuidanceService } from '../../../guidance.service';

@Component({
  selector: 'app-create-guidance',
  templateUrl: './create-guidance.component.html',
  styleUrls: ['./create-guidance.component.css'],
})
export class CreateGuidanceComponent extends BaseComponent implements OnInit {
  @ViewChild(InputGuidanceComponent) child: InputGuidanceComponent;

  userInfo: PersonalInformationDTO;
  isLoadingBtn: boolean = false;
  role: string = '';

  constructor(
    private readonly guidanceService: GuidanceService,
    private readonly localStorageService: LocalstorageService,
    private readonly keycloakService: KeycloakService,
    private readonly router: Router
  ) {
    super();
  }

  ngOnInit(): void {
    this.getRoleFromLocalStorage();

    if (this.role !== 'ADMIN') {
      this.router.navigate(['/guidance-application']);
    }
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
      } else {
        this.role = 'USER';
      }
    } else {
      this.role = _role._result;
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to add this data?',
    icon: 'question',
  })
  addGuidance(): void {
    this.isLoadingBtn = true;
    const _object: GuidancePostDTO = {
      title: this.child.guidanceForm.value.title,
      description: JSON.stringify({
        data: this.child.guidanceForm.value.description,
      }),
      createdBy: this.userInfo.personalNumber,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    if (_object.title == '' && _object.description === '{"data":[""]}') {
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
      .storeData(_object)
      .pipe(
        tap({
          next: (val) => {
            ToastNotif('success', 'Add guidance successfully');
            setTimeout(() => {
              this.isLoadingBtn = false;
              this.router.navigate(['/guidance-application']);
            }, 1000);
          },
          error: (error) => {
            this.isLoadingBtn = false;
            ToastNotif('error', `${error.error?.message[0]}`);
          },
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }
}
