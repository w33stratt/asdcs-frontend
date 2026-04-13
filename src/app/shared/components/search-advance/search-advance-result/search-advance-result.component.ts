import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Store } from '@ngrx/store';
import { BaseComponent } from 'src/app/core/components/base.component';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { SearchAdvancedResultDTO } from 'src/app/core/dtos/result/search-advanced.result-dto';
import { AppReducerState } from 'src/app/core/states/app.reducer';
import * as AppAction from '../../../../core/states/app.action';
import { onClearSearchResultSelectedAcRegs } from '../../../../core/states/app.action';
import { Observable, distinctUntilChanged, map, tap } from 'rxjs';
import { selectAllStates } from 'src/app/core/states/app.selector';
import { ACRegDTO } from 'src/app/core/dtos/master-data/ac-reg.dto';
import { HilEnum } from 'src/app/core/enums/hil.enum';
import { StatusDTO } from 'src/app/core/dtos/master-data/status.dto';
import { PriorityDTO } from 'src/app/core/dtos/master-data/priority.dto';
import { CategoryDTO } from 'src/app/core/dtos/master-data/category.dto';
import { OptionDTO } from 'src/app/core/dtos/master-data/option.dto';

interface result {
  name: string;
  value: string | string[];
}

@Component({
  selector: 'app-search-advance-result',
  templateUrl: './search-advance-result.component.html',
  styleUrls: ['./search-advance-result.component.css'],
})
export class SearchAdvanceResultComponent
  extends BaseComponent
  implements OnInit, OnChanges
{
  @Input() searchResult: SearchAdvancedResultDTO;
  @Output() searchResultChange = new EventEmitter<SearchAdvancedResultDTO>();
  @Input() selectedModule!: string;

  modalSearchResult: SearchAdvancedResultDTO;

  appState$: Observable<AppReducerState>;
  selectedAcRegs$: ACRegDTO[] = [];

  results: result[] = [];
  modalResults: result[] = [];

  isSeeMoreClicked: boolean = false;
  isModalResultsChanged: boolean = false;

  isAcRegsDataExist: boolean = false;
  hilEnum = HilEnum;

  status: StatusDTO[];
  priority: PriorityDTO[];
  category: CategoryDTO[];
  option: OptionDTO[];

  constructor(private readonly store: Store<{ apps: AppReducerState }>) {
    super();
    this.appState$ = this.store.select(selectAllStates);
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['searchResult'] &&
      changes['searchResult']?.previousValue !=
        changes['searchResult']?.currentValue
    ) {
      if (this.searchResult) {
        this.generateValueResult(this.searchResult, false);
      }
    }
  }

  ngOnInit(): void {
    this.appState$
      .pipe(
        distinctUntilChanged(),
        map((res) => res),
        tap((val) => {
          this.selectedAcRegs$ = val.acRegs;
          this.status = val.statuses;
          this.priority = val.priorities;
          this.category = val.categories;
          this.option = val.options;
        })
      )
      .subscribe();
  }

  onSeeMoreClick(): void {
    this.isSeeMoreClicked = !this.isSeeMoreClicked;

    if (this.isSeeMoreClicked) {
      //refetching result in modal
      this.modalResults = this.results;
      this.modalSearchResult = { ...this.searchResult };
    }
  }

  @Confirmable({
    title: 'Back Confirmation',
    html: 'Are you sure you want to cancel the action?',
    icon: 'question',
  })
  onBackClick(): void {
    this.isSeeMoreClicked = !this.isSeeMoreClicked;
    this.isModalResultsChanged = false;
  }

  onClearSelected(name: string, isModal: boolean): void {
    const result = isModal ? this.modalSearchResult : this.searchResult;
    result[name] = '';
    if (isModal) {
      this.generateValueResult(result, isModal);
      this.isModalResultsChanged = this.modalResults !== this.results;
    } else {
      this.searchResultChange.emit({ ...result });
    }
  }

  onClearArraySelected(key: string, name: string, isModal: boolean): void {
    let resultArray: string[] = isModal
      ? this.modalSearchResult[key]
      : this.searchResult[key];

    resultArray = resultArray.filter((res) => {
      return res !== name;
    });

    const result = isModal ? this.modalSearchResult : this.searchResult;
    result[key] = resultArray.length > 0 ? resultArray : null;

    if (key === 'actype' && this.selectedAcRegs$.length > 0) {
      const acregsData = this.selectedAcRegs$.map((list) => ({
        ...list,
      }));

      const updatedACRegs = acregsData.filter((res) => {
        return res.aircraftType !== name;
      });

      //update selected ac reg based on remaining aircraft type
      this.store.dispatch(
        AppAction.onLoadSearchResultSelectedAcRegs({
          selectedAcRegs: updatedACRegs,
        })
      );

      if (updatedACRegs.length > 0) {
        const relatedAcregs = updatedACRegs.map(
          (item) => item.aircraftRegistration
        );
        result['acreg'] = relatedAcregs;
      } else {
        result['acreg'] = null;
      }
    } else if (key === 'acreg' && this.selectedAcRegs$.length > 0) {
      const acregsData = this.selectedAcRegs$.map((list) => ({
        ...list,
      }));

      const updatedACRegs = acregsData.filter((res) => {
        return res.aircraftRegistration !== name;
      });

      //update selected ac reg
      this.store.dispatch(
        AppAction.onLoadSearchResultSelectedAcRegs({
          selectedAcRegs: updatedACRegs,
        })
      );
    }

    if (isModal) {
      this.generateValueResult(result, isModal);
      this.isModalResultsChanged = this.modalResults !== this.results;
    } else {
      this.searchResultChange.emit({ ...result });
    }
  }

  @Confirmable({
    title: 'Action Confirmation',
    html: 'Are you sure you want to reset the result?',
    icon: 'warning',
  })
  onClearAll(isModal: boolean): void {
    this.searchResultChange.emit({
      acreg: null,
      actype: null,
      ataNumber: '',
      dateCloseFrom: '',
      dateCloseTo: '',
      dateOccurFrom: '',
      dateOccurTo: '',
      dueDateFrom: '',
      dueDateTo: '',
      itemId: '',
      subAtaNumber: '',
      subject: '',
    });
    if (isModal) {
      this.isSeeMoreClicked = !this.isSeeMoreClicked;
    }
    //clear the selected ac type and acreg
    this.store.dispatch(AppAction.onClearSearchResultSelectedAcTypes());
    this.store.dispatch(AppAction.onClearSearchResultSelectedAcRegs());
  }

  @Confirmable({
    title: 'Action Confirmation',
    html: 'Are you sure you want to apply the changes?',
    icon: 'warning',
  })
  applyChangeResultModal(): void {
    this.searchResultChange.emit(this.modalSearchResult);
    this.isSeeMoreClicked = !this.isSeeMoreClicked;
  }

  private generateValueResult(
    values: SearchAdvancedResultDTO,
    isModal: boolean
  ): void {
    const resultArray: result[] = Object.entries(values)
      .filter(([key, value]) => value !== '' && value !== null)
      .map(([key, value]) => ({ name: key, value: value }));

    if (isModal) {
      this.modalResults = resultArray;
    } else {
      this.results = resultArray;

      //result empty, so clear the selected ac type and acreg
      if (this.results.length === 0) {
        this.store.dispatch(AppAction.onClearSearchResultSelectedAcTypes());
        this.store.dispatch(AppAction.onClearSearchResultSelectedAcRegs());
      }
    }
  }

  arrayChecker(data) {
    if (Array.isArray(data)) {
      return true;
    } else {
      return false;
    }
  }

  getStatusLabel(statusNo: string) {
    const status = this.status.find(
      (state) => state.statusNo === parseInt(statusNo)
    );
    return status ? status.statusDesc : '';
  }

  getPriorityLabel(priorityId: string) {
    const priority = this.priority.find(
      (state) => state.idPriority === priorityId
    );
    return priority ? priority.priority : '';
  }

  getCategoryLabel(categoryId: string) {
    const category = this.category.find(
      (state) => state.categoryNo === categoryId
    );
    return category ? category.category : '';
  }

  getOptionLabel(optionId: string) {
    const option = this.option.find(
      (state) => state.optionId === parseInt(optionId)
    );
    return option ? option.longName : '';
  }
}
