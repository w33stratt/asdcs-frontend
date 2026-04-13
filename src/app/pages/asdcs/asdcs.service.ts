import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { ListCardAsdcsDTO } from './dto/list-card-asdcs.dto';
import { APIConst } from 'src/app/core/consts/api.const';
import {
  RequestCardParamsDTO,
  ResultCardParamsDTO,
} from 'src/app/core/dtos/params.dto';
import {
  ObjectResultGetDTO,
  ObjectResultPostDTO,
} from 'src/app/core/dtos/result/object.result.dto';
import { RequestParamAddFollowOnASDCS } from 'src/app/core/dtos/follow-on/request-follow-on.dto';
import { FollowOnItemDTO } from 'src/app/core/dtos/follow-on/list-follow-on.dto';
import { FollowOnResultAsdcsDTO } from 'src/app/core/dtos/follow-on/follow-on.result.dto';

@Injectable()
export class AsdcsService extends HttpService {
  logger: LoggerService;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(AsdcsService.name);
  }

  getListCard(
    params?: RequestCardParamsDTO
  ): Observable<ObjectResultGetDTO<ListCardAsdcsDTO[], ResultCardParamsDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof RequestCardParamsDTO] !== null &&
        params[key as keyof RequestCardParamsDTO] !== undefined &&
        params[key as keyof RequestCardParamsDTO] !== '' &&
        params[key as keyof RequestCardParamsDTO] !== -1
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof RequestCardParamsDTO]
        );
      }
    }

    const url = environment.apiUrl + APIConst.ASDCS_CARD;
    const option = { params: queryParams };

    return this.http.get<
      ObjectResultGetDTO<ListCardAsdcsDTO[], ResultCardParamsDTO>
    >(url, option);
  }

  addFollowOnAsdcs(
    body: RequestParamAddFollowOnASDCS
  ): Observable<
    ObjectResultPostDTO<FollowOnItemDTO, RequestParamAddFollowOnASDCS>
  > {
    const url = environment.apiUrl + APIConst.ASDCS_FOLLOW_ON_ADD;

    return this.http.post<
      ObjectResultPostDTO<FollowOnItemDTO, RequestParamAddFollowOnASDCS>
    >(url, body);
  }
}
