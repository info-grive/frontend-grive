import { Component, ElementRef, ViewChild, AfterViewInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../header/header';
import { FooterComponent } from '../footer/footer';
import { NotreEquipeComponent } from '../pages/notre-equipe/notre-equipe';
import { NotreDemarche } from '../pages/notre-demarche/notre-demarche'; 
import { NosPrestations } from '../pages/nos-prestations/nos-prestations';
import { NosReferences } from '../pages/nos-ref/nos-ref';
import { BurgerMenuComponent, MenuItem } from '../burger-menu/burger-menu';
import { Contact } from '../pages/contact/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    Contact,
    NotreDemarche,
    NosReferences,
    HeaderComponent,
    NosPrestations,
    BurgerMenuComponent,
    NotreEquipeComponent,
    FooterComponent
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements AfterViewInit {
  @ViewChild('monSon') monSon!: ElementRef<HTMLAudioElement>;

  private sonTermine: boolean = false;

  ngAfterViewInit() {
    const audio = this.monSon.nativeElement;
    audio.volume = 0.1;

    setTimeout(() => {
      audio.play().catch(err => console.warn('Autoplay bloqué :', err));

      // Arrête le son automatiquement après 10 secondes, définitivement
      setTimeout(() => {
        audio.pause();
        this.sonTermine = true;
      }, 10000);
    }, 10);
  }

  @HostListener('document:click')
  toggleSon() {
    if (this.sonTermine) return;

    const audio = this.monSon.nativeElement;

    if (audio.paused) {
      audio.play().catch(err => console.error('Erreur lecture audio :', err));
    } else {
      audio.pause();
    }
  }
}