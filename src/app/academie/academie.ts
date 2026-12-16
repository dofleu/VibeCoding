import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';

interface AcademyPrinciple {
  number: string;
  title: string;
  description: string;
}

interface TrainingCourse {
  number: string;
  title: string;
  description: string;
  duration: string;
  audience: string;
  prerequisites: string;
}

interface AgileCourse {
  number: string;
  title: string;
  details: string;
  description: string;
  topics: string[];
}

@Component({
  selector: 'app-academie',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './academie.html',
  styleUrl: './academie.css',
})
export class Academie implements AfterViewInit, OnDestroy {
  @ViewChild('menuButton') private menuButton?: ElementRef<HTMLButtonElement>;
  @ViewChild('aiSection', { read: ElementRef })
  private aiSection?: ElementRef<HTMLElement>;
  @ViewChildren('agileCard', { read: ElementRef })
  private agileCards?: QueryList<ElementRef<HTMLElement>>;

  protected menuOpen = false;

  private revealObserver?: IntersectionObserver;

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  readonly principles: AcademyPrinciple[] = [
    {
      number: '01',
      title: 'Pensée avec le terrain',
      description:
        'Nos formations partent des usages réels : métiers, équipes, contraintes et objectifs. Chaque format répond à des besoins concrets, avec une approche claire et directement applicable.',
    },
    {
      number: '02',
      title: 'Testée avant diffusion',
      description:
        "Chaque formation est relue, testée et ajustée avant d'être déployée. Les contenus évoluent avec les outils, les usages et les retours du terrain.",
    },
    {
      number: '03',
      title: 'Flexible et certifiée',
      description:
        "Certifiée Qualiopi, l'Académie OAIO propose des formats sur mesure, en présentiel ou à distance, adaptés aux objectifs, aux métiers et au niveau de maturité de chaque organisation.",
    },
  ];

  readonly aiCourses: TrainingCourse[] = [
    {
      number: '01',
      title: "Acculturation à l'IA",
      description:
        "Usages professionnels de l'IA générative : comprendre l'IA, sécuriser ses usages, maîtriser le prompt et repartir avec un plan d'action concret.",
      duration: '1 jour',
      audience: 'Tous collaborateurs',
      prerequisites: 'Aucun',
    },
    {
      number: '02',
      title: 'Développeur Augmenté',
      description:
        'Piloter un agent IA sur un développement complet avec Claude Code, puis fiabiliser, tester et qualifier ses usages (CI/CD, MCP, RAG, AI Act).',
      duration: '2 jours',
      audience: 'Développeurs',
      prerequisites: 'Compétences en développement',
    },
    {
      number: '03',
      title: 'Business Analyst Augmenté',
      description:
        "Vivre le cycle projet augmenté par l'IA, du recueil du besoin à la mise en production, et préparer le métier de BA de demain.",
      duration: '2 jours',
      audience: 'Business Analysts',
      prerequisites: 'Aucun',
    },
  ];

  readonly agileCourses: AgileCourse[] = [
    {
      number: '01',
      title: "Initiation à l'agilité",
      details: '1 jour · Tout public · Aucun prérequis',
      description:
        "Comprendre le pourquoi d'une transformation agile et les différences avec un mode de production traditionnel.",
      topics: [
        "État d'esprit, valeurs et principes agiles, par ateliers",
        'Mode projet versus mode produit',
        'Scrum, Kanban, Scrumban (ex : Jira)',
        'Scrum dans SAFe, ART, Scrum de Scrum',
        'Faciliter le PI Planning et les itérations',
        'Rendre les équipes performantes',
        'Gestion des risques, DevOps, Release on Demand',
      ],
    },
    {
      number: '02',
      title: 'PSM 1 : Professional Scrum Master',
      details: '2 jours · Certification PSM I (Scrum.org)',
      description:
        'Maîtriser Scrum, faciliter les cérémonies et mettre en œuvre les artefacts. Public : Scrum Master, chefs de projet.',
      topics: [
        'Rôles, artefacts et événements Scrum',
        'Posture du Scrum Master, rétrospective',
        'Story Mapping, user stories, BDD, estimations',
        'Coût de certification inclus, examen blanc',
      ],
    },
    {
      number: '03',
      title: 'PSPO 1 : Professional Scrum Product Owner',
      details: '2 jours · Certification PSPO I (Scrum.org)',
      description:
        'Piloter un produit par la valeur : vision, parties prenantes, planification. Public : PO, PM, chefs et directeurs de projet.',
      topics: [
        'Posture du Product Owner, gestion du Backlog',
        'Lean Startup, MVP, Empathy Map, Lean Canvas',
        'Business value et priorisation',
        'Coût de certification inclus, examen blanc',
      ],
    },
    {
      number: '04',
      title: 'Leading SAFe + IA (IA-SA)',
      details: '2 jours · Certification SAFe 6.0 Agilist',
      description:
        'Devenir un leader Lean-Agile capable de conduire la transformation de son entreprise. Public : managers, directeurs.',
      topics: [
        'Lean-Agile Mindset, 7 Core Competencies',
        'PI Planning, Agile Release Train, DevOps',
        'Design Thinking, Portfolio Management',
        "L'IA au service de l'agilité et du leader",
      ],
    },
    {
      number: '05',
      title: 'SAFe PO/PM + IA (IA-POPM)',
      details: '2 jours · Certification SAFe 6.0 POPM',
      description:
        "Maximiser la création de valeur au sein d'un ART et exécuter un Program Increment. Public : PO, PM, directeurs de programme.",
      topics: [
        'Vision, roadmap, features, Program Backlog',
        'Préparer et exécuter un PI Planning',
        'User stories, itérations, Kanban',
        "L'IA dans son rôle de PO ou de PM",
      ],
    },
    {
      number: '06',
      title: 'SAFe Scrum Master (SSM)',
      details: '2 jours · Certification SAFe 6.0 SSM',
      description:
        'Être efficace comme Scrum Master en organisation SAFe : servant leader, facilitateur et coach. Public : SM, chefs de projet, Lead Tech, coachs.',
      topics: [
        'Scrum dans SAFe, ART, Scrum de Scrum',
        'Faciliter le PI Planning et les itérations',
        'Rendre les équipes performantes',
        'Gestion des risques, DevOps, Release on Demand',
      ],
    },
  ];

  ngAfterViewInit(): void {
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const revealElements = this.host.nativeElement.querySelectorAll<HTMLElement>('.reveal');
    for (const element of revealElements) {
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

    for (const element of revealElements) {
      this.revealObserver.observe(element);
    }
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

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

  scrollToAgileCourse(index: number): void {
    this.agileCards?.get(index)?.nativeElement.scrollIntoView({
      behavior: 'auto',
      block: 'nearest',
      inline: 'start',
    });
  }

  scrollToAgileFromTypes(event: MouseEvent): void {
    this.scrollToAnchor(event, 'agile-course-01', this.agileCards?.get(0));
  }

  scrollToAiFromTypes(event: MouseEvent): void {
    this.scrollToAnchor(event, 'parcours-ia', this.aiSection);
  }

  courseContactLink(title: string): string {
    const subject = encodeURIComponent(`Informations sur la formation ${title}`);
    return `mailto:contact@oaio.com?subject=${subject}`;
  }

  private scrollToAnchor(
    event: MouseEvent,
    fragment: string,
    target: ElementRef<HTMLElement> | undefined,
  ): void {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    if (!target) {
      throw new Error(`Academy training target "${fragment}" was not found.`);
    }

    window.history.pushState(null, '', `/academie#${fragment}`);
    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    target.nativeElement.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}
