import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoleNaturaliste } from './pole-naturaliste';

describe('PoleNaturaliste', () => {
  let component: PoleNaturaliste;
  let fixture: ComponentFixture<PoleNaturaliste>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoleNaturaliste]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoleNaturaliste);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
