import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampoControl } from './campo-control';

describe('CampoControl', () => {
  let component: CampoControl;
  let fixture: ComponentFixture<CampoControl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampoControl],
    }).compileComponents();

    fixture = TestBed.createComponent(CampoControl);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
