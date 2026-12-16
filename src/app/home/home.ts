import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

interface PageCard {
  title: string;
  description: string;
  number?: string;
}

interface ImageCard extends PageCard {
  icon: string;
}

interface ClientLogo {
  name: string;
  src: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit, OnDestroy {
  protected menuOpen = false;
  protected logosPaused = false;

  readonly highlights: PageCard[] = [
    {
      title: 'Concevoir & construire',
      description:
        'Chaque solution est pensée pour être comprise, maîtrisée et adoptée par les équipes, pas seulement présentée en comité.',
    },
    {
      title: 'Cadrer & prioriser',
      description:
        'Nous relions stratégie, expérience utilisateur, data et technologie pour passer rapidement de l’intention au résultat opérationnel.',
    },
  ];

  readonly approach: PageCard[] = [
    {
      number: '01',
      title: 'Identifier les bons cas d’usage',
      description:
        'On part des besoins métier, des irritants réels et des priorités de l’organisation pour concentrer l’effort là où il sera utile.',
    },
    {
      number: '02',
      title: 'Prototyper sans perdre le cadre',
      description:
        'On teste vite, avec le bon niveau d’exigence, pour valider l’usage, le rôle de l’IA et ses garde-fous avant de l’industrialiser.',
    },
    {
      number: '03',
      title: 'Industrialiser le bon socle',
      description:
        'Data, cloud, interfaces, sécurité et gouvernance sont alignés pour rendre la solution robuste, fiable et exploitable dans le temps.',
    },
    {
      number: '04',
      title: 'Faire adopter et transmettre',
      description:
        'On accompagne les équipes dans la prise en main, les nouveaux réflexes et la montée en autonomie pour ancrer les usages.',
    },
  ];

  readonly clients: ClientLogo[] = [
    { name: 'Arkéa', src: 'assets/oiaomcp/home/logo-arkea.png' },
    { name: 'BNP Paribas', src: 'assets/oiaomcp/home/logo-bnp-paribas.png' },
    { name: 'Enedis', src: 'assets/oiaomcp/home/logo-enedis.png' },
    { name: 'Banque de France', src: 'assets/oiaomcp/home/logo-banque-de-france.png' },
    { name: 'Groupe BPCE', src: 'assets/oiaomcp/home/logo-bpce.png' },
    { name: 'Air France', src: 'assets/oiaomcp/home/logo-air-france.png' },
    { name: 'AMF', src: 'assets/oiaomcp/home/logo-amf.png' },
    { name: 'Stellantis', src: 'assets/oiaomcp/home/logo-stellantis.png' },
  ];

  readonly careerBenefits: ImageCard[] = [
    {
      title: 'Des missions à impact visible',
      description: '',
      icon: 'assets/oiaomcp/home/icon-impact.svg',
    },
    {
      title: 'Une culture d’apprentissage continu',
      description: '',
      icon: 'assets/oiaomcp/home/icon-learning.svg',
    },
    {
      title: 'Un collectif exigeant et bienveillant',
      description: '',
      icon: 'assets/oiaomcp/home/icon-team.svg',
    },
  ];

  readonly academySteps: PageCard[] = [
    {
      title: 'Des ateliers orientés usages',
      description: 'Des formats courts, concrets, centrés sur les situations réelles de travail.',
    },
    {
      title: 'Des réflexes IA durables',
      description: 'Prompting, agents, automatisation, dans un esprit de maîtrise.',
    },
    {
      title: 'Un cadre responsable',
      description: 'Sécurité, éthique, gouvernance et adoption sont intégrées dès le départ.',
    },
  ];

  readonly academyPrograms: PageCard[] = [
    {
      title: 'Parcours IA',
      description: 'GenAI, agents, cas métier, éthique, gouvernance et passage à l’échelle.',
    },
    {
      title: 'Parcours Agile',
      description: 'Agile, design thinking, product management et facilitation de l’adoption.',
    },
  ];

  readonly contactCards: ImageCard[] = [
    {
      title: 'Réponse rapide',
      description: 'Prise de contact sous 24h ouvrées',
      icon: 'assets/oiaomcp/home/icon-lightbulb.svg',
    },
    {
      title: 'Premier échange cadré',
      description: 'Diagnostic express de vos priorités',
      icon: 'assets/oiaomcp/home/icon-layers.svg',
    },
    {
      title: 'IA, data, digital & auto',
      description: 'Expertise technologique de pointe',
      icon: 'assets/oiaomcp/home/icon-sparkles.svg',
    },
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

    const revealElements = this.host.nativeElement.querySelectorAll<HTMLElement>('.reveal');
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

    for (const element of revealElements) {
      element.classList.add('reveal-ready');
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

  protected toggleLogos(): void {
    this.logosPaused = !this.logosPaused;
  }

  @HostListener('document:keydown.escape')
  protected closeMenuOnEscape(): void {
    this.closeMenu();
  }
}
