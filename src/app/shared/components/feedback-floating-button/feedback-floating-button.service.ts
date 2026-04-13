import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { FeedbackCreatedResponseDTO } from './dto/feedback-created-response.dto';
import { FeedbackFormDTO } from './dto/feedback-form.dto';

@Injectable()
export class FeedbackFloatingButtonService extends HttpService {
  logger: LoggerService;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(FeedbackFloatingButtonService.name);
  }

  sendFeedback(
    feedback: FeedbackFormDTO
  ): Observable<FeedbackCreatedResponseDTO> {
    return this.post(environment.reviewApiUrl + '/review', feedback);
  }
}
