import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { OptionDTO } from '../../dtos/master-data/option.dto';
import { OptionParamsDTO } from '../../dtos/params.dto';
import { APIConst } from '../../consts/api.const';
import { ObjectResultGetDTO } from '../../dtos/result/object.result.dto';

@Injectable()
export class OptionService extends HttpService {
  logger: LoggerService;
  private GET_LIST_URL: string = APIConst.MASTER_OPTION;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(OptionService.name);
  }

  getOptions(
    params?: OptionParamsDTO
  ): Observable<ObjectResultGetDTO<OptionDTO[], OptionParamsDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof OptionParamsDTO] !== null &&
        params[key as keyof OptionParamsDTO] !== undefined
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof OptionParamsDTO]
        );
      }
    }

    const url = environment.apiUrl + this.GET_LIST_URL;
    const option = { headers: { skip: 'true' }, params: queryParams };

    return this.http.get<ObjectResultGetDTO<OptionDTO[], OptionParamsDTO>>(
      url,
      option
    );
  }
}
