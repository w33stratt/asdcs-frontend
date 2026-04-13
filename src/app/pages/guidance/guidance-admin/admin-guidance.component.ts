import { Component, Input, OnInit } from '@angular/core';
import { BaseComponent } from 'src/app/core/components/base.component';
import { LocalstorageService } from 'src/app/core/services/localstorage/localstorage.service';
import { KeycloakService } from 'keycloak-angular';
import { LocalServiceEnum } from 'src/app/core/enums/local-service.enum';
import { Router } from '@angular/router';
import { GuidanceDTO } from '../dtos/get/guidance.dto';
import { takeUntil, tap } from 'rxjs';
import { GuidanceService } from '../guidance.service';

@Component({
  selector: 'app-admin-guidance',
  templateUrl: './admin-guidance.component.html',
  styleUrls: ['./admin-guidance.component.css'],
})
export class AdminGuidanceComponent extends BaseComponent implements OnInit {
  role: string = '';
  searchResult: string = '';

  guidanceData: GuidanceDTO[] = [];
  isLoading: boolean = false;
  meta: any;
  params: any;
  rowsPerPage: number = 10;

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

    this.params = {
      role: 'ADMIN',
      pagination: true,
      page: 1,
      show: 10,
      'sort[]': `{"field": "createdAt", "operation": "desc"}`,
    };
    this.isLoading = true;
    this.getGuidanceData(this.params);
  }

  getRoleFromLocalStorage(): void {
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

  getGuidanceData(params: any): void {
    this.isLoading = true;
    this.params = params;
    this.guidanceService
      .getListData(params)
      .pipe(
        tap({
          next: (val) => {
            this.guidanceData = val.data;
            this.meta = {
              currentPage: val.meta.pagination.currentPage,
              totalPage: val.meta.pagination.lastPage,
              totalItemPerPage: val.meta.pagination.totalItemsPerPage,
              totalData: val.meta.pagination.totalItems,
            };

            this.rowsPerPage = params.show;
            this.isLoading = false;
          },
          error: (error) => {
            this.guidanceData = [];
            this.isLoading = false;
          },
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  searchEvent(inputObject: any): void {
    let _params = {
      role: 'ADMIN',
      pagination: true,
      page: 1,
      show: this.params.show,
      'sort[]': `{"field": "createdAt", "operation": "desc"}`,
      'search[]': `{"field": "title", "operation": "contains", "value": "${inputObject.search}"}`,
    };
    this.params = _params;
    this.searchResult = inputObject.search;
    this.isLoading = true;
    this.getGuidanceData(_params);
  }

  searchOnChangeEvent(inputObject: any): void {
    this.searchResult = inputObject.search;
  }
}
