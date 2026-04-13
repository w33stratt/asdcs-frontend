import { Component, HostListener, Input, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, takeUntil, tap } from 'rxjs';

import { HilFeatureState } from 'src/app/pages/hil/states/dashboard.feature';
import { HilState } from 'src/app/pages/hil/states/dashboard.selector';
import * as HilAction from '../../../../states/dashboard.action';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { ListCardHilDTO } from 'src/app/pages/hil/dto/card-list-hil.dto';
import { BaseComponent } from 'src/app/core/components/base.component';
import { LoggerService } from 'src/app/core/services/logger/logger.service';
import { FollowOnItemDTO } from 'src/app/core/dtos/follow-on/list-follow-on.dto';
import { faClose } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-cardview-hil',
  templateUrl: './cardview.component.html',
  styleUrls: ['./cardview.component.css'],
  animations: [
    trigger('fadeInOut', [
      state('void', style({ opacity: 10, transform: 'translateX(100%)' })),
      transition('void <=> *', animate('500ms ease-in-out')), // Durasi 500ms, ease-in-out
    ]),
  ],
})
export class CardviewComponent extends BaseComponent implements OnInit {
  hilState$: Observable<HilFeatureState>;
  @Input() isDetailOpened: boolean;
  logger: LoggerService;

  selectedItem: ListCardHilDTO | undefined;
  faClose = faClose;
  zoomlevel: number = 0;
  innerWith: number = 0;

  constructor(private readonly store: Store) {
    super();
    this.logger = new LoggerService(CardviewComponent.name);
    this.hilState$ = this.store.select(HilState);
  }

  closeDetail() {
    this.store.dispatch(HilAction.onClearDetailHil());
    this.store.dispatch(HilAction.onClearSelectedListHil());
  }

  ngOnInit(): void {
    this.zoomlevel = window.outerWidth / window.innerWidth;
    this.innerWith = window.innerWidth;
  }

  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.innerWith = window.innerWidth;
    this.zoomlevel = window.outerWidth / window.innerWidth;
  }

  onShowDetailHil(item: ListCardHilDTO): void {
    this.store.dispatch(HilAction.onLoadSelectedListHil(item));
    this.fetchDetailHil(item);
    this.fetchListFollowOn(item.listFollowOn);
    this.selectedItem = item;
  }

  fetchDetailHil(item: ListCardHilDTO): void {
    this.store.dispatch(HilAction.onLoadDetailLHil(item));
  }

  fetchListFollowOn(listFollowOn: FollowOnItemDTO[] | null) {
    this.store.dispatch(HilAction.onClearListFollowOn());

    if (listFollowOn && listFollowOn.length > 0) {
      listFollowOn.map((followOn) => {
        this.store.dispatch(HilAction.onLoadListFollowOn(followOn));
      });
    }
  }
}
