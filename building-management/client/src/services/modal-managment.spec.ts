import { TestBed } from "@angular/core/testing";

import { ModalManagment } from "./modal-managment";

describe("ModalManagment", () => {
  let service: ModalManagment;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModalManagment);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
