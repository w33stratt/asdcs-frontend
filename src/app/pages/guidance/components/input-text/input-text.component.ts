import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-input-text',
  templateUrl: './input-text.component.html',
  styleUrls: ['./input-text.component.css'],
})
export class InputTextComponent {
  @Input() id: string;
  @Input() title: string = 'Title';
  @Input() placeholder: string = '...';
  @Input() isRequired: boolean = false;
  @Input() isEnable: boolean = true;
  @Input() value: string = '';
  @Input() control = new FormControl();

  @Output() inputReferenceApplicationEvent: EventEmitter<any> =
    new EventEmitter();

  onChangeReferenceApplication(input: string): void {
    this.inputReferenceApplicationEvent.emit(input);
  }
}
