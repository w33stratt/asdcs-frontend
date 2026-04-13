import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';

import { ACTypeDTO } from '../../dtos/master-data/ac-type.dto';
import { ACTypeParamsDTO } from '../../dtos/params.dto';
import { APIConst } from '../../consts/api.const';
import { ObjectResultGetDTO } from '../../dtos/result/object.result.dto';

@Injectable()
export class ACTypeService extends HttpService {
  logger: LoggerService;
  private GET_LIST_URL: string = APIConst.MASTER_ACTYPE;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(ACTypeService.name);
  }

  getACTypes(
    params?: ACTypeParamsDTO
  ): Observable<ObjectResultGetDTO<ACTypeDTO[], ACTypeParamsDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof ACTypeParamsDTO] !== null &&
        params[key as keyof ACTypeParamsDTO] !== undefined &&
        params[key as keyof ACTypeParamsDTO] !== ''
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof ACTypeParamsDTO]
        );
      }
    }

    const url = environment.apiUrl + this.GET_LIST_URL;
    const option = { headers: { skip: 'true' }, params: queryParams };

    return this.http.get<ObjectResultGetDTO<ACTypeDTO[], ACTypeParamsDTO>>(
      url,
      option
    );
  }
}
