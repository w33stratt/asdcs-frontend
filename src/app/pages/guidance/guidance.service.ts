import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import {
  GuidanceDTO,
  RequestGetGuidanceParamsDTO,
  ResultGetGuidanceParamsDTO,
} from './dtos/get/guidance.dto';
import { Observable } from 'rxjs';
import {
  ObjectResultDeleteDTO,
  ObjectResultGetDTO,
  ObjectResultGetDetailDTO,
  ObjectResultPostDTO,
  ObjectResultPutDTO,
} from 'src/app/core/dtos/result/object.result.dto';
import { environment } from 'src/environments/environment';
import { APIConst } from 'src/app/core/consts/api.const';
import { GuidancePostDTO } from './dtos/post/guidance-post.dto';
import { GuidancePutDTO } from './dtos/put/guidance-put.dto';

@Injectable({
  providedIn: 'root',
})
export class GuidanceService extends HttpService {
  logger: LoggerService;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(GuidanceService.name);
  }

  getListData(
    params?: RequestGetGuidanceParamsDTO
  ): Observable<ObjectResultGetDTO<GuidanceDTO[], ResultGetGuidanceParamsDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof RequestGetGuidanceParamsDTO] !== null &&
        params[key as keyof RequestGetGuidanceParamsDTO] !== undefined &&
        params[key as keyof RequestGetGuidanceParamsDTO] !== '' &&
        params[key as keyof RequestGetGuidanceParamsDTO] !== -1
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof RequestGetGuidanceParamsDTO]
        );
      }
    }

    const url = environment.apiUrl + APIConst.GUIDANCE;
    const option = { params: queryParams };

    return this.http.get<
      ObjectResultGetDTO<GuidanceDTO[], ResultGetGuidanceParamsDTO>
    >(url, option);
  }

  getDetailData(
    uniqueId: string
  ): Observable<ObjectResultGetDetailDTO<GuidanceDTO>> {
    const url = environment.apiUrl + APIConst.GUIDANCE + `/${uniqueId}`;

    return this.http.get<ObjectResultGetDetailDTO<GuidanceDTO>>(url);
  }

  storeData(
    body: GuidancePostDTO
  ): Observable<ObjectResultPostDTO<GuidanceDTO, GuidancePostDTO>> {
    const url = environment.apiUrl + APIConst.GUIDANCE;

    return this.http.post<ObjectResultPostDTO<GuidanceDTO, GuidancePostDTO>>(
      url,
      body
    );
  }

  updateData(
    uniqueId: string,
    body: GuidancePutDTO
  ): Observable<ObjectResultPutDTO<GuidanceDTO, GuidanceDTO, GuidancePutDTO>> {
    const url = environment.apiUrl + APIConst.GUIDANCE + `/${uniqueId}`;

    return this.http.put<
      ObjectResultPutDTO<GuidanceDTO, GuidanceDTO, GuidancePutDTO>
    >(url, body);
  }

  deleteData(uniqueId: string): Observable<ObjectResultDeleteDTO<GuidanceDTO>> {
    const url = environment.apiUrl + APIConst.GUIDANCE + `/${uniqueId}`;

    return this.http.delete<ObjectResultDeleteDTO<GuidanceDTO>>(url);
  }
}
