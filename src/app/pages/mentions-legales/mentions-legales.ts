import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-mentions-legales',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mentions-legales.html',
  styleUrls: ['./mentions-legales.css']
})
export class MentionsLegales {
  currentYear = new Date().getFullYear();
  
  // Informations de l'entreprise
  company = {
    name: 'Grive Environnement',
    legalForm: 'SAS', 
    capital: '200 000 €', 
    siret: '94846874900031', 
    rcs: 'RCS Créteil', 
    tva: 'FR14948468749', 
    address: '8 Rue des Marronniers',
    postalCode: '94240 ',
    city: 'L\'Haÿ-les-Roses (France)',
    country: 'France',
    email: 'contact@grive-environnement.fr',
    website: 'https://griveenvironnement.com/',
    owner: "",
  };

  // Informations hébergeur
  host = {
    name: 'OVH',
    address: '2 rue Kellermann',
    postalCode: '59100',
    city: 'Roubaix',
    country: 'France',
    phone: '1007'
  };

  // Informations du concepteur
  developer = {
    name: 'Adrien KAHN',
    role: 'Développeur Web & Concepteur Digital',
    copyright: `© ${new Date().getFullYear()} Adrien KAHN`
  };

  // 📊 NOUVELLES DONNÉES COLLECTÉES
  dataCollection = {
    technical: [
      'Navigateur et version',
      'Système d\'exploitation',
      'Type d\'appareil (desktop/mobile/tablette)',
      'Résolution d\'écran et viewport',
      'Profondeur de couleur et pixel ratio',
      'Fuseau horaire',
      'Langue du navigateur',
      'État de connexion (en ligne/hors ligne)',
      'Type de connexion réseau',
      'Nombre de cœurs du processeur',
      'Mémoire de l\'appareil (si disponible)'
    ],
    behavioral: [
      'Pages visitées et parcours de navigation',
      'Temps passé sur chaque page',
      'Profondeur de scroll (pourcentage de page vue)',
      'Clics et éléments cliqués',
      'Mouvements de souris et interactions',
      'Saisies au clavier (sans enregistrer le contenu)',
      'Soumissions de formulaires',
      'Erreurs JavaScript rencontrées'
    ],
    performance: [
      'Temps de chargement des pages',
      'Temps de rendu du DOM',
      'First Paint et First Contentful Paint',
      'Largest Contentful Paint (LCP)',
      'Cumulative Layout Shift (CLS)',
      'Time to Interactive (TTI)',
      'Métriques de performance réseau'
    ],
    marketing: [
      'Source de trafic (Google, Facebook, direct, etc.)',
      'Paramètres UTM (campaign, source, medium, term, content)',
      'URL de référence (site d\'origine)',
      'Page d\'entrée sur le site',
      'Domaine référent'
    ],
    location: [
      'Pays (détecté via adresse IP)',
      'Ville approximative (via IP)',
      'Région',
      'Fuseau horaire',
      'Coordonnées GPS (uniquement si autorisation explicite)'
    ],
    session: [
      'Identifiant de session anonyme',
      'Heure de début de session',
      'Durée totale de la visite',
      'Nombre de visites',
      'Date de première visite',
      'Date de dernière visite'
    ]
  };

  // 🎯 Finalités du traitement
  purposes = [
    {
      title: 'Amélioration de l\'expérience utilisateur',
      description: 'Comprendre comment les visiteurs utilisent le site pour améliorer son ergonomie et sa navigation'
    },
    {
      title: 'Optimisation des performances',
      description: 'Identifier et corriger les problèmes de vitesse de chargement et de performance technique'
    },
    {
      title: 'Analyse marketing',
      description: 'Mesurer l\'efficacité des campagnes publicitaires et comprendre les sources de trafic'
    },
    {
      title: 'Statistiques d\'utilisation',
      description: 'Générer des statistiques anonymes sur la fréquentation et l\'utilisation du site'
    },
    {
      title: 'Détection d\'erreurs',
      description: 'Identifier les erreurs techniques pour maintenir un site fonctionnel'
    }
  ];

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}