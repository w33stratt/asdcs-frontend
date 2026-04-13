import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { faCheckCircle, faCheckSquare, faCircleXmark, faClose, faListCheck, faQuestionCircle } from '@fortawesome/free-solid-svg-icons';
import {
  Observable,
  Subject,
  catchError,
  mergeMap,
  of,
  takeUntil,
  tap,
} from 'rxjs';
import { UserSoeService } from 'src/app/core/services/user.soe.service';
import { AsdcsService } from '../../asdcs.service';
import { AsdcsFeatureState } from '../../states/dashboard.feature';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { Store } from '@ngrx/store';
import { AsdcsState } from '../../states/dashboard.selector';
import * as AsdcsAction from '../../states/dashboard.action';
import { BaseComponent } from 'src/app/core/components/base.component';
import { ListCardAsdcsDTO } from '../../dto/list-card-asdcs.dto';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { FollowOnItemDTO } from 'src/app/core/dtos/follow-on/list-follow-on.dto';

@Component({
  selector: 'app-cardview',
  templateUrl: './cardview.component.html',
  styleUrls: ['./cardview.component.css'],
  animations: [
    trigger('fadeInOut', [
      state('void', style({ opacity: 0, transform: 'translateX(100%)' })),
      transition('void <=> *', animate('500ms ease-in-out')), // Durasi 500ms, ease-in-out
    ]),
  ],
})
export class CardviewComponent
  extends BaseComponent
  implements OnInit, OnDestroy {
  faQuestion = faQuestionCircle;
  faChecklist = faCheckCircle;
  faClose = faClose;

  AsdcsState$: Observable<AsdcsFeatureState>;
  logger: LoggerService;

  selectedItem: ListCardAsdcsDTO | undefined;

  constructor(
    private readonly store: Store,
    private readonly asdcsService: AsdcsService
  ) {
    super();
    this.logger = new LoggerService(CardviewComponent.name);
    this.AsdcsState$ = this.store.select(AsdcsState);
  }

  ngOnInit() { }

  onShowDetailAsdcs(item: ListCardAsdcsDTO): void {
    this.store.dispatch(AsdcsAction.onLoadSelectedListAsdcs(item));
    this.fetchDetailAsdcs(item);
    this.fetchListFollowOn(item.listFollowOn);
    this.selectedItem = item;

  }

  fetchDetailAsdcs(item: ListCardAsdcsDTO): void {
    this.store.dispatch(AsdcsAction.onClearDetailAsdcs());
    this.store.dispatch(AsdcsAction.onLoadDetailLAsdcs(item));
  }

  fetchListFollowOn(listFollowOn: FollowOnItemDTO[] | null) {
    this.store.dispatch(AsdcsAction.onClearListFollowOn());

    if (listFollowOn && listFollowOn.length > 0) {
      listFollowOn.map((followOn) => {
        this.store.dispatch(AsdcsAction.onLoadListFollowOn(followOn));
      });
    }
  }
}
