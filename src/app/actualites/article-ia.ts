import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ArticleColumn {
  eyebrow?: string;
  subheading?: string;
  paragraphs: string[];
  subparagraphs?: string[];
  emphasis?: string;
}

interface ArticleRow {
  left: ArticleColumn;
  right: ArticleColumn;
}

interface RelatedArticle {
  category: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

interface ArticleTakeaway {
  category: string;
  title: string;
  paragraphs: string[];
  linkText: string;
}

@Component({
  selector: 'app-article-ia',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './article-ia.html',
  styleUrl: './article-ia.css',
})
export class ArticleIa implements AfterViewInit, OnDestroy {
  @ViewChild('menuButton') private menuButton?: ElementRef<HTMLButtonElement>;

  protected menuOpen = false;

  readonly rows: ArticleRow[] = [
    {
      left: {
        paragraphs: [
          'Le groupe BPCE a construit son propre banc d’essai pour comparer les modèles d’IA sur des tâches issues de ses projets métiers. Présentée par Alain Clapaud dans La Revue du Digital, cette démarche pose une question à toutes les entreprises qui déploient l’IA : comment évaluer la qualité d’un résultat, son coût réel et sa fiabilité dans le temps ? Décryptage de Julien Breton, Responsable Innovation région Sud.',
          'Infotel accompagne le groupe BPCE depuis plusieurs années sur de nombreux sujets de transformation, et désormais sur les enjeux liés à l’intelligence artificielle.',
          'En mettant plusieurs modèles d’IA à la disposition de ses équipes, BPCE a vu émerger un besoin concret : pouvoir les comparer sur ses propres usages bancaires. L’article d’Alain Clapaud consacré au benchmarking des modèles d’IA chez BPCE apporte un éclairage particulièrement pertinent sur les conditions d’une adoption maîtrisée de ces technologies.',
          'Au-delà de la comparaison entre modèles, il pose une question fondamentale : comment s’assurer qu’un système d’IA répond réellement aux besoins du métier, à un coût acceptable et avec une qualité durable ?',
          'Cette démarche fait écho à une conviction que nous portons chez Infotel : la valeur de l’IA ne se décrète pas à partir d’un classement public ou d’une démonstration convaincante. Elle se mesure, se compare et se réévalue.',
        ],
      },
      right: {
        eyebrow: 'L’évaluation doit précéder le choix de la solution !',
        paragraphs: [
          'L’arrivée de ChatGPT auprès du grand public, en novembre 2022, a profondément changé la visibilité et l’accessibilité de l’IA conversationnelle. Une interface unique permettait désormais d’aborder une grande diversité de tâches : extraction d’entités nommées, classification, synthèse, traduction ou génération de contenu.',
          'L’engouement était légitime. Cette polyvalence ouvrait de nouvelles perspectives et rendait l’expérimentation accessible bien au-delà des équipes spécialisées. Mais elle pouvait aussi donner l’impression qu’une réponse satisfaisante à quelques exemples suffisait à démontrer la pertinence d’une solution.',
          'Or, la facilité d’utilisation ne doit pas faire oublier les fondamentaux de la démarche scientifique. Les méthodologies de la data science se sont construites autour de principes qui restent pleinement applicables : définir le problème, constituer des données représentatives, choisir les mesures d’évaluation pertinentes et établir les critères de réussite avant de sélectionner et d’optimiser une implémentation.',
        ],
      },
    },
    {
      left: {
        eyebrow:
          'Ce n’est pas l’IA générative qui échappe à ce cadre, mais certaines pratiques d’adoption qui peuvent s’en affranchir trop rapidement.',
        paragraphs: [
          'Le travail présenté par BPCE illustre précisément l’importance de cette rigueur. Les équipes partent des projets métiers, identifient les compétences attendues, les décomposent en tâches mesurables, puis construisent les jeux de données et les indicateurs nécessaires à leur évaluation. Le benchmark ne cherche donc pas à désigner un meilleur modèle dans l’absolu, mais à identifier les configurations adaptées à des besoins concrets.',
          'L’exemple de la transcription d’un montant bancaire est révélateur. Deux modèles peuvent obtenir le même taux d’erreur tout en produisant des conséquences très différentes : une erreur de formulation et une erreur sur le montant d’un virement ne présentent pas le même risque. La mesure d’évaluation doit donc refléter ce qui compte réellement pour le métier, et pas uniquement ce qui est simple à mesurer.',
          'Au sein du Lab IA Infotel, nous dirigeons nos recherches à travers des protocoles expérimentaux. Nous cherchons à déterminer non seulement si une approche fonctionne, mais aussi dans quelles conditions, avec quelles limites et face à quelles alternatives. La démarche de BPCE rappelle combien ce travail de cadrage, de labellisation et de comparaison constitue un investissement structurant.',
        ],
      },
      right: {
        eyebrow: 'L’évaluation n’est pas une validation ajoutée en fin de projet : elle doit orienter sa conception.',
        paragraphs: [
          'Le deuxième enseignement concerne la proportionnalité des solutions mises en œuvre. La capacité d’un LLM à traiter une tâche ne signifie pas qu’il représente systématiquement la meilleure manière de la résoudre.',
        ],
        subheading: 'La frugalité consiste à mobiliser les bons moyens, pas les plus grands',
        subparagraphs: [
          'La question économique doit notamment être abordée avec recul. Les prix des modèles ne suivent pas une trajectoire uniforme : l’AI Index 2025 de Stanford documente une forte baisse des prix d’inférence à niveau de performance comparable sur la période étudiée. Pour autant, la viabilité d’une application ne peut pas reposer uniquement sur un tarif au token observé au moment de son lancement.',
          'Le coût réel dépend de toute la chaîne : volume de requêtes, longueur des contextes, nombre d’appels, reprises après erreur et interventions humaines nécessaires. Une architecture acceptable à petite échelle peut ainsi devenir difficile à rentabiliser lorsque les usages se généralisent.',
          'Le cas présenté par BPCE l’illustre très concrètement : un modèle moins cher au token peut finalement coûter davantage par requête lorsque sa configuration nécessite plus d’exemples.',
        ],
      },
    },
    {
      left: {
        paragraphs: [
          'L’unité pertinente de comparaison n’est donc pas le modèle isolé, mais le système complet et le résultat qu’il permet d’obtenir.',
          'Cette réflexion rejoint la question environnementale. Réduire les traitements inutiles et dimensionner les moyens au besoin réel constituent des leviers de sobriété.',
          'Chez Infotel, ce pragmatisme guide nos prestations et nos travaux d’innovation. Notre Lab Innovation ne considère pas les LLM comme une réponse par défaut : nous confrontons les approches génératives aux méthodes spécialisées et aux techniques éprouvées du domaine.',
          'Dans la transcodification de COBOL vers Java, nous mobilisons ainsi les acquis du génie logiciel, notamment l’analyse de programmes. L’IA générative peut compléter ces mécanismes sans remplacer systématiquement les approches qui apportent déterminisme et vérifiabilité.',
          'De même, en traitement automatique du langage naturel, nous utilisons des méthodes dédiées à l’extraction d’informations qui ne nécessitent pas nécessairement de GPU. Selon les tâches et les données, ces approches peuvent offrir un meilleur compromis entre précision, coût et simplicité d’exploitation.',
        ],
      },
      right: {
        eyebrow: 'L’évaluation n’est pas une validation ajoutée en fin de projet : elle doit orienter sa conception.',
        paragraphs: [
          'Il ne s’agit pas d’opposer les technologies, mais de les assembler avec discernement.',
          'Cette exigence permet de construire des systèmes durables, dont la pertinence ne dépend pas uniquement de conditions tarifaires favorables ou de l’attrait du dernier modèle disponible.',
          'Le troisième enseignement de la démarche de BPCE concerne le maintien de la valeur dans le temps. Une évaluation initiale ne suffit pas : les modèles évoluent, les configurations changent et les usages se transforment. Les tests périodiques et les comparaisons à l’arrivée de nouveaux modèles permettent de réexaminer les décisions et de détecter d’éventuelles régressions.',
          'Chez Infotel, nous développons et déployons Arcus, une AI Gateway destinée à centraliser les flux IA autour de trois axes : FinOps, sécurité et conformité.',
          'La démarche de BPCE éclaire particulièrement la dimension FinOps, tout en allant au-delà de la seule maîtrise budgétaire. L’enjeu est de rapprocher les ressources consommées de la qualité obtenue et de la valeur produite. Une AI Gateway, associée aux bons outils d’analyse et d’évaluation, peut constituer un socle pour industrialiser ce pilotage.',
        ],
        emphasis: 'La bonne solution peut être générative, spécialisée ou hybride : elle doit surtout être justifiée par les résultats.',
      },
    },
  ];

  readonly takeaways: ArticleTakeaway[] = [
    {
      category: 'L’inter-mission autrement',
      title: 'Passer du coût des tokens au coût du résultat utile',
      paragraphs: [
        'La centralisation des appels permet de consolider les consommations par application, projet ou périmètre métier. Mais un tableau de bord de dépenses ne suffit pas à mesurer l’efficacité.',
        'En reliant ces consommations aux indicateurs de qualité, l’entreprise peut suivre des mesures plus pertinentes : coût d’un document correctement traité, d’une information validée ou d’une demande effectivement résolue. Un modèle moins cher mais nécessitant davantage de corrections peut alors se révéler moins intéressant qu’une alternative plus coûteuse à l’appel.',
      ],
      linkText: 'Consulter.com',
    },
    {
      category: 'Un engagement au quotidien',
      title: 'La performance n’a de sens que rapportée à la valeur',
      paragraphs: [
        'La démarche de BPCE montre que la maturité en IA ne se mesure pas au nombre de modèles disponibles, mais à la capacité de choisir, d’expliquer et de réévaluer leur utilisation.',
        'Pour Infotel, cette maturité repose sur trois exigences complémentaires : expérimenter avec rigueur, concevoir avec pragmatisme et piloter dans la durée. L’évaluation éclaire les décisions tandis que la frugalité guide l’architecture.',
        'L’enjeu n’est pas de déployer le modèle le plus puissant partout, mais de mobiliser la bonne capacité, au bon endroit, avec une valeur démontrable et durable.',
      ],
      linkText: 'Consulter.com',
    },
  ];

