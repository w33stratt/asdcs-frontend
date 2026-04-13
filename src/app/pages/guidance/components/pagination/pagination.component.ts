import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { PersonalInformationDTO } from 'src/app/core/dtos/personal-information-dto';
import { TablePaginationDTO } from 'src/app/pages/guidance/dtos/get/table/table-pagination.dto';
import { LocalServiceEnum } from 'src/app/core/enums/local-service.enum';
import { LocalstorageService } from 'src/app/core/services/localstorage/localstorage.service';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.css'],
})
export class PaginationComponent implements OnInit, OnChanges {
  @Input() data: Object[] = [];
  @Input() meta: any;
  @Input() requestForm: TablePaginationDTO = {
    pagination: true,
    page: 1,
    show: 10,
    role: '',
    is_my_project: true,
    is_need_approval: true,
    sort: [],
    search: [],
    login_personal_number: '',
  };
  @Input() isFilterByUser: boolean = true;
  @Input() isNeedApproval: boolean = false;
  @Input() isReview: boolean = false;
  @Input() searchResult: string = '';

  @Output() getDataEvent: EventEmitter<TablePaginationDTO> = new EventEmitter();

  userInfo: PersonalInformationDTO;
  isSelectRowActive: boolean = false;
  rowsPerPage: number = 10;
  currentPage: number = 1;
  role: string;

  constructor(private readonly localStorageService: LocalstorageService) {}

  ngOnInit(): void {
    this.getUserDataFromLocalStorage();
    this.getRoleFromLocalStorage();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['meta'] &&
      changes['meta']?.previousValue != changes['meta']?.currentValue
    ) {
      // console.log('pagination meta change => ', this.meta)
    }
    if (
      changes['data'] &&
      changes['data']?.previousValue != changes['data']?.currentValue
    ) {
      // console.log('data content change => ', this.data)
    }
    if (
      changes['requestForm'] &&
      changes['requestForm']?.previousValue !=
        changes['requestForm']?.currentValue
    ) {
      // console.log('requestForm content change => ', this.requestForm)
    }
    if (
      changes['isFilterByUser'] &&
      changes['isFilterByUser']?.previousValue !=
        changes['isFilterByUser']?.currentValue
    ) {
      // console.log('isFilterByUser content change => ', this.isFilterByUser)
    }
    if (
      changes['isNeedApproval'] &&
      changes['isNeedApproval']?.previousValue !=
        changes['isNeedApproval']?.currentValue
    ) {
      // console.log('isNeedApproval content change => ', this.isNeedApproval)
    }
    if (
      changes['isReview'] &&
      changes['isReview']?.previousValue != changes['isReview']?.currentValue
    ) {
      // console.log('isReview index change stepper => ', this.isReview)
    }
  }

  getUserDataFromLocalStorage(): void {
    let _userInfo: any = {
      ...this.localStorageService.getData(LocalServiceEnum.USER_INFO),
    };
    this.userInfo = JSON.parse(_userInfo._result);
  }

  getRoleFromLocalStorage() {
    const _role: any = {
      ...this.localStorageService.getData(LocalServiceEnum.ROLE),
    };
    this.role = _role._result.toUpperCase();
  }

  toggleSelectRow(): void {
    this.isSelectRowActive = !this.isSelectRowActive;
  }

  handleLimit(pageLimit: number): void {
    let _roleObject: any = {
      ...this.localStorageService.getData(LocalServiceEnum.ROLE),
    };
    let _role = _roleObject._result;
    let _params: TablePaginationDTO = {
      role: this.role,
      pagination: true,
      page: 1,
      show: pageLimit,
    };

    this.requestForm.show = pageLimit;
    if (this.isReview) {
      // console.log('masuk 1');

      _params['search_personal_number'] = this.userInfo.personalNumber;
    } else {
      _params['sort[]'] = `{"field": "createdAt", "operation": "desc"}`;
      _params[
        'search[]'
      ] = `{"field": "title", "operation": "contains", "value": "${this.searchResult}"}`;
      _params['role'] = _role.toUpperCase();
      // console.log('masuk 2');
      if (this.isFilterByUser) {
        _params['login_personal_number'] = this.userInfo.personalNumber;
        // console.log('masuk 3');
      }
    }
    if (this.isNeedApproval) {
      _params['is_need_approval'] = true;
    }
    this.getDataEvent.emit(_params);
    this.rowsPerPage = pageLimit;
    this.isSelectRowActive = false;
  }

  previousPage(): void {
    if (this.meta.currentPage - 1 >= 1) {
      let _roleObject: any = {
        ...this.localStorageService.getData(LocalServiceEnum.ROLE),
      };
      let _role = _roleObject._result;
      let _params: TablePaginationDTO = {
        role: this.role,
        pagination: true,
        page: this.meta.currentPage - 1,
        show: this.rowsPerPage,
      };
      if (this.isReview) {
        _params['search_personal_number'] = this.userInfo.personalNumber;
      } else {
        _params['sort[]'] = `{"field": "createdAt", "operation": "desc"}`;
        _params[
          'search[]'
        ] = `{"field": "title", "operation": "contains", "value": "${this.searchResult}"}`;
        _params['role'] = _role.toUpperCase();
        if (this.isFilterByUser) {
          _params['login_personal_number'] = this.userInfo.personalNumber;
        }
      }
      if (this.isNeedApproval) {
        _params['is_need_approval'] = true;
      }
      this.getDataEvent.emit(_params);
    }
  }

  nextPage(): void {
    if (this.meta.currentPage + 1 <= this.meta.totalPage) {
      let _roleObject: any = {
        ...this.localStorageService.getData(LocalServiceEnum.ROLE),
      };
      let _role = _roleObject._result;
      let _params: TablePaginationDTO = {
        role: this.role,
        pagination: true,
        page: this.meta.currentPage + 1,
        show: this.rowsPerPage,
      };
      if (this.isReview) {
        _params['search_personal_number'] = this.userInfo.personalNumber;
      } else {
        _params['sort[]'] = `{"field": "createdAt", "operation": "desc"}`;
        _params[
          'search[]'
        ] = `{"field": "title", "operation": "contains", "value": "${this.searchResult}"}`;
        _params['role'] = _role.toUpperCase();
        if (this.isFilterByUser) {
          _params['login_personal_number'] = this.userInfo.personalNumber;
        }
      }
      if (this.isNeedApproval) {
        _params['is_need_approval'] = true;
      }
      this.getDataEvent.emit(_params);
    }
  }

  onChangePage(page: any): void {
    if (this.meta.currentPage <= this.meta.totalPage) {
      this.currentPage = Math.floor(parseInt(page.target.value));
      if (this.currentPage >= 1 && this.currentPage <= this.meta.totalPage) {
        let _roleObject: any = {
          ...this.localStorageService.getData(LocalServiceEnum.ROLE),
        };
        let _role = _roleObject._result;
        let _params: TablePaginationDTO = {
          role: this.role,
          pagination: true,
          page: this.currentPage,
          show: this.rowsPerPage,
        };
        if (this.isReview) {
          _params['search_personal_number'] = this.userInfo.personalNumber;
        } else {
          _params['sort[]'] = `{"field": "createdAt", "operation": "desc"}`;
          _params[
            'search[]'
          ] = `{"field": "title", "operation": "contains", "value": "${this.searchResult}"}`;
          _params['role'] = _role.toUpperCase();
          if (this.isFilterByUser) {
            _params['login_personal_number'] = this.userInfo.personalNumber;
          }
        }
        if (this.isNeedApproval) {
          _params['is_need_approval'] = true;
        }
        this.getDataEvent.emit(_params);
      }
    } else {
      this.meta.currentPage = this.meta.totalPage;
    }
  }

  onSelectPage(page: number): void {
    let _roleObject: any = {
      ...this.localStorageService.getData(LocalServiceEnum.ROLE),
    };
    let _role = _roleObject._result;
    let _params: TablePaginationDTO = {
      role: this.role,
      pagination: true,
      page: page,
      show: this.rowsPerPage,
    };
    if (this.isReview) {
      _params['search_personal_number'] = this.userInfo.personalNumber;
    } else {
      _params['sort[]'] = `{"field": "createdAt", "operation": "desc"}`;
      _params[
        'search[]'
      ] = `{"field": "title", "operation": "contains", "value": "${this.searchResult}"}`;
      _params['role'] = _role.toUpperCase();
      if (this.isFilterByUser) {
        _params['login_personal_number'] = this.userInfo.personalNumber;
      }
    }
    if (this.isNeedApproval) {
      _params['is_need_approval'] = true;
    }
    this.getDataEvent.emit(_params);
  }

  lastPage(): void {
    if (this.meta.currentPage < this.meta.totalPage) {
      let _roleObject: any = {
        ...this.localStorageService.getData(LocalServiceEnum.ROLE),
      };
      let _role = _roleObject._result;
      let _params: TablePaginationDTO = {
        role: this.role,
        pagination: true,
        page: this.meta.totalPage,
        show: this.rowsPerPage,
      };
      if (this.isReview) {
        _params['search_personal_number'] = this.userInfo.personalNumber;
      } else {
        _params['sort[]'] = `{"field": "createdAt", "operation": "desc"}`;
        _params[
          'search[]'
        ] = `{"field": "title", "operation": "contains", "value": "${this.searchResult}"}`;
        _params['role'] = _role.toUpperCase();
        if (this.isFilterByUser) {
          _params['login_personal_number'] = this.userInfo.personalNumber;
        }
      }
      if (this.isNeedApproval) {
        _params['is_need_approval'] = true;
      }
      this.getDataEvent.emit(_params);
    }
  }

  firstPage(): void {
    if (this.meta.currentPage > 1) {
      let _roleObject: any = {
        ...this.localStorageService.getData(LocalServiceEnum.ROLE),
      };
      let _role = _roleObject._result;
      let _params: TablePaginationDTO = {
        role: this.role,
        pagination: true,
        page: 1,
        show: this.rowsPerPage,
      };
      if (this.isReview) {
        _params['search_personal_number'] = this.userInfo.personalNumber;
      } else {
        _params['sort[]'] = `{"field": "createdAt", "operation": "desc"}`;
        _params[
          'search[]'
        ] = `{"field": "title", "operation": "contains", "value": "${this.searchResult}"}`;
        _params['role'] = _role.toUpperCase();
        if (this.isFilterByUser) {
          _params['login_personal_number'] = this.userInfo.personalNumber;
        }
      }
      if (this.isNeedApproval) {
        _params['is_need_approval'] = true;
      }
      this.getDataEvent.emit(_params);
    }
  }
}
