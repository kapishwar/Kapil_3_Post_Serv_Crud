import { TestBed } from '@angular/core/testing';

import { ExpostService } from './expost.service';

describe('ExpostService', () => {
  let service: ExpostService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExpostService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
