import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ActiveLeaseDetails } from "./active-lease-details";

describe("ActiveLeaseDetails", () => {
  let component: ActiveLeaseDetails;
  let fixture: ComponentFixture<ActiveLeaseDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActiveLeaseDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(ActiveLeaseDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
