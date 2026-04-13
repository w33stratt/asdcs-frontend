import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminGuidanceComponent } from './admin-guidance.component';

describe('AdminGuidanceComponent', () => {
  let component: AdminGuidanceComponent;
  let fixture: ComponentFixture<AdminGuidanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminGuidanceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminGuidanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
