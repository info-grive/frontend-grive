import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BurgerMenuComponent } from '../../burger-menu/burger-menu';

@Component({
  selector: 'app-notre-demarche',
  imports: [
    CommonModule,
    BurgerMenuComponent,
    RouterLink
  ],
  templateUrl: './notre-demarche.html',
  styleUrl: './notre-demarche.css'
})
export class NotreDemarche {

}
