import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeaseDetails } from './lease-details';

describe('LeaseDetails', () => {
  let component: LeaseDetails;
  let fixture: ComponentFixture<LeaseDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeaseDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(LeaseDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
