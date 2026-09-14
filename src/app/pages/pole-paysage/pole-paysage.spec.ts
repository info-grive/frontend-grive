import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolePaysage } from './pole-paysage';

describe('PolePaysage', () => {
  let component: PolePaysage;
  let fixture: ComponentFixture<PolePaysage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PolePaysage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolePaysage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
