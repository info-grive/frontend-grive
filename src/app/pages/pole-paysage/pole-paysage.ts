import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../header/header';
import { FooterComponent } from '../../footer/footer';
import { NotreEquipeComponent } from '../../pages/notre-equipe/notre-equipe';
import { BurgerMenuComponent, MenuItem } from '../../burger-menu/burger-menu';


@Component({
  selector: 'app-pole-paysage',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    FooterComponent,
    NotreEquipeComponent,
    BurgerMenuComponent,
    RouterLink
  ],
  templateUrl: './pole-paysage.html',
  styleUrls: ['./pole-paysage.css']
})
export class PolePaysage implements OnInit, OnDestroy {
  // Configuration du pôle
  poleTitle = 'Pôle paysage';
  poleSubtitle = 'Les expertises paysagères & patrimoniales';
  poleColor = '#4a7c59';

  currentSlide = 0;
  slideCount = 4;

  private autoSlideInterval: any;
  private readonly AUTO_SLIDE_DELAY = 4000;

  // Slider avant/après
  sliderPosition = 50;
  private isDraggingSlider = false;
  private sliderContainerEl: HTMLElement | null = null;
  private cachedRect: DOMRect | null = null; // cache la géométrie pendant le drag
  private rafId: number | null = null;
  private pendingEvent: MouseEvent | TouchEvent | null = null;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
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

  /**
   * Slider avant/après
   */
  onSliderStart(event: MouseEvent | TouchEvent): void {
    this.isDraggingSlider = true;
    this.sliderContainerEl = event.currentTarget as HTMLElement;
    // On lit la géométrie UNE SEULE FOIS au début du drag, pas à chaque mousemove
    this.cachedRect = this.sliderContainerEl.getBoundingClientRect();
    this.updateSliderPosition(event);
  }

  @HostListener('window:mousemove', ['$event'])
  @HostListener('window:touchmove', ['$event'])
  onWindowMove(event: MouseEvent | TouchEvent): void {
    if (!this.isDraggingSlider) return;

    this.pendingEvent = event;

    if (this.rafId !== null) return; // une frame est déjà planifiée

    this.rafId = requestAnimationFrame(() => {
      if (this.pendingEvent) {
        this.updateSliderPosition(this.pendingEvent);
      }
      this.rafId = null;
    });
  }

  @HostListener('window:mouseup')
  @HostListener('window:touchend')
  onWindowUp(): void {
    this.isDraggingSlider = false;
    this.cachedRect = null;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private updateSliderPosition(event: MouseEvent | TouchEvent): void {
    if (!this.cachedRect) return; // plus de lecture DOM ici, on utilise le cache
    const clientX = event instanceof MouseEvent
      ? event.clientX
      : (event.touches[0]?.clientX ?? event.changedTouches[0]?.clientX ?? 0);

    let position = ((clientX - this.cachedRect.left) / this.cachedRect.width) * 100;
    position = Math.max(0, Math.min(100, position));
    this.sliderPosition = position;
  }
}