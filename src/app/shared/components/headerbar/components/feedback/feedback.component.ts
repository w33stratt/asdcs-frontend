import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { KeycloakService } from 'keycloak-angular';
import { takeUntil, tap } from 'rxjs';
import { BaseComponent } from 'src/app/core/components/base.component';
import { PersonalInformationDTO } from 'src/app/core/dtos/personal-information-dto';
import { MasterFormEnum } from 'src/app/core/enums/master/master-form.enum';
import { MasterEnum } from 'src/app/core/enums/master/master.enum';
import { LocalstorageService } from 'src/app/core/services/localstorage/localstorage.service';
import { UserSoeService } from 'src/app/core/services/user.soe.service';
import { FeedbackFloatingButtonService } from '../../../feedback-floating-button/feedback-floating-button.service';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { FeedbackFormDTO } from '../../../feedback-floating-button/dto/feedback-form.dto';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css'],
})
export class FeedbackComponent extends BaseComponent implements OnInit {
  @Input() modalOpen: boolean = false;
  @Output() modalOpenChange = new EventEmitter<boolean>();

  personalInformation: PersonalInformationDTO = <PersonalInformationDTO>{};

  star = faStar;
  masterEnum = MasterEnum;
  masterFormEnum = MasterFormEnum;

  feedbackSvg: string = '../../../../../../assets/images/feedback.svg';

  rates: boolean[];

  form: FormGroup;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly keycloakService: KeycloakService,
    private readonly userSoeService: UserSoeService,
    private readonly feedbackService: FeedbackFloatingButtonService
  ) {
    super();
    this.rates = [false, false, false, false, false];
  }

  ngOnInit() {
    this.getUserData();
    this.createForm();
  }

  @Confirmable({
    title: 'Cancel Confirmation',
    html: 'Are you sure you want to cancel the action?',
    icon: 'question',
  })
  modalChange(event?: boolean) {
    this.resetModal();
    this.modalOpenChange.emit(event ?? false);
  }

  createForm(): void {
    this.form = this.formBuilder.nonNullable.group({
      rates: [''],
      feedback: ['', Validators.required],
    });
  }

  get feedback() {
    return this.form.get(MasterFormEnum.FEEDBACK);
  }

  getUserData(): void {
    this.userSoeService
      .getUser()
      .pipe(
        tap((res) => {
          this.personalInformation = res.body;
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  onClickRate(index: number, rate: Boolean): void {
    if (index === 0) {
      if (rate) {
        this.rates[0] = false;
        this.rates[1] = false;
        this.rates[2] = false;
        this.rates[3] = false;
        this.rates[4] = false;
      } else {
        this.rates[0] = true;
      }
    } else if (index === 1) {
      if (rate) {
        this.rates[1] = false;
        this.rates[2] = false;
        this.rates[3] = false;
        this.rates[4] = false;
      } else {
        this.rates[0] = true;
        this.rates[1] = true;
      }
    } else if (index === 2) {
      if (rate) {
        this.rates[2] = false;
        this.rates[3] = false;
        this.rates[4] = false;
      } else {
        this.rates[0] = true;
        this.rates[1] = true;
        this.rates[2] = true;
      }
    } else if (index === 3) {
      if (rate) {
        this.rates[3] = false;
        this.rates[4] = false;
      } else {
        this.rates[0] = true;
        this.rates[1] = true;
        this.rates[2] = true;
        this.rates[3] = true;
      }
    } else if (index === 4) {
      if (rate) {
        this.rates[4] = false;
      } else {
        this.rates[0] = true;
        this.rates[1] = true;
        this.rates[2] = true;
        this.rates[3] = true;
        this.rates[4] = true;
      }
    }
  }

  @Confirmable({
    title: 'Submit Confirmation',
    html: `Are you sure you want to give a feedback to this application?`,
    icon: 'warning',
  })
  onSubmit(): void {
    console.log(this.rates, this.form);

    if (this.form.invalid) {
      return;
    }

    const request: FeedbackFormDTO = {
      app: 'hil-asdcs',
      personal_number: this.personalInformation.personalNumber,
      review_text: this.feedback.value,
      scope: ['project'],
      rating: this.ratingCount(),
    };
    this.feedbackService
      .sendFeedback(request)
      .pipe(
        tap({
          next: (val) => {
            ToastNotif('success', 'Submit feedback successfully');
            setTimeout(() => {
              this.modalOpenChange.emit(false);
            }, 1000);
          },
          error: (error) => {
            ToastNotif('error', 'Something went wrong, nothing changed');
          },
        }),
        takeUntil(this._onDestroy$)
      )
      .subscribe();
  }

  resetModal(): void {
    this.rates = [false, false, false, false, false];
    this.form.reset();
  }

  ratingCount(): number {
    return this.rates.filter((rate) => rate === true).length;
  }
}