  readonly relatedArticles: RelatedArticle[] = [
    {
      category: 'Clients & projets',
      title: 'Transformation du SI par l’IA :',
      subtitle: 'Une nouvelle étape clé pour nos équipes brestoises',
      description:
        'Depuis plusieurs années, nos équipes accompagnent un acteur majeur du secteur bancaire sur un programme structurant de modernisation de son système d’information.',
      image: 'assets/actualites/related-si-transformation.png',
      imageAlt: 'Bâtiments et équipe de transformation numérique',
    },
    {
      category: 'Filiales',
      title: 'French Automotives Days',
      subtitle:
        'Au French Automotives Days 2026 en Inde, Infotel au cœur du dialogue entre innovation française et industrie automobile indienne',
      description:
        'Fin novembre, Infotel a participé aux French Automotive Days 2026, organisés à Chennai, en Inde. Un rendez-vous dédié aux échanges entre les acteurs français et indiens de l’industrie automobile.',
      image: 'assets/actualites/related-automotive-days.png',
      imageAlt: 'Scène industrielle automobile',
    },
    {
      category: 'Cybersécurité',
      title: 'Cybersécurité',
      subtitle:
        '« La cybersécurité ne consiste plus seulement à protéger les données, mais aussi à garantir leur confiance dans le temps »',
      description:
        'À l’occasion des Assises de la cybersécurité en Principauté de Monaco, Fabrice Verdier, Directeur d’Infotel Monaco SAM, revient sur les enjeux de confiance numérique et de préservation du patrimoine documentaire des organisations.',
      image: 'assets/actualites/related-cybersecurity.png',
      imageAlt: 'Illustration de cybersécurité',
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

    const elements = this.host.nativeElement.querySelectorAll<HTMLElement>('.reveal');
    for (const element of elements) {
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

    for (const element of elements) {
      this.revealObserver.observe(element);
    }
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

  protected toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  protected closeMenu(restoreFocus = false): void {
    const wasOpen = this.menuOpen;
    this.menuOpen = false;
    if (restoreFocus && wasOpen) {
      this.menuButton?.nativeElement.focus();
    }
  }

  @HostListener('document:keydown.escape')
  protected closeMenuOnEscape(): void {
    this.closeMenu(true);
  }
}
