import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailGuidanceComponent } from './detail-guidance.component';

describe('DetailGuidanceComponent', () => {
  let component: DetailGuidanceComponent;
  let fixture: ComponentFixture<DetailGuidanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DetailGuidanceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailGuidanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
