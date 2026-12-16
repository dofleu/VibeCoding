import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ContentCard {
  number: string;
  title: string;
  description: string;
  points?: string[];
}

@Component({
  selector: 'app-oiaomcp',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './oiaomcp.html',
  styleUrl: './oiaomcp.css',
})
export class Oiaomcp implements AfterViewInit, OnDestroy {
  protected menuOpen = false;

  readonly challenges: ContentCard[] = [
    {
      number: '01',
      title: 'POC dispersés',
      description: 'Des initiatives existent, mais elles restent souvent isolées, difficiles à prioriser et à mesurer.',
    },
    {
      number: '02',
      title: 'Maturité hétérogène',
      description: "Les équipes n'avancent pas toutes au même rythme sur l'IA, les agents, la data et les nouveaux réflexes.",
    },
    {
      number: '03',
      title: 'Backlogs saturés',
      description: 'Les équipes delivery doivent absorber plus de demandes sans perdre en qualité ni en clarté.',
    },
    {
      number: '04',
      title: 'Socle à sécuriser',
      description: 'Architecture, souveraineté, sécurité, supervision et garde-fous doivent être pensés dès le départ.',
    },
    {
      number: '05',
      title: 'Alignement manquant',
      description: 'Les métiers, la DSI, la data et les équipes produit doivent partager la même trajectoire.',
    },
    {
      number: '06',
      title: 'Temps qui file',
      description: "Sans cadre clair, les sujets IA restent au stade d'intentions, sans passage à l'échelle.",
    },
  ];

  readonly pillars: ContentCard[] = [
    {
      number: '01',
      title: 'Conseil & gouvernance IA',
      description:
        "Identifier la vision, prioriser les cas d'usage et définir une feuille de route lisible pour piloter l'IA avec méthode.",
      points: [
        'Scoring ROI et valeur métier',
        'Feuille de route IA agentic',
        'Architecture open source / souveraine',
        'Gouvernance et garde-fous',
      ],
    },
    {
      number: '02',
      title: "Construction de l'usine agentic",
      description:
        'Mettre en place le socle technique permettant de créer, orchestrer, superviser et faire évoluer des agents IA utiles.',
      points: [
        'LLM souverain et orchestration multi-agents',
        'Human-in-the-loop et règles de contrôle',
        'Monitoring, logs et supervision',
        'Connexion au SI et aux flux data',
      ],
    },
    {
      number: '03',
      title: 'Renfort delivery',
      description:
        "Accélérer la capacité d'exécution avec des équipes augmentées, des méthodes pratiques et un transfert de savoir-faire.",
      points: [
        'Développeur augmenté IA4DEV',
        'Formations IA for Business',
        'Appui produit, data, cloud et IA',
        'Montée en autonomie des équipes',
      ],
    },
  ];

  readonly steps = [
    {
      date: 'J+1',
      title: 'Init',
      description: 'Identifier et lancer des premiers agents utiles, visibles et faciles à prendre en main.',
    },
    {
      date: 'Mois 1',
      title: 'Scan',
      description: "Cartographier les usages, prioriser la valeur, cadrer l'architecture et décider au Gate 1.",
    },
    {
      date: 'Mois 2-4',
      title: 'Build',
      description: "Construire les agents, le socle d'orchestration, les garde-fous et les connexions SI.",
    },
    {
      date: 'Mois 5-6+',
      title: 'Run',
      description: 'Opérer, mesurer, améliorer et transférer la capacité aux équipes internes.',
    },
  ];

  readonly agents: ContentCard[] = [
    {
      number: '01',
      title: 'Scribe',
      description:
        "Cartographie et documente automatiquement le SI pour accélérer la compréhension de l’existant et alimenter la phase de SCAN.",
    },
    {
      number: '01',
      title: 'Phœnix',
      description:
        'Identifie et traite les premières dettes applicatives pour cibler rapidement les irritants, les zones à moderniser et les quick wins.',
    },
    {
      number: '02',
      title: 'Nomad',
      description:
        "Accélère et sécurise les projets de migration en analysant l'existant, en identifiant les dépendances et en préparant des trajectoires de transformation optimisées.",
    },
    {
      number: '03',
      title: 'Hermes',
      description:
        'Génère les scénarios de test pour accélérer la recette, tout en garantissant un contrôle humain sur chaque décision.',
    },
    {
      number: '03',
      title: 'Reg+',
      description:
        "Accélère l'analyse des textes réglementaires et l'extraction des obligations pour simplifier et sécuriser la mise en conformité.",
    },
    {
      number: '03',
      title: 'Caliopé',
      description: 'Optimise le cadrage et la priorisation du backlog pour fluidifier le travail des équipes agile.',
    },
  ];

  readonly teamRoles = [
    'Direction programme',
    'Direction Lab IA',
    'Architecte IA',
    'Architecte infra / sécurité',
    'Conseil & conduite du changement',
    'Tech Lead IA',
    'Senior IA secteur',
    'Développeurs IA',
    'Renfort delivery',
  ];

  private revealObserver?: IntersectionObserver;

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    for (const element of this.host.nativeElement.querySelectorAll<HTMLElement>('.reveal')) {
      element.classList.add('reveal-ready');
    }

    this.revealObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    for (const element of this.host.nativeElement.querySelectorAll<HTMLElement>('.reveal')) {
      this.revealObserver.observe(element);
    }
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

  protected toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  protected closeMenu(): void {
    this.menuOpen = false;
  }

  @HostListener('document:keydown.escape')
  protected closeMenuOnEscape(): void {
    this.closeMenu();
  }
}
