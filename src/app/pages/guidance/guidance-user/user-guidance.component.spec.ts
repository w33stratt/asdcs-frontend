import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserGuidanceComponent } from './user-guidance.component';

describe('UserGuidanceComponent', () => {
  let component: UserGuidanceComponent;
  let fixture: ComponentFixture<UserGuidanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserGuidanceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserGuidanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
