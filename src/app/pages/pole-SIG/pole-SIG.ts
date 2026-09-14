import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../header/header';
import { FooterComponent } from '../../footer/footer';
import { NotreEquipeComponent } from '../../pages/notre-equipe/notre-equipe';
import { BurgerMenuComponent, MenuItem } from '../../burger-menu/burger-menu';

@Component({
  selector: 'app-pole-SIG',
  standalone: true,
  imports: [
    CommonModule,
    FooterComponent,
    HeaderComponent,
    NotreEquipeComponent,
    BurgerMenuComponent,
    RouterLink
  ],
  templateUrl: './pole-SIG.html',
  styleUrls: ['./pole-SIG.css']
})
export class PoleSIG implements OnInit, OnDestroy {
  // Configuration du pôle
  poleTitle = 'Pôle SIG';
  poleSubtitle = 'Les expertises cartographiques';
  poleColor = '#7fa35b';

  currentSlide = 0;
  slideCount = 5; // 5 images dans le carousel HTML

  private autoSlideInterval: any;
  private readonly AUTO_SLIDE_DELAY = 4000;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  startAutoSlide(): void {
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, this.AUTO_SLIDE_DELAY);
  }

  stopAutoSlide(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  resetAutoSlide(): void {
    this.stopAutoSlide();
    this.startAutoSlide();
  }

  /**
   * Navigation carousel
   */
  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slideCount;
  }

  prevSlide(): void {
    this.currentSlide = this.currentSlide === 0 ? this.slideCount - 1 : this.currentSlide - 1;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
    this.resetAutoSlide();
  }
}