import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PreviewPhotoModal } from "./preview-photo-modal";

describe("PreviewPhotoModal", () => {
  let component: PreviewPhotoModal;
  let fixture: ComponentFixture<PreviewPhotoModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreviewPhotoModal],
    }).compileComponents();

    fixture = TestBed.createComponent(PreviewPhotoModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
