import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BurgerMenuComponent, MenuItem } from '../burger-menu/burger-menu';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, BurgerMenuComponent],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent implements OnInit {
  menuItems: MenuItem[] = [];
  isMobile: boolean = false;
  isLaptop: boolean = false;
  logoimageUrl = 'Logo_Bicolore_vert_jaune.svg';



  constructor(private router: Router) {}

  ngOnInit(): void {
    this.checkScreenSize();
    this.updateMenuItems();

      document.documentElement.style.setProperty(
      '--logoimageUrl',
      `url("${this.logoimageUrl}")`
    );
  }

  @HostListener('window:resize')
  onResize(): void {
    this.checkScreenSize();
    this.updateMenuItems();
  }

  private checkScreenSize(): void {
    this.isMobile = window.innerWidth < 768; 
    this.isLaptop = window.innerWidth >= 768 ;
  }

  private updateMenuItems(): void {
    if (this.isMobile) {
      this.menuItems = [
        { label: 'Accueil', link: '#accueil', active: false },
        { label: 'Nos expertises', link: '#notre-equipe', active: false },
        { label: 'Notre démarche', link: '#notre-demarche', active: false },
        { label: 'Nos références', link: '#nos-ref', active: false },
        { label: 'Nos prestations', link: '#nos-prestations', active: false },
        { label: 'Nous contacter', link: '#contact', active: false }
      ];
    } else if (this.isLaptop) {
      this.menuItems = [
        { label: 'Accueil', link: '/accueil', active: false },
        { label: 'Nos expertises', link: '/notre-equipe', active: false },
        { label: 'Notre démarche', link: '/notre-demarche', active: false },
        { label: 'Nos références', link: '/nos-ref', active: false },
        { label: 'Nos prestations', link: '/nos-prestations', active: false },
        { label: 'Nous contacter', link: '/contact', active: false }
      ];
    }
  }

  onMenuItemClick(item: MenuItem): void {
    this.menuItems.forEach(menuItem => (menuItem.active = menuItem === item));
  }

  get navItems(): MenuItem[] {
    return this.menuItems.filter(item => !item.link.includes('contact'));
  }

  get contactItem(): MenuItem | undefined {
    return this.menuItems.find(item => item.link.includes('contact'));
  }
}