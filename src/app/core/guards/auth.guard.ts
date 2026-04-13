import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateChild,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { KeycloakAuthGuard, KeycloakService } from 'keycloak-angular';
import { Observable } from 'rxjs';
import { LocalStorageServiceInterface } from '../interfaces/localstorage.service.interface';
import { LocalstorageService } from '../services/localstorage/localstorage.service';
import { UserSoeService } from '../services/user.soe.service';
import { LoggerService } from '../services/logger/logger.service';
import { PersonalInformationDTO } from '../dtos/personal-information-dto';
import { LocalServiceEnum } from '../enums/local-service.enum';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard extends KeycloakAuthGuard implements CanActivateChild {
  logger: LoggerService;
  userInfo: PersonalInformationDTO;
  role: string[] = [];

  constructor(
    protected override readonly router: Router,
    private readonly userSoeService: UserSoeService,
    protected readonly keycloak: KeycloakService,
    private readonly localStorageService: LocalstorageService
  ) {
    super(router, keycloak);
    this.logger = new LoggerService(AuthGuard.name);
  }

  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | boolean
    | UrlTree
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree> {
    return this.isAccessAllowed(childRoute, state);
  }

  public async isAccessAllowed(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ) {
    // Force the user to log in if currently unauthenticated.
    if (!this.authenticated) {
      await this.keycloak.login({
        redirectUri: window.location.origin + state.url,
      });
    }

    // console.log( this.keycloak.login());

    //const userProfile = await this.keycloak.loadUserProfile(true);
    const userLocal = this.userSoeService.getPersonalInformationFromCache();

    if (!userLocal) {
      const result = await this.userSoeService.getUserInfo(
        this.keycloak.getUsername()
      );

      // console.log('userProfile', userProfile)
      this.userInfo = result;

      // this.localStorageService.saveData(LocalServiceConst.KEYCLOACK_INFO, JSON.stringify(userProfile));
      this.localStorageService.saveData(
        LocalServiceEnum.USER_INFO,
        JSON.stringify(result)
      );

      this.router.navigate(['']).then();
      // location.reload();
    } else {
      if (userLocal.personalNumber !== this.keycloak.getUsername()) {
        const result = await this.userSoeService.getUserInfo(
          this.keycloak.getUsername()
        );

        // console.log('userProfile', userProfile);
        this.userInfo = result;

        // this.localStorageService.saveData(LocalServiceConst.KEYCLOACK_INFO, JSON.stringify(userProfile));
        this.localStorageService.saveData(
          LocalServiceEnum.USER_INFO,
          JSON.stringify(result)
        );
      }
    }

    // Get the roles required from the route.
    const requiredRoles = route.data['roles'];

    // Set role to localstorage
    let _role: any = {
      ...this.localStorageService.getData(LocalServiceEnum.ROLE),
    };

    const keycloackRole = this.keycloak.getUserRoles();

    const activeRole = ['user', 'admin'];
    // FILTERING ROLE
    this.role = keycloackRole
      .filter((v) => activeRole.includes(v))
      .map((v) => v.toUpperCase());

    this.role = [...new Set(this.role)];

    if (!_role._result || !this.role.includes(_role._result.toUpperCase())) {
      // console.log('MASUK 1 =>', this.role.includes(_role._result));

      this.localStorageService.saveData(LocalServiceEnum.ROLE, this.role[0]);
      // console.log('ROLE 1 =>', this.role);
    } else {
      this.role = [_role?._result];
      // console.log('MASUK 2 =>', this.role);
    }

    // Allow the user to proceed if no additional roles are required to access the route.
    if (!(requiredRoles instanceof Array) || requiredRoles.length === 0) {
      return true;
    }

    // Allow the user to proceed if all the required roles are present.
    return requiredRoles.some((role) => this.roles.includes(role));
  }
}
