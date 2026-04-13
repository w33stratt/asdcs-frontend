import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { NoticeStatusDTO } from '../../dtos/master-data/notice-status.dto';
import { APIConst } from '../../consts/api.const';
import { NoticeStatusParamsDTO } from '../../dtos/params.dto';
import { ObjectResultGetDTO } from '../../dtos/result/object.result.dto';

@Injectable()
export class NoticeStatusService extends HttpService {
  logger: LoggerService;
  private GET_LIST_URL: string = APIConst.MASTER_NOTICE_STATUS;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(NoticeStatusService.name);
  }

  getNoticeStatuses(
    params?: NoticeStatusParamsDTO
  ): Observable<ObjectResultGetDTO<NoticeStatusDTO[], NoticeStatusParamsDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof NoticeStatusParamsDTO] !== null &&
        params[key as keyof NoticeStatusParamsDTO] !== undefined &&
        params[key as keyof NoticeStatusParamsDTO] !== ''
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof NoticeStatusParamsDTO]
        );
      }
    }

    const url = environment.apiUrl + this.GET_LIST_URL;
    const option = { headers: { skip: 'true' }, params: queryParams };

    return this.http.get<
      ObjectResultGetDTO<NoticeStatusDTO[], NoticeStatusParamsDTO>
    >(url, option);
  }
}
