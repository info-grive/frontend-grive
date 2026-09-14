import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

export interface MenuItem {
  label: string;
  link: string;
  active?: boolean;
}

@Component({
  selector: 'app-burger-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './burger-menu.html',
  styleUrls: ['./burger-menu.css']
})
export class BurgerMenuComponent {
  @Input() menuItems: MenuItem[] = [    
    { label: 'Accueil', link: '/accueil', active: false },
    { label: 'Notre équipe', link: '#notre-equipe', active: false },
    { label: 'Notre démarche', link: '#demarche', active: false },
    { label: 'Nos prestations', link: '#nos-prestations', active: false },
    { label: 'Nos références', link: '#references', active: false },
    { label: 'Contact', link: '#contact', active: false }
  ];

  @Output() menuItemClick = new EventEmitter<MenuItem>();

  isOpen = false;

  constructor(private router: Router) {} 

  toggleMenu(): void {
    this.isOpen = !this.isOpen;
  }

  closeMenu(): void {
    this.isOpen = false;
  }

  onMenuItemClick(item: MenuItem): void {
    console.log('Click sur:', item.label, 'Link:', item.link);
    console.log('URL actuelle:', this.router.url);
    
    if (item.link.startsWith('#')) {
      const id = item.link.substring(1);
      console.log('ID à scroller:', id);
      
      // Si on n'est pas sur la page d'accueil
      if (this.router.url !== '/accueil') {
        console.log('Navigation vers accueil...');
        this.router.navigate(['/accueil']).then(() => {
          setTimeout(() => {
            this.scrollToElement(id);
          }, 500);
        });
      } else {
        console.log('Déjà sur accueil, scroll direct');
        setTimeout(() => {
          this.scrollToElement(id);
        }, 100);
      }
    } else {
      // Navigation normale
      this.router.navigate([item.link]);
    }
    
    this.menuItemClick.emit(item);  
    this.closeMenu();
  }

  private scrollToElement(id: string): void {
    console.log('Tentative de scroll vers:', id);
    const element = document.getElementById(id);
    console.log('Element trouvé?', element);
    
    if (element) {
      console.log('Scrolling...');
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    } else {
      console.error(`Element avec id "${id}" NON TROUVÉ!`);
      // Afficher tous les IDs disponibles
      const allIds = Array.from(document.querySelectorAll('[id]')).map(el => el.id);
      console.log('IDs disponibles dans le DOM:', allIds);
    }
  }
}