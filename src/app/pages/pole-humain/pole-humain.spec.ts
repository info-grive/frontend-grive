import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoleHumain } from './pole-humain';

describe('PoleHumain', () => {
  let component: PoleHumain;
  let fixture: ComponentFixture<PoleHumain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoleHumain]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoleHumain);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
