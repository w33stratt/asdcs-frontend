import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, OnDestroy } from '@angular/core';
import { Observable, Subject, from, takeUntil, tap } from 'rxjs';
import { HttpParamsUtil } from 'src/app/core/utils/http-params.utils';
import * as saveAs from 'file-saver';

@Injectable()
export abstract class HttpService<T> implements OnDestroy {
  http: HttpClient;
  httpParamUtil: HttpParamsUtil;

  private readonly unsubscribe$: Subject<void> = new Subject();

  constructor(client: HttpClient) {
    this.http = client;
    this.httpParamUtil = new HttpParamsUtil();
  }

  get<T, U extends any>(url: string, httpParams?: T): Observable<any> {
    if (httpParams) {
      const params: HttpParams = this.httpParamUtil.generateHttpParams(
        httpParams as Object
      );

      return this.http.get<T>(`${url}`, { params: params });
    } else {
      return this.http.get<U>(`${url}`);
    }
  }

  getWithHeader<T>(url: string, headers: HttpHeaders): Observable<any> {
    return this.http.get<T>(`${url}`, { headers });
  }

  getWithoutParam<T>(url: string): Observable<any> {
    return this.http.get<T>(`${url}`);
  }

  getCustomUrl<T>(url: string): Observable<any> {
    return this.http.get<T>(`${url}`);
  }

  getCustomUrlWithHeader<T>(
    url: string,
    headers: HttpHeaders
  ): Observable<any> {
    return this.http.get<T>(`${url}`, { headers });
  }

  getCustomUrlWithHeaderandParams<T>(
    url: string,
    headers: HttpHeaders,
    httpParams: T
  ): Observable<any> {
    const params: HttpParams = this.httpParamUtil.generateHttpParams(
      httpParams as Object
    );

    return this.http.get<T>(`${url}`, { headers, params });
  }

  post<T>(url: string, requestBody: T): Observable<any> {
    return this.http.post<T>(`${url}`, requestBody);
  }

  postCustomUrl<T>(
    url: string,
    requestBody: any,
    headers?: any
  ): Observable<T> {
    return this.http.post<T>(url, requestBody, { headers });
  }

  postCustomUrlWithHeader<T>(
    url: string,
    requestBody: T,
    headers: HttpHeaders
  ): Observable<any> {
    return this.http.post<T>(`${url}`, requestBody, { headers });
  }

  put<T>(url: string, id: string, requestBody: T): Observable<any> {
    return this.http.put<T>(`${url}/${id}`, requestBody);
  }

  putNotification<T>(url: string, requestBody: T): Observable<any> {
    return this.http.put<T>(`${url}`, requestBody);
  }

  patch<T>(url: string, id: string, requestBody: T): Observable<any> {
    return this.http.patch<T>(`${url}/${id}`, requestBody);
  }

  delete<T>(url: string, id: string | number): Observable<any> {
    return this.http.delete<T>(`${url}/${id}`);
  }

  deleteWithParams<T>(url: string, httpParams: T): Observable<any> {
    const params: HttpParams = this.httpParamUtil.generateHttpParams(
      httpParams as Object
    );

    return this.http.delete<T>(`${url}`, { params });
  }

  show<T, U extends any>(url: string, httpParams?: T): Observable<U> {
    let params: HttpParams = <HttpParams>{};

    if (httpParams) {
      params = this.httpParamUtil.generateHttpParams(httpParams as object);
    }
    return this.http.get<U>(`${url}`);
  }

  encodeFormData(formData: any) {
    const urlSearchParams = new URLSearchParams();

    for (const key of Object.keys(formData)) {
      urlSearchParams.append(key, formData[key]);
    }

    return urlSearchParams.toString();
  }

  private saveFile(data: Blob, fileName: string): void {
    saveAs(data, fileName);
  }

  downloadFile<T>(
    url: string,
    fileName: string,
    httpParams?: any
  ): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/octet-stream',
    });

    return this.http.get(url, {
      headers,
      params: httpParams,
      responseType: 'blob',
      observe: 'response',
    });
    // .pipe(
    // tap({
    //   next:(response) => {
    //     this.saveFile(response.body, `${fileName}.${httpParams.export}`);
    //     return from(true)
    //   },
    //   error: (error) => {
    //     return from(false)
    //   }
    // }))
    // .pipe(takeUntil(this.unsubscribe$))
    // .subscribe()
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
    // this.unsubscribe$.unsubscribe();
  }
}
