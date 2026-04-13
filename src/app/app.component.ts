import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'asdcs-angular';

  constructor() {
    console.log(
      '%cCREATORS:',
      'font-weight: bold; font-size: 60px;color: #A6C5ED; text-shadow: 3px 3px 0 rgb(42,21,113) , 6px 6px 0 rgb(5,148,68) '
    );
    console.log(
      '%cUray Muhamad Noor Fajri Widiansyah - Frontend Developer\nwww.linkedin.com/in/uray-widiansyah',
      'font-weight: bold; font-size: 46px;color: #A6C5ED; text-shadow: 3px 3px 0 rgb(42,21,113) , 6px 6px 0 rgb(5,148,68) '
    );
    console.log(
      '%cMoehammad Saipoel Poead - Backend Developer\nwww.linkedin.com/in/syaifulfu',
      'font-weight: bold; font-size: 46px;color: #A6C5ED; text-shadow: 3px 3px 0 rgb(42,21,113) , 6px 6px 0 rgb(5,148,68) '
    );
  }
}
