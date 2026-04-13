/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { DetailCardHilComponent } from './detail-card-hil.component';

describe('DetailCardHilComponent', () => {
  let component: DetailCardHilComponent;
  let fixture: ComponentFixture<DetailCardHilComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [DetailCardHilComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailCardHilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
