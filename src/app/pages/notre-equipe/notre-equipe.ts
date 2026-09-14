import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BurgerMenuComponent } from '../../burger-menu/burger-menu';
import { Router } from '@angular/router';


interface Pole {
  id: string;
  title: string;
  description: string;
  route: string;
  color: string;
  image: string;
}

@Component({
  selector: 'app-notre-equipe',
  standalone: true,
  imports: [
    CommonModule,
    BurgerMenuComponent,
    RouterLink
  ],
  templateUrl: './notre-equipe.html',
  styleUrls: ['./notre-equipe.css']
})
export class NotreEquipeComponent implements OnInit, OnDestroy {
  poles: Pole[] = [
    {
      id: 'naturaliste',
      title: 'Expertise naturaliste',
      description: 'Les experts naturalistes mobilisent des spécialistes de l\'écologie pour réaliser des diagnostics précis de biodiversité et guider les mesures de préservation.',
      route: '/pole-naturaliste',
      color: '#4a7c59',
      image: 'Mésange charbonnière.webp'
    },
    {
      id: 'physique',
      title: 'Expertise milieu physique & agronomique',
      description: 'Les experts en milieu physique analysent les sols, l\'hydrologie, la géologie et la topographie afin de sécuriser les implantations et optimiser leur intégration.',
      route: '/pole-physique',
      color: '#5b7c99',
      image: '/DC3A2322-Panorama.webp'
    },
    {
      id: 'SIG',
      title: 'Expertise cartographique',
      description: 'Les experts en cartographie accompagnent chaque projet, de la collecte sur le terrain à la restitution cartographique. Des outils sur mesure au service de chaque étude.',
      route: '/pole-SIG',
      color: '#c9960c',
      image: 'Entête.webp'
    },
    {
      id: 'paysage',
      title: 'Expertise paysagère & patrimoniale',
      description: 'Les expertises paysage et patrimoine veillent à l\'insertion paysagère des projets et à la préservation de l\'identité des lieux.',
      route: '/pole-paysage',
      color: '#8b7355',
      image: 'DC4A0297.webp'
    },
    {
      id: 'humain',
      title: 'Expertise socio-économique',
      description: 'Les expertises humaines prennent en compte les dynamiques sociales et économiques pour construire des projets acceptés localement.',
      route: '/pole-humain',
      color: '#b8794f',
      image: '/2A6A4116.webp'
    }
  ];

  // Nombre de slides dans le carousel (nombre d'images, pas de pôles)
  slideCount = 4;
  currentSlide = 0;

  private autoSlideInterval: any;
  private readonly AUTO_SLIDE_DELAY = 4000; // 4 secondes, ajustez à votre goût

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

  // Réinitialise le timer quand l'utilisateur interagit manuellement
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
}