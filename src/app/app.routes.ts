import { Routes } from '@angular/router';
import { NotreEquipeComponent } from './pages/notre-equipe/notre-equipe';
import { HomeComponent } from './home/home';
import { PoleNaturaliste } from './pages/pole-naturaliste/pole-naturaliste';
import { PoleHumain } from './pages/pole-humain/pole-humain';
import { PoleSIG } from './pages/pole-SIG/pole-SIG';
import { PolePaysage } from './pages/pole-paysage/pole-paysage';
import { PolePhysique } from './pages/pole-physique/pole-physique';
import { MentionsLegales } from './pages/mentions-legales/mentions-legales'; 
import { NotreDemarche } from './pages/notre-demarche/notre-demarche';
import { NosReferences } from './pages/nos-ref/nos-ref';
import { Contact } from './pages/contact/contact';
import { NosPrestations } from './pages/nos-prestations/nos-prestations';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'accueil', redirectTo: '', pathMatch: 'full' }, 
  { path: 'pole-naturaliste', component: PoleNaturaliste }, 
  { path: 'pole-humain', component: PoleHumain }, 
  { path: 'pole-SIG', component: PoleSIG }, 
  { path: 'pole-paysage', component: PolePaysage }, 
  { path: 'pole-physique', component: PolePhysique }, 
  { path: 'notre-equipe', component: NotreEquipeComponent },
  { path: 'mentions-legales', component: MentionsLegales },
  { path: 'contact', component: Contact },
  { path: 'notre-demarche', component: NotreDemarche },
  { path: 'nos-prestations', component: NosPrestations },
  { path: 'nos-ref', component: NosReferences },
  { path: 'contact', component: Contact }, 
  { path: '**', redirectTo: '' } 
];