import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolePhysique } from './pole-physique';

describe('PolePhysique', () => {
  let component: PolePhysique;
  let fixture: ComponentFixture<PolePhysique>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PolePhysique]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolePhysique);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
