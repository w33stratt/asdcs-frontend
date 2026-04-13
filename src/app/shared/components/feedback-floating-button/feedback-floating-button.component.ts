import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Modal } from 'flowbite';
import { Subject, takeUntil, tap } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { FormGroupOf } from 'src/app/core/dtos/form-group-of.dto';
import { UserSoeService } from 'src/app/core/services/user.soe.service';
import Swal from 'sweetalert2';
import { PersonalInformation } from '../../layout/sidebar/interfaces/sidebar.interface';
import { FeedbackFormDTO } from './dto/feedback-form.dto';
import { FeedbackFloatingButtonService } from './feedback-floating-button.service';

@Component({
  selector: 'app-feedback-floating-button',
  templateUrl: './feedback-floating-button.component.html',
  styleUrls: ['./feedback-floating-button.component.css'],
})
export class FeedbackFloatingButtonComponent
  implements AfterViewInit, OnDestroy
{
  private readonly unsubscribe$: Subject<void> = new Subject();

  feedBack: Modal;
  userInformation: PersonalInformation;

  feedbackForm: FormGroup<FormGroupOf<FeedbackFormDTO>> = new FormGroup<
    FormGroupOf<FeedbackFormDTO>
  >({
    app: new FormControl<string>('tms', [Validators.required]),
    personal_number: new FormControl<string>('', [Validators.required]),
    rating: new FormControl<number>(5, [Validators.required]),
    review_text: new FormControl<string>('', {
      nonNullable: true,
      updateOn: 'blur',
    }),
  });

  constructor(
    private readonly userSoeService: UserSoeService,
    private readonly feedbackService: FeedbackFloatingButtonService
  ) {
    this.userInformation =
      this.userSoeService.getPersonalInformationFromCache();

    this.feedbackForm = new FormGroup<FormGroupOf<FeedbackFormDTO>>({
      app: new FormControl<string>('tms', [Validators.required]),
      personal_number: new FormControl<string>(
        this.userInformation?.personalNumber,
        [Validators.required]
      ),
      rating: new FormControl<number>(5, [Validators.required]),
      review_text: new FormControl<string>('', {
        nonNullable: true,
        updateOn: 'blur',
      }),
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
    // this.unsubscribe$.unsubscribe();
    this.feedbackForm.reset();
  }

  ngAfterViewInit(): void {
    this.feedBack = new Modal(document.getElementById('feedBack'), {});
  }

  onFeedBackModalShow() {
    // Add your button click logic here
    this.feedBack?.show();
  }

  onRatingChange(rate: number): void {
    this.feedbackForm.patchValue({
      rating: rate,
    });
  }

  @Confirmable()
  onReviewSubmitted(): void {
    const feedbackFormData: FeedbackFormDTO =
      this.feedbackForm.getRawValue() as unknown as FeedbackFormDTO;
    this.feedbackService
      .sendFeedback(feedbackFormData)
      .pipe(
        tap({
          next: (_) => {
            const Toast = Swal.mixin({
              toast: true,
              position: 'top-end',
              showConfirmButton: false,
              timer: 3000,
              timerProgressBar: true,
              didOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer);
                toast.addEventListener('mouseleave', Swal.resumeTimer);
              },
            });

            Toast.fire({
              title: 'Feedback Submitted',
              html: 'thanks for the feedback',
              icon: 'success',
            });
            console.log('FeedBack Successfully Submitted => ', _);
            this.feedBack?.hide();
            this.resetForm();
          },
          error(err) {
            throw new Error(err);
          },
        })
      )
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe();
  }

  resetForm() {
    this.feedbackForm.reset();
  }
}
