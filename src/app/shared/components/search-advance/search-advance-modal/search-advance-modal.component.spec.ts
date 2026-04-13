import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchAdvanceModalComponent } from './search-advance-modal.component';

describe('SearchAdvanceModalComponent', () => {
  let component: SearchAdvanceModalComponent;
  let fixture: ComponentFixture<SearchAdvanceModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchAdvanceModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchAdvanceModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
