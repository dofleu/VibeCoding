import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

interface NewsArticle {
  number: string;
  category: string;
  title: string;
  excerpt: string;
  italic?: boolean;
  internalLink?: string;
}

interface NewsTopic {
  number: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-actualites',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './actualites.html',
  styleUrl: './actualites.css',
})
export class Actualites {
  @ViewChild('menuButton') private menuButton?: ElementRef<HTMLButtonElement>;

  protected menuOpen = false;

  readonly articles: NewsArticle[] = [
    {
      number: '01',
      category: 'Innovation & IA, parole d’expert, Presse',
      title: 'IA en entreprise : de la course aux modèles au pilotage de la valeur',
      excerpt:
        "Le groupe BPCE a créé son propre banc d'essai pour tester ses modèles d'IA sur des cas métiers concrets pour mesurer leur qualité, leurs coûts et leur fiabilité.",
      italic: true,
      internalLink: '/actualites/ia-en-entreprise',
    },
    {
      number: '02',
      category: 'Clients & projets',
      title:
        'L’IA dans les grands comptes : entre promesse stratégique et réalité opérationnelle',
      excerpt:
        'Cas d’usage, priorisation, sécurité, formation, mesure des gains et passage à l’échelle : le regard du terrain.',
    },
    {
      number: '03',
      category: 'IA & transformation',
      title:
        'L’IA opérationnelle, nouveau levier de performance pour les systèmes d’information',
      excerpt:
        'Pourquoi l’IA doit transformer les processus, les méthodes de travail et les organisations, et pas seulement ajouter de nouveaux outils.',
    },
    {
      number: '04',
      category: 'Agents IA',
      title: 'SCRIBE : la vérité est dans le code',
      excerpt:
        'Un agent de rétrodocumentation qui aide les équipes à comprendre l’existant, reconstruire la connaissance et préparer la transformation.',
    },
    {
      number: '05',
      category: 'Delivery augmenté',
      title: 'Forge logicielle IA : anticiper les nouveaux modèles de delivery',
      excerpt:
        'Assistants, agents et automatisation au service de nouveaux modèles de delivery, avec l’humain au centre du pilotage et de la validation.',
    },
    {
      number: '06',
      category: 'IA & data',
      title: 'Salon de la Data & de l’IA : ce que nos collaborateurs en retiennent',
      excerpt:
        'Agents, Data, passage du POC à la production, sécurité et gouvernance : les enseignements ramenés du terrain.',
    },
  ];

  readonly topics: NewsTopic[] = [
    {
      number: '01',
      title: 'IA & métiers',
      description: 'Usages, agents, compétences augmentées et nouvelles façons de travailler.',
    },
    {
      number: '02',
      title: 'Clients & projets',
      description:
        'Retours terrain, cas d’usage et transformations engagées avec les clients du Groupe.',
    },
    {
      number: '03',
      title: 'Transformation & Agile',
      description:
        'Product, Business Analysis, agilité, adoption et évolution des organisations.',
    },
  ];

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(restoreFocus = false): void {
    const wasOpen = this.menuOpen;
    this.menuOpen = false;
    if (restoreFocus && wasOpen) {
      this.menuButton?.nativeElement.focus();
    }
  }
}
