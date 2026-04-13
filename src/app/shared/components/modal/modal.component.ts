import {
  Component,
  ContentChildren,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  QueryList,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ModalSize } from './modal.size';
import { ModalInterface } from './modal.interface';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { Modal } from 'flowbite';
@Component({
  selector: 'app-modal[title][idSelector]',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css'],
})
export class ModalComponent implements OnInit {
  @Input() size: ModalSize = 'lg';
  @Input() title: string = '';
  @Input() idSelector: string = '';
  @Input() modalName: string = 'sm';
  @Input() modalOpen: boolean = false;
  @Output() modalOpenChange = new EventEmitter<boolean>();
  // @Input() properties: ModalInterface; // Modal Size. Available value :  ['sm', 'md', 'lg', 'xl]

  logger: LoggerService;

  modalSize: string = 'max-w-md';

  constructor() {
    this.logger = new LoggerService(ModalComponent.name);
  }

  ngOnInit(): void {
    this.getModalSize();
  }

  closeModal() {
    this.modalOpenChange.emit(false);
  }

  getModalSize(): void {
    switch (this.size) {
      case 'md':
        this.modalSize = 'max-w-md';
        break;
      case 'lg':
        this.modalSize = 'max-w-lg';
        break;
      case '2xl':
        this.modalSize = 'max-w-2xl';
        break;
      case '4xl':
        this.modalSize = 'max-w-4xl';
        break;
      case '7xl':
        this.modalSize = 'max-w-7xl';
        break;
      default:
        this.modalSize = 'max-w-md';
    }
  }
}
