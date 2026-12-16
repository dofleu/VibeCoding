import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { routes } from '../app.routes';
import { Actualites } from './actualites';

describe('Actualites', () => {
  let fixture: ComponentFixture<Actualites>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Actualites],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(Actualites);
    fixture.detectChanges();
  });

  it('renders the hero, six news cards, topics and Infotel link', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('#hero-title')?.textContent).toContain('Salon de la Data');
    expect(page.querySelectorAll('.news-card')).toHaveLength(6);
    expect(page.querySelectorAll('.topic-card')).toHaveLength(3);
    expect(page.querySelector('.infotel-banner a')?.getAttribute('href')).toBe(
      'https://www.infotel.com',
    );
  });

  it('links to existing pages and opens the featured article internally', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('.primary-navigation a[href="/agence"]')).toBeTruthy();
    expect(page.querySelector('.primary-navigation a[href="/oiaomcp"]')).toBeTruthy();
    expect(page.querySelector('.primary-navigation a[href="/academie"]')).toBeTruthy();
    expect(page.querySelector('.primary-navigation a[aria-current="page"]')?.textContent).toContain(
      'Actualités',
    );
    expect(page.querySelector('.news-card a[href="/actualites/ia-en-entreprise"]')).toBeTruthy();
    expect(page.querySelectorAll('.news-card a[target="_blank"][rel="noopener noreferrer"]')).toHaveLength(
      5,
    );
  });

  it('opens and closes the mobile navigation with Escape and restores focus', () => {
    const page = fixture.nativeElement as HTMLElement;
    const menuButton = page.querySelector<HTMLButtonElement>('.menu-toggle')!;

    menuButton.click();
    fixture.detectChanges();
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');

    page.querySelector('.news-page')?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    fixture.detectChanges();

    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(menuButton);
  });
});
