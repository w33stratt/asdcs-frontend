import { Component } from '@angular/core';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { Router } from '@angular/router';

export interface SearchSelection {
  key: string;
  value: any;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  animations: [
    trigger('fadeInOut', [
      state('void', style({ opacity: 0, transform: 'translateX(100%)' })),
      transition('void <=> *', animate('500ms ease-in-out')), // Durasi 500ms, ease-in-out
    ]),
  ],
})
export class HomeComponent {
  constructor(private readonly router: Router) {
    this.router.navigate(['/hil/dashboard']);
  }
}
