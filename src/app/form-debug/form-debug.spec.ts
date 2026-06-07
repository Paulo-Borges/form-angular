import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDebug } from './form-debug';

describe('FormDebug', () => {
  let component: FormDebug;
  let fixture: ComponentFixture<FormDebug>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDebug],
    }).compileComponents();

    fixture = TestBed.createComponent(FormDebug);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
