import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { ListCardHilDTO } from './dto/card-list-hil.dto';
import {
  ObjectResultGetDTO,
  ObjectResultPostDTO,
  ObjectResultPutDTO,
} from 'src/app/core/dtos/result/object.result.dto';
import { HILDasboardDTO } from './dto/hil-dashboard.dto';
import { DashboardYearDTO } from './dto/dashboard-year.dto';
import {
  RequestCardParamsDTO,
  ResultCardParamsDTO,
} from 'src/app/core/dtos/params.dto';
import { APIConst } from 'src/app/core/consts/api.const';
import {
  BodyParamChangeOption,
  RequestParamChangeOption,
} from './dto/change-option.dto';
import { RequestParamAddFollowOnHIL } from 'src/app/core/dtos/follow-on/request-follow-on.dto';
import { FollowOnItemDTO } from 'src/app/core/dtos/follow-on/list-follow-on.dto';
import { FollowOnResultHilDTO } from 'src/app/core/dtos/follow-on/follow-on.result.dto';

@Injectable()
export class HilService extends HttpService {
  logger: LoggerService;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(HilService.name);
  }

  getHilDashboard(
    params: DashboardYearDTO
  ): Observable<ObjectResultGetDTO<HILDasboardDTO, DashboardYearDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof DashboardYearDTO] !== null &&
        params[key as keyof DashboardYearDTO] !== undefined &&
        params[key as keyof DashboardYearDTO] !== ''
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof DashboardYearDTO]
        );
      }
    }

    const url = environment.apiUrl + APIConst.HIL_DASHBOARD;
    const option = { params: queryParams };

    return this.http.get<ObjectResultGetDTO<HILDasboardDTO, DashboardYearDTO>>(
      url,
      option
    );
  }

  getListCard(
    params?: RequestCardParamsDTO
  ): Observable<ObjectResultGetDTO<ListCardHilDTO[], ResultCardParamsDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof RequestCardParamsDTO] !== null &&
        params[key as keyof RequestCardParamsDTO] !== undefined &&
        params[key as keyof RequestCardParamsDTO] !== '' &&
        params[key as keyof RequestCardParamsDTO] !== -1 &&
        params[key as keyof RequestCardParamsDTO] !== 0
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof RequestCardParamsDTO]
        );
      }
    }

    const url = environment.apiUrl + APIConst.HIL_CARD;
    const option = { params: queryParams };

    return this.http.get<
      ObjectResultGetDTO<ListCardHilDTO[], ResultCardParamsDTO>
    >(url, option);
  }

  addFollowOnHil(
    body: RequestParamAddFollowOnHIL
  ): Observable<
    ObjectResultPostDTO<FollowOnItemDTO, RequestParamAddFollowOnHIL>
  > {
    const url = environment.apiUrl + APIConst.HIL_FOLLOW_ON_ADD;

    return this.http.post<
      ObjectResultPostDTO<FollowOnItemDTO, RequestParamAddFollowOnHIL>
    >(url, body);
  }

  updateHilOption(
    param: number,
    body: BodyParamChangeOption
  ): Observable<
    ObjectResultPutDTO<
      ListCardHilDTO,
      RequestParamChangeOption,
      BodyParamChangeOption
    >
  > {
    const url = environment.apiUrl + APIConst.HIL_CHANGE_OPTION + `/${param}`;

    return this.http.put<
      ObjectResultPutDTO<
        ListCardHilDTO,
        RequestParamChangeOption,
        BodyParamChangeOption
      >
    >(url, body);
  }

  onExport(params: RequestCardParamsDTO): Observable<Blob> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof RequestCardParamsDTO] !== null &&
        params[key as keyof RequestCardParamsDTO] !== undefined &&
        params[key as keyof RequestCardParamsDTO] !== '' &&
        params[key as keyof RequestCardParamsDTO] !== -1 &&
        params[key as keyof RequestCardParamsDTO] !== 0
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof RequestCardParamsDTO]
        );
      }
    }
    const url = environment.apiUrl + APIConst.HIL_CARD_EXPORT;
    const option = { params: queryParams, responseType: 'blob' as 'json' };

    return this.http.get<Blob>(url, option);
  }
}
