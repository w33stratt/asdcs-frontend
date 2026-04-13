import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { ObjectResultGetDTO } from '../../dtos/result/object.result.dto';
import { ACRegDTO } from '../../dtos/master-data/ac-reg.dto';
import { ACRegParamsDTO } from '../../dtos/params.dto';
import { APIConst } from '../../consts/api.const';

@Injectable()
export class ACRegService extends HttpService {
  logger: LoggerService;
  private GET_LIST_URL: string = APIConst.MASTER_ACREG;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(ACRegService.name);
  }

  getACRegs(
    params?: ACRegParamsDTO
  ): Observable<ObjectResultGetDTO<ACRegDTO[], ACRegParamsDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof ACRegParamsDTO] !== null &&
        params[key as keyof ACRegParamsDTO] !== undefined &&
        params[key as keyof ACRegParamsDTO] !== ''
      ) {
        queryParams = queryParams.set(key, params[key as keyof ACRegParamsDTO]);
      }
    }

    const url = environment.apiUrl + this.GET_LIST_URL;
    const option = { headers: { skip: 'true' }, params: queryParams };

    return this.http.get<ObjectResultGetDTO<ACRegDTO[], ACRegParamsDTO>>(
      url,
      option
    );
  }
}
