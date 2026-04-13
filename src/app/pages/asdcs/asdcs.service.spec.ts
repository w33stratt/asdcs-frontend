/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { AsdcsService } from './asdcs.service';

describe('Service: Asdcs', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AsdcsService]
    });
  });

  it('should ...', inject([AsdcsService], (service: AsdcsService) => {
    expect(service).toBeTruthy();
  }));
});
