import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { CustomerDTO } from '../../dtos/master-data/customer.dto';
import { CustomerParamsDTO } from '../../dtos/params.dto';
import { APIConst } from '../../consts/api.const';
import { ObjectResultGetDTO } from '../../dtos/result/object.result.dto';

@Injectable()
export class CustomerService extends HttpService {
  logger: LoggerService;
  private GET_LIST_URL: string = APIConst.MASTER_CUSTOMER;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(CustomerService.name);
  }

  getCustomers(
    params?: CustomerParamsDTO
  ): Observable<ObjectResultGetDTO<CustomerDTO[], CustomerParamsDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof CustomerParamsDTO] !== null &&
        params[key as keyof CustomerParamsDTO] !== undefined &&
        params[key as keyof CustomerParamsDTO] !== ''
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof CustomerParamsDTO]
        );
      }
    }

    const url = environment.apiUrl + this.GET_LIST_URL;
    const option = { headers: { skip: 'true' }, params: queryParams };

    return this.http.get<ObjectResultGetDTO<CustomerDTO[], CustomerParamsDTO>>(
      url,
      option
    );
  }
}
