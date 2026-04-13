/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { ChartHorizontal2Component } from './chartHorizontal2.component';

describe('ChartHorizontal2Component', () => {
  let component: ChartHorizontal2Component;
  let fixture: ComponentFixture<ChartHorizontal2Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChartHorizontal2Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChartHorizontal2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
