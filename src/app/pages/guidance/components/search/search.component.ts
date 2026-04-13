import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
})
export class SearchComponent implements OnChanges, OnDestroy {
  @Input() isWithFilter: boolean = true;
  @Input() filterList: { key: string; value: string }[] = [];
  @Input() enableYear: boolean = false;

  @Output() searchEvent: EventEmitter<any> = new EventEmitter();
  @Output() searchOnChangeEvent: EventEmitter<any> = new EventEmitter();
  @Output() yearSelected = new EventEmitter<number>();

  private readonly unsubscribe$: Subject<void> = new Subject();

  selectedYear = new FormControl<number | null>(null);
  years: number[] = [];
  isFilterActive: boolean = false;
  selectedFilter: string = '';
  selectedValue: string = '';
  searchParams: string;

  constructor() {
    const currentYear = new Date().getFullYear();
    const startYear = 2020; // Change this if you want a different start year
    for (let year = startYear; year <= currentYear; year++) {
      this.years.push(year);
    }

    this.years.sort((a, b) => b - a);

    // console.log('years', this.years)

    this.selectedYear.valueChanges
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((val) => {
        // console.log(val);
        this.yearSelected.emit(val);
      });
  }

  toggleFilter(): void {
    this.isFilterActive = !this.isFilterActive;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['filterList'] &&
      changes['filterList']?.previousValue !=
        changes['filterList']?.currentValue
    ) {
      // console.log('filterList change => ', this.filterList)
    }
  }

  onSelectFilter(key: string, value: string): void {
    this.selectedFilter = key;
    this.selectedValue = value;
    this.isFilterActive = false;
  }

  closeFilter() {
    setTimeout(() => {
      this.isFilterActive = false;
    }, 300);
  }

  onSearch(input: string): void {
    let _object = {
      filterBy: this.selectedFilter,
      search: input,
    };
    this.searchEvent.emit(_object);
  }

  onChange(input: string): void {
    let _object = {
      filterBy: this.selectedFilter,
      search: input,
    };
    this.searchOnChangeEvent.emit(_object);
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
