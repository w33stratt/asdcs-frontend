import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchAdvanceResultComponent } from './search-advance-result.component';

describe('SearchAdvanceResultComponent', () => {
  let component: SearchAdvanceResultComponent;
  let fixture: ComponentFixture<SearchAdvanceResultComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchAdvanceResultComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchAdvanceResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
