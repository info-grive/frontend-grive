import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NosReferences } from './nos-ref';

describe('NotreDemarche', () => {
  let component: NosReferences;
  let fixture: ComponentFixture<NosReferences>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NosReferences]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NosReferences);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
