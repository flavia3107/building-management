import { TestBed } from '@angular/core/testing';

import { UnitManagement } from './unit-management';

describe('UnitManagement', () => {
  let service: UnitManagement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UnitManagement);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
