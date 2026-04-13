import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { ReasonDTO } from '../../dtos/master-data/reason.dto';
import { ReasonParamsDTO } from '../../dtos/params.dto';
import { APIConst } from '../../consts/api.const';
import { ObjectResultGetDTO } from '../../dtos/result/object.result.dto';

@Injectable()
export class ReasonService extends HttpService {
  logger: LoggerService;
  private GET_LIST_URL: string = APIConst.MASTER_REASON;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(ReasonService.name);
  }

  getReasons(
    params?: ReasonParamsDTO
  ): Observable<ObjectResultGetDTO<ReasonDTO[], ReasonParamsDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof ReasonParamsDTO] !== null &&
        params[key as keyof ReasonParamsDTO] !== undefined &&
        params[key as keyof ReasonParamsDTO] !== ''
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof ReasonParamsDTO]
        );
      }
    }

    const url = environment.apiUrl + this.GET_LIST_URL;
    const option = { headers: { skip: 'true' }, params: queryParams };

    return this.http.get<ObjectResultGetDTO<ReasonDTO[], ReasonParamsDTO>>(
      url,
      option
    );
  }
}
