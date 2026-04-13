import { Component, OnDestroy, OnInit, AfterViewInit } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { UserSoeService } from 'src/app/core/services/user.soe.service';
import { PersonalInformationDTO } from 'src/app/core/dtos/personal-information-dto';
import { Subject, takeUntil, tap } from 'rxjs';
import { LocalstorageService } from 'src/app/core/services/localstorage/localstorage.service';
import { LocalServiceEnum } from 'src/app/core/enums/local-service.enum';
import { Store } from '@ngrx/store';
import { AppReducerState } from 'src/app/core/states/app.reducer';
import * as AppAction from '../../../core/states/app.action';
import { Router } from '@angular/router';

@Component({
  selector: 'app-headerbar',
  templateUrl: './headerbar.component.html',
  styleUrls: ['./headerbar.component.css'],
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('0.2s', style({ opacity: 1 })),
      ]),
      transition(':leave', [animate('0.1s', style({ opacity: 0 }))]),
    ]),
  ],
})
export class HeaderbarComponent implements OnInit, OnDestroy {
  faChevronDown = faChevronDown;
  faChevronUp = faChevronUp;
  imageUrl: string = '../../assets/images/avatar.png';
  imageUrl2: string = '../../../../assets/images/logo-gmf-white.png';

  private readonly _onDestroy$: Subject<void> = new Subject<void>();

  role: string;
  isLogoutActive: boolean = false;
  isListRolesActive: boolean = false;
  personalInformation: PersonalInformationDTO = <PersonalInformationDTO>{};

  listUserRoles: string[] = [];

  feedbackModalOpen: boolean = false;

  constructor(
    private readonly keycloakService: KeycloakService,
    private readonly userSoeService: UserSoeService,
    private readonly localStorageService: LocalstorageService,
    private readonly store: Store<{ apps: AppReducerState }>
  ) {}

  ngOnInit(): void {
    this.getUserData();
    this.getRoleFromLocalStorage();
  }

  ngOnDestroy(): void {
    this._onDestroy$.next();
    this._onDestroy$.complete();
  }

  getRoleKeycloak(): void {
    // Define a custom sorting order based on prefixes
    const customOrder: { [key: string]: number } = {
      USER: 1,
      ADMIN: 2,
    };
    const role = this.keycloakService.getUserRoles();
    const activeRole = ['user', 'admin'];
    // FILTERING ROLE
    this.listUserRoles = role
      .filter((v) => activeRole.includes(v))
      .map((v) => v.toUpperCase());

    this.listUserRoles = [...new Set(this.listUserRoles)];

    this.listUserRoles.sort((a, b) => {
      const orderA = customOrder[a] || Number.MAX_SAFE_INTEGER;
      const orderB = customOrder[b] || Number.MAX_SAFE_INTEGER;
      return orderA - orderB;
    });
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

  getUserData(): void {
    this.userSoeService
      .getUser()
      .pipe(takeUntil(this._onDestroy$))
      .subscribe((response) => {
        this.personalInformation = response.body;
        this.getRoleKeycloak();
      });
  }

  //HIL Dropdown Option
  isDropdownOpen: boolean = false;
  dropdownPosition = { top: 2, left: 2 };

  //Guidance Dropdown Option
  isDropdownGuidanceOpen: boolean = false;
  dropdownGuidancePosition = { top: 2, left: 2 };

  showFeedbackModal: boolean = false;

  toggleDropdown(event: MouseEvent, type: string) {
    if (type === 'hil') {
      this.isDropdownOpen = event.type === 'mouseenter' ? true : false;
      if (this.isDropdownOpen) {
        const target = event.target as HTMLElement;
        const rect = target.getBoundingClientRect();
        this.dropdownPosition = {
          top: rect.bottom + window.scrollY,
          left: rect.left + window.scrollX,
        };
      }
    } else if (type === 'guidance') {
      this.isDropdownGuidanceOpen = event.type === 'mouseenter' ? true : false;
      if (this.isDropdownGuidanceOpen) {
        const target = event.target as HTMLElement;
        const rect = target.getBoundingClientRect();
        this.dropdownGuidancePosition = {
          top: rect.bottom + window.scrollY,
          left: rect.left + window.scrollX,
        };
      }
    }
  }

  onShowFeedbackModal(): void {
    this.feedbackModalOpen = true;
  }

  toggleLogout(): void {
    this.isLogoutActive = !this.isLogoutActive;
  }

  toggleListRoles(): void {
    this.isListRolesActive = !this.isListRolesActive;
    this.toggleLogout();
  }

  closeListRoles(): void {
    setTimeout(() => {
      this.isListRolesActive = false;
    }, 300);
  }

  logout(): void {
    this.isLogoutActive = false;
    this.doLogout();
  }

  closeLogout(): void {
    setTimeout(() => {
      this.isLogoutActive = false;
    }, 300);
  }

  @Confirmable({
    title: 'Logout Confirmation',
    html: 'Are you sure you want to logout?',
    icon: 'question',
  })
  doLogout(): void {
    this.clearStorage();
    this.keycloakService.logout().then(() => this.keycloakService.clearToken());
  }

  clearStorage(): void {
    localStorage.clear();
    this.store.dispatch(AppAction.onResetAppStates());
  }

  onRoleSelected(role: string): void {
    this.isListRolesActive = false;
    this.role = role.toLocaleLowerCase();
    this.localStorageService.saveData(LocalServiceEnum.ROLE, this.role);
    location.reload();
    // location.replace('/project');
  }
}
