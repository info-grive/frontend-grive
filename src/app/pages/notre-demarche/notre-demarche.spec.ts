import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotreDemarche } from './notre-demarche';

describe('NotreDemarche', () => {
  let component: NotreDemarche;
  let fixture: ComponentFixture<NotreDemarche>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotreDemarche]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotreDemarche);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
