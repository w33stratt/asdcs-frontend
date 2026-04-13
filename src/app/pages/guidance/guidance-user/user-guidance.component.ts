import { Component, OnInit } from '@angular/core';
import { BaseComponent } from 'src/app/core/components/base.component';
import { GuidanceDTO } from '../dtos/get/guidance.dto';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { takeUntil, tap } from 'rxjs';
import { LocalstorageService } from '../../../core/services/localstorage/localstorage.service';
import { LocalServiceEnum } from 'src/app/core/enums/local-service.enum';
import { KeycloakService } from 'keycloak-angular';
import { ActivatedRoute, Router } from '@angular/router';
import { GuidanceService } from '../guidance.service';

@Component({
  selector: 'app-user-guidance',
  templateUrl: './user-guidance.component.html',
  styleUrls: ['./user-guidance.component.css'],
})
export class UserGuidanceComponent extends BaseComponent implements OnInit {
  role: string = '';

  guidanceData: GuidanceDTO[] = [];
  guidanceForm: FormGroup;
  isLoadingDesc: boolean = false;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly guidanceService: GuidanceService,
    private readonly localStorageService: LocalstorageService,
    private readonly keycloakService: KeycloakService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    super();
  }

  ngOnInit(): void {
    this.getRoleFromLocalStorage();

    const allowedRole = this.route.snapshot.data['role'];

    if (allowedRole === 'ADMIN' && this.role !== allowedRole) {
      //Go to guidance user page
      this.router.navigate(['/guidance-application']);
    } else if (allowedRole === 'USER' && this.role !== allowedRole) {
      //Go to guidance admin page
      this.router.navigate(['/guidance-application/overview']);
    }

    this.getGuidanceData();
    this.createForm();
    this.guidanceForm.controls['uniqueId'].valueChanges.subscribe(
      (val: string) => {
        this.description.clear();
        this.isLoadingDesc = true;

        if (val) {
          const _object = this.guidanceData?.find(
            (item) => item.uniqueId === val
          );

          if (
            _object.description &&
            _object.description !== '' &&
            _object.description !== '-'
          ) {
            JSON.parse(_object.description).data.forEach((column: string) => {
              if (column) {
                const _value = new FormControl(column);
                this.description.push(_value);
              }
            });
          }
        }

        setTimeout(() => {
          this.isLoadingDesc = false;
        }, 500);
      }
    );
  }

  getRoleFromLocalStorage(): void {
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

  createForm(): void {
    this.guidanceForm = this.formBuilder.group({
      uniqueId: new FormControl(null, [Validators.required]),
      description: new FormArray<FormControl<string[]>>(
        [],
        [Validators.required]
      ),
    });
  }

  get uniqueId(): FormControl {
    return this.guidanceForm.get('uniqueId') as FormControl;
  }

  get description(): FormArray {
    return this.guidanceForm.get('description') as FormArray;
  }

  getGuidanceData(): void {
    this.guidanceService
      .getListData()
      .pipe(
        tap({
          next: (val) => {
            this.guidanceData = val.data;
          },
          error: (error) => {
            this.guidanceData = [];
          },
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }
}
