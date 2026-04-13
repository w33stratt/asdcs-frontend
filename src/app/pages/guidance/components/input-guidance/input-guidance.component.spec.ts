import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputGuidanceComponent } from './input-guidance.component';

describe('InputGuidanceComponent', () => {
  let component: InputGuidanceComponent;
  let fixture: ComponentFixture<InputGuidanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InputGuidanceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputGuidanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
