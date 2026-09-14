import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BurgerMenuComponent } from '../../burger-menu/burger-menu';

@Component({
  selector: 'app-nos-ref',
  imports: [
    CommonModule,
    BurgerMenuComponent,
    RouterLink
  ],
  templateUrl: './nos-ref.html',
  styleUrl: './nos-ref.css'
})
export class NosReferences {
  poleSubtitle = 'Nos références';
}
