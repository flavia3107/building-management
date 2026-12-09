import { TestBed } from '@angular/core/testing';

import { TicketManangement } from './ticket-manangement';

describe('TicketManangement', () => {
  let service: TicketManangement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TicketManangement);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
