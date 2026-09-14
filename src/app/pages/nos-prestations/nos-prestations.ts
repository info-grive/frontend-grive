import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../header/header';
import { FooterComponent } from '../../footer/footer';
import { BurgerMenuComponent } from '../../burger-menu/burger-menu';

@Component({
  selector: 'app-nos-prestations',
  standalone: true,
  imports: [
    CommonModule,
    BurgerMenuComponent,    
    FooterComponent,
    HeaderComponent,
    RouterLink
  ],
  templateUrl: './nos-prestations.html',
  styleUrl: './nos-prestations.css'
})
export class NosPrestations {
  openDomaine: number | null = null;
  openCarte: number | null = null;

  toggleDomaine(index: number): void {
    this.openDomaine = this.openDomaine === index ? null : index;
  }

  toggleCarte(index: number): void {
    this.openCarte = this.openCarte === index ? null : index;
  }
}