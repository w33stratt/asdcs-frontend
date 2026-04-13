import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { NextUnitResultDTO } from '../../dtos/result/next-unit.result.dto';
import { APIConst } from '../../consts/api.const';

@Injectable()
export class NextUnitService extends HttpService {
  logger: LoggerService;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(NextUnitService.name);
  }

  getNextUnits(): Observable<NextUnitResultDTO> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'x-api-key': '343C-ED0B-4137-B27E',
      Authorization: 'Bearer ' + environment.bearerToken,
      skip: 'true',
    });

    return this.http.get<NextUnitResultDTO>(
      environment.soeApiUrlV1 + APIConst.NEXT_UNIT,
      { headers }
    );
  }
}
