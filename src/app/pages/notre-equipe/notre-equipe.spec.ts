import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotreEquipeComponent } from './notre-equipe';

describe('NotreEquipe', () => {
  let component: NotreEquipeComponent;
  let fixture: ComponentFixture<NotreEquipeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotreEquipeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotreEquipeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
