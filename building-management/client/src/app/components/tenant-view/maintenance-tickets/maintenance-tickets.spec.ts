import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenanceTickets } from './maintenance-tickets';

describe('MaintenanceTickets', () => {
  let component: MaintenanceTickets;
  let fixture: ComponentFixture<MaintenanceTickets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaintenanceTickets],
    }).compileComponents();

    fixture = TestBed.createComponent(MaintenanceTickets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
