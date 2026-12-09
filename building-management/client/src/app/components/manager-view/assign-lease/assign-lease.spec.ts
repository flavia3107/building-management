import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignLease } from './assign-lease';

describe('AssignLease', () => {
  let component: AssignLease;
  let fixture: ComponentFixture<AssignLease>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignLease],
    }).compileComponents();

    fixture = TestBed.createComponent(AssignLease);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
