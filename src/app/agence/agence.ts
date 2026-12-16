import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Expertise {
  number: string;
  title: string;
  description: string;
}

interface KeyFigure {
  icon: string;
  value: string;
  label: string;
  description: string;
}

@Component({
  selector: 'app-agence',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './agence.html',
  styleUrl: './agence.css',
})
export class Agence {
  @ViewChild('menuButton') private menuButton?: ElementRef<HTMLButtonElement>;

  protected menuOpen = false;

  readonly expertises: Expertise[] = [
    {
      number: '01',
      title: 'Product & Design',
      description: 'Concevoir les nouveaux produits, services, parcours et expériences augmentées.',
    },
    {
      number: '02',
      title: 'Business Analysis',
      description:
        'Comprendre les métiers, les processus et les besoins pour relier la transformation à la réalité du terrain.',
    },
    {
      number: '03',
      title: 'Agile & Delivery',
      description: 'Expérimenter, apprendre, itérer et transformer progressivement avec les équipes.',
    },
    {
      number: '04',
      title: 'Change & Adoption',
      description:
        'Embarquer les collaborateurs, faire évoluer les pratiques et ancrer les nouveaux usages dans la durée.',
    },
  ];

  readonly values = [
    'People first',
    'Curiosité',
    'Créativité',
    'Collectif',
    'Pragmatisme',
  ];

  readonly keyFigures: KeyFigure[] = [
    {
      icon: 'revenue-icon.svg',
      value: '10 M€',
      label: "Chiffre d'affaires 2025",
      description: "Une activité solide portée par des missions de conseil et d'innovation.",
    },
    {
      icon: 'consultant-icon.svg',
      value: '80',
      label: 'Consultants',
      description: 'Des profils conseil, design, data, IA et technologie.',
    },
    {
      icon: 'cities-icon.svg',
      value: '4 villes',
      label: 'Présence nationale',
      description: 'Paris, Toulouse, Nantes et Brest.',
    },
    {
      icon: 'augmented-icon.svg',
      value: '100 %',
      label: 'Consultants augmentés',
      description: "Des équipes formées aux nouveaux usages de l'IA.",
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
