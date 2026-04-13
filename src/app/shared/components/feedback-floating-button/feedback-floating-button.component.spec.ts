import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedbackFloatingButtonComponent } from './feedback-floating-button.component';

describe('FloatingButtonComponent', () => {
  let component: FeedbackFloatingButtonComponent;
  let fixture: ComponentFixture<FeedbackFloatingButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FeedbackFloatingButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FeedbackFloatingButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
