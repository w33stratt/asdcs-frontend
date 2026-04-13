import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFollowOnModalComponent } from './add-follow-on-modal.component';

describe('AddFollowOnModalComponent', () => {
  let component: AddFollowOnModalComponent;
  let fixture: ComponentFixture<AddFollowOnModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddFollowOnModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddFollowOnModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
