/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { TestEpService } from './test-ep.service';

describe('Service: TestEp', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TestEpService]
    });
  });

  it('should ...', inject([TestEpService], (service: TestEpService) => {
    expect(service).toBeTruthy();
  }));
});
