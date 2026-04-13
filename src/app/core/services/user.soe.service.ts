import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, lastValueFrom } from 'rxjs';
import { HttpService } from 'src/app/providers/http/http.service';
import { PersonalInformation } from 'src/app/shared/layout/sidebar/interfaces/sidebar.interface';
import { environment } from 'src/environments/environment';
import { LocalStorageServiceInterface } from '../interfaces/localstorage.service.interface';
import { LocalstorageService } from './localstorage/localstorage.service';
import { LoggerService } from './logger/logger.service';
import { KeycloakService } from 'keycloak-angular';
import { PersonalInformationDTO } from '../dtos/personal-information-dto';
import { LocalServiceEnum } from '../enums/local-service.enum';

@Injectable()
export class UserSoeService extends HttpService {
  logger: LoggerService;
  localService: LocalStorageServiceInterface;

  constructor(
    httpClient: HttpClient,
    private readonly keycloak: KeycloakService
  ) {
    super(httpClient);
    this.localService = new LocalstorageService();
    this.logger = new LoggerService(UserSoeService.name);
  }

  async setPersonalInfoCache(personalNumber: string): Promise<void> {
    const cachedPersonalInformationRaw = localStorage.getItem(
      LocalServiceEnum.USER_INFO
    );

    if (!cachedPersonalInformationRaw) {
      const personalInformation: PersonalInformation = await this.getUserInfo(
        personalNumber
      );

      this.logger.log('Storing to Cache => ', personalInformation);
      this.localService.saveData(
        LocalServiceEnum.USER_INFO,
        JSON.stringify(personalInformation)
      );
    } else {
      this.logger.log(
        'Fetch from Cache =>',
        JSON.parse(
          this.localService.getData(
            LocalServiceEnum.USER_INFO
          ) as unknown as string
        )
      );
    }
  }

  getPersonalInformationFromCache(): PersonalInformationDTO {
    if (localStorage.getItem(LocalServiceEnum.USER_INFO)) {
      return JSON.parse(
        this.localService.getData(
          LocalServiceEnum.USER_INFO
        ) as unknown as string
      ) as PersonalInformationDTO;
    } else {
      return null;
    }
  }

  async getUserInfo(personalNumber: string): Promise<PersonalInformationDTO> {
    const request = this.get(environment.soeApiUrlV2 + personalNumber, {});

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response['body'] as PersonalInformationDTO;

    return results;
  }

  getUser(personalNumber?: string): Observable<any> {
    if (!personalNumber) personalNumber = this.keycloak.getUsername();
    return this.get(`${environment.soeApiUrlV2}` + personalNumber);
  }

  removeUserInfoFromCache(): void {
    this.localService.removeData(LocalServiceEnum.USER_INFO);
  }
}
