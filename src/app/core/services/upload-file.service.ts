import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { UploadFileDTO } from '../dtos/upload-file.dto';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UploadFileService extends HttpService<UploadFileDTO> {
  constructor(private readonly _httpClient: HttpClient) {
    super(_httpClient);
  }

  storeData(requestBody: FormData): Observable<any> {
    return this.post(environment.mediaUrl + '/upload', requestBody);
  }
}
