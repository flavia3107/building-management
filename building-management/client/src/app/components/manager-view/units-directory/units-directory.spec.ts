import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitsDirectory } from './units-directory';

describe('UnitsDirectory', () => {
  let component: UnitsDirectory;
  let fixture: ComponentFixture<UnitsDirectory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnitsDirectory],
    }).compileComponents();

    fixture = TestBed.createComponent(UnitsDirectory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
