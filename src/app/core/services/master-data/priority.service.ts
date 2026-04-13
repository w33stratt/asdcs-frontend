import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { PriorityDTO } from '../../dtos/master-data/priority.dto';
import { PriorityParamsDTO } from '../../dtos/params.dto';
import { APIConst } from '../../consts/api.const';
import { ObjectResultGetDTO } from '../../dtos/result/object.result.dto';

@Injectable()
export class PriorityService extends HttpService {
  logger: LoggerService;
  private GET_LIST_URL: string = APIConst.MASTER_PRIORITY;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(PriorityService.name);
  }

  getPriorities(
    params?: PriorityParamsDTO
  ): Observable<ObjectResultGetDTO<PriorityDTO[], PriorityParamsDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof PriorityParamsDTO] !== null &&
        params[key as keyof PriorityParamsDTO] !== undefined &&
        params[key as keyof PriorityParamsDTO] !== ''
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof PriorityParamsDTO]
        );
      }
    }

    const url = environment.apiUrl + this.GET_LIST_URL;
    const option = { headers: { skip: 'true' }, params: queryParams };

    return this.http.get<ObjectResultGetDTO<PriorityDTO[], PriorityParamsDTO>>(
      url,
      option
    );
  }
}
