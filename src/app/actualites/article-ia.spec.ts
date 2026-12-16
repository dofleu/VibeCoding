import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ArticleIa } from './article-ia';

describe('ArticleIa', () => {
  let fixture: ComponentFixture<ArticleIa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticleIa],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ArticleIa);
    await fixture.whenStable();
  });

  it('renders the article, visual breaks, takeaways, and related stories', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('h1')?.textContent).toContain('pilotage de la valeur');
    expect(page.querySelectorAll('.article-column')).toHaveLength(6);
    expect(page.querySelectorAll('.takeaway-card')).toHaveLength(2);
    expect(page.querySelectorAll('.related-card')).toHaveLength(3);
    expect(page.querySelector('.article-banner img')?.getAttribute('src')).toContain(
      'article-julien-breton.png',
    );
  });

  it('provides local navigation and the source article link', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('.primary-navigation a[href="/actualites"]')).toBeTruthy();
    expect(page.querySelector('.primary-navigation a[href="/#careers"]')).toBeTruthy();
    expect(page.querySelector('.text-link')?.getAttribute('href')).toContain(
      'larevuedudigital.com',
    );
    expect(page.querySelector('.all-news-link')?.getAttribute('href')).toBe('/actualites');
  });

  it('opens and closes the mobile navigation with Escape and restores focus', () => {
    const page = fixture.nativeElement as HTMLElement;
    const menuButton = page.querySelector<HTMLButtonElement>('.menu-toggle')!;

    menuButton.click();
    fixture.detectChanges();
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');

    page.querySelector('.article-page')?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    fixture.detectChanges();

    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(menuButton);
  });
});
