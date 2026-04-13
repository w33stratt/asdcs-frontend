import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { CategoryDTO } from '../../dtos/master-data/category.dto';
import { CategoryParamsDTO } from '../../dtos/params.dto';
import { APIConst } from '../../consts/api.const';
import { ObjectResultGetDTO } from '../../dtos/result/object.result.dto';

@Injectable()
export class CategoryService extends HttpService {
  logger: LoggerService;
  private GET_LIST_URL: string = APIConst.MASTER_CATEGORY;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(CategoryService.name);
  }

  getCategories(
    params?: CategoryParamsDTO
  ): Observable<ObjectResultGetDTO<CategoryDTO[], CategoryParamsDTO>> {
    let queryParams = new HttpParams();

    for (const key in params) {
      if (
        params[key as keyof CategoryParamsDTO] !== null &&
        params[key as keyof CategoryParamsDTO] !== undefined &&
        params[key as keyof CategoryParamsDTO] !== ''
      ) {
        queryParams = queryParams.set(
          key,
          params[key as keyof CategoryParamsDTO]
        );
      }
    }

    const url = environment.apiUrl + this.GET_LIST_URL;
    const option = { headers: { skip: 'true' }, params: queryParams };

    return this.http.get<ObjectResultGetDTO<CategoryDTO[], CategoryParamsDTO>>(
      url,
      option
    );
  }
}
