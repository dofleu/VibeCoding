import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';

import { routes } from '../app.routes';
import { Academie } from './academie';

describe('Academie', () => {
  let fixture: ComponentFixture<Academie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Academie],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(Academie);
    fixture.detectChanges();
  });

  it('renders the academy sections and both training catalogues', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('#hero-title')?.textContent).toContain('à l’IA pratiquée');
    expect(page.querySelectorAll('.principle-card')).toHaveLength(3);
    expect(page.querySelectorAll('.agile-course')).toHaveLength(6);
    expect(page.querySelectorAll('.ai-course')).toHaveLength(3);
    expect(page.querySelector('.hero__background')?.getAttribute('src')).toBe(
      'assets/academie/original/hero-photo.jpeg',
    );
    expect(page.querySelector('.certification-visual img')?.getAttribute('src')).toBe(
      'assets/academie/original/certification-photo.jpeg',
    );
    expect(page.querySelector('.hero__description')?.textContent).toContain(
      'comprendre, tester et intégrer l’IA',
    );
    expect(page.querySelector('.site-footer')).toBeTruthy();
  });

  it('links the two training types to their course sections and navigates to existing pages', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('.training-type-card a[href="/academie#parcours-ia"]')).toBeTruthy();
    expect(
      page.querySelector('.training-type-card a[href="/academie#agile-course-01"]'),
    ).toBeTruthy();
    expect(page.querySelector('.primary-navigation a[href="/agence"]')).toBeTruthy();
    expect(page.querySelector('.primary-navigation a[href="/oiaomcp"]')).toBeTruthy();
    expect(page.querySelector('.primary-navigation a[aria-current="page"]')?.textContent).toContain(
      'Académie',
    );
  });

  it('moves the Agile carousel to the first and fourth courses', () => {
    const page = fixture.nativeElement as HTMLElement;
    const courses = page.querySelectorAll<HTMLElement>('.agile-course');
    const firstScroll = vi.fn();
    const fourthScroll = vi.fn();
    courses[0].scrollIntoView = firstScroll;
    courses[3].scrollIntoView = fourthScroll;

    page.querySelector<HTMLButtonElement>('[aria-label="Afficher les premiers parcours Agile"]')!
      .click();
    page.querySelector<HTMLButtonElement>('[aria-label="Afficher les parcours Agile suivants"]')!
      .click();

    expect(firstScroll).toHaveBeenCalledWith({
      behavior: 'auto',
      block: 'nearest',
      inline: 'start',
    });
    expect(fourthScroll).toHaveBeenCalledWith({
      behavior: 'auto',
      block: 'nearest',
      inline: 'start',
    });
  });

  it('scrolls training type links to targets on the academy route', () => {
    const page = fixture.nativeElement as HTMLElement;
    const aiSection = page.querySelector<HTMLElement>('#parcours-ia')!;
    const firstAgileCourse = page.querySelector<HTMLElement>('#agile-course-01')!;
    const aiScroll = vi.fn();
    const agileScroll = vi.fn();
    aiSection.scrollIntoView = aiScroll;
    firstAgileCourse.scrollIntoView = agileScroll;

    page.querySelector<HTMLAnchorElement>('.training-type-card a[href="/academie#parcours-ia"]')!
      .click();
    page
      .querySelector<HTMLAnchorElement>('.training-type-card a[href="/academie#agile-course-01"]')!
      .click();

    expect(aiScroll).toHaveBeenCalledWith(expect.objectContaining({ block: 'start' }));
    expect(aiScroll).toHaveBeenCalledTimes(1);
    expect(agileScroll).toHaveBeenCalledWith(expect.objectContaining({ block: 'start' }));
  });

  it('opens and closes the mobile navigation with Escape and restores focus', () => {
    const page = fixture.nativeElement as HTMLElement;
    const menuButton = page.querySelector<HTMLButtonElement>('.menu-toggle')!;

    menuButton.click();
    fixture.detectChanges();
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');

    page.querySelector('.academy-page')?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    fixture.detectChanges();

    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(menuButton);
  });
});
