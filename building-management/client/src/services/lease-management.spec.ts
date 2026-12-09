import { TestBed } from '@angular/core/testing';

import { LeaseManagement } from './lease-management';

describe('LeaseManagement', () => {
  let service: LeaseManagement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LeaseManagement);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
