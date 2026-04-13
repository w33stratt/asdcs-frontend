import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Subject, takeUntil, tap } from 'rxjs';
import { NotificationRequest } from '../../request/notification.request';

@Component({
  selector: 'app-card-notification',
  templateUrl: './card-notification.component.html',
  styleUrls: ['./card-notification.component.css'],
})
export class CardNotificationComponent {
  // @Input() title: string;
  // @Input() requestProjectId: string;
  // @Input() createdAt: string;
  // @Input() data: NotificationDTO;
  // @Input() isNotificationAll: boolean = false;

  _onDestroy$: Subject<Boolean> = new Subject<Boolean>();

  // constructor(
  //   private readonly router: Router,
  //   private readonly projectDataService: ProjectDataService,
  //   private readonly toastr: ToastrService,
  //   private readonly notificationDataService: NotificationDataService,
  // ) { }

  viewNotification() {
    // console.log('notification message =>', this.data.content.message)
    // console.log('is message reject? =>', this.data.content.message.includes('approve'))
    // let _object: NotificationRequest = {
    //   ...this.data.content,
    //   isViewed: true,
    // };
    // console.log('view notification');
    // this.notificationDataService
    //   .updateData(_object, this.data.uniqueId)
    //   .pipe(
    //     tap((val) => {
    //       this.projectDataService
    //         .getProjectDataById(this.data.content.requestProjectId)
    //         .pipe(
    //           tap({
    //             next: (val) => {
    //               if (this.data.content.message.includes('reject')) {
    //                 console.log('view notification reject');
    //                 this.router.navigate([
    //                   '/project/detail-' +
    //                     (val.data.masterRequestTypeId === 1
    //                       ? 'crf'
    //                       : 'bizreq') +
    //                     '/' +
    //                     this.data.content.requestProjectId,
    //                 ]);
    //               } else {
    //                 console.log('view notification');
    //                 this.router.navigate([
    //                   '/need-approval/detail-' +
    //                     (val.data.masterRequestTypeId === 1
    //                       ? 'crf'
    //                       : 'bizreq') +
    //                     '/' +
    //                     this.data.content.requestProjectId,
    //                 ]);
    //               }
    //             },
    //             error: (error) => {
    //               this.toastr.error('Project is not found', 'Oopps!');
    //             },
    //           }),
    //           takeUntil(this._onDestroy$)
    //         )
    //         .subscribe();
    //     }),
    //     takeUntil(this._onDestroy$)
    //   )
    //   .subscribe();
  }
}
