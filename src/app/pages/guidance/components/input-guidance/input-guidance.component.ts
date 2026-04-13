import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { GuidanceDTO } from '../../dtos/get/guidance.dto';
import { PersonalInformationDTO } from 'src/app/core/dtos/personal-information-dto';
import {
  FormArray,
  FormBuilder,
  FormControl,
  Validators,
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from 'src/app/core/components/base.component';

@Component({
  selector: 'app-input-guidance',
  templateUrl: './input-guidance.component.html',
  styleUrls: ['./input-guidance.component.css'],
})
export class InputGuidanceComponent extends BaseComponent implements OnChanges {
  @Input() data: GuidanceDTO;
  @Input() isEnable: boolean = true;

  guidanceForm: any;
  uniqueGuidanceId: string;
  userInfo: PersonalInformationDTO;

  constructor(private readonly formBuilder: FormBuilder) {
    super();
    if (!this.data) {
      this.createForm();
      this.guidanceForm.controls.description.push(new FormControl(''));
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    const isInputEnabled = changes['isEnable'];

    if (
      this.data &&
      isInputEnabled.previousValue !== isInputEnabled.currentValue
    ) {
      // Cancel or Continue Edit
      this.createForm();
      this.fetchValueToForm();
    }
  }

  createForm(): void {
    this.guidanceForm = this.formBuilder.group({
      title: new FormControl<string>('', [Validators.required]),
      description: new FormArray<FormControl<string[]>>(
        [],
        [Validators.required]
      ),
    });
  }

  fetchValueToForm(): void {
    this.guidanceForm.patchValue({
      title: this.data?.title,
    });
    JSON.parse(this.data?.description).data.forEach((column: any) => {
      const _value = new FormControl(column);
      this.guidanceForm.controls.description.push(_value);
    });
  }
}
