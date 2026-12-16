import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { routes } from '../app.routes';
import { Agence } from './agence';

describe('Agence', () => {
  let fixture: ComponentFixture<Agence>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Agence],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(Agence);
    fixture.detectChanges();
  });

  it('renders the agency page and its content sections', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('#hero-title')?.textContent).toContain('Innovation utile');
    expect(page.querySelectorAll('.expertise-card')).toHaveLength(4);
    expect(page.querySelectorAll('.figure-card')).toHaveLength(4);
    expect(page.querySelector('.site-footer')).toBeTruthy();
  });

  it('opens and closes the mobile navigation with the button and Escape key', () => {
    const page = fixture.nativeElement as HTMLElement;
    const menuButton = page.querySelector<HTMLButtonElement>('.menu-toggle')!;

    expect(menuButton.getAttribute('aria-expanded')).toBe('false');

    menuButton.click();
    fixture.detectChanges();
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');
    expect(page.querySelector('.primary-navigation')?.classList.contains('primary-navigation--open'))
      .toBe(true);

    page.querySelector('.agency-page')?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    fixture.detectChanges();
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(menuButton);
  });

  it('links to the existing IA, academy and news pages and keeps unfinished sections non-interactive', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('.primary-navigation a[href="/oiaomcp"]')).toBeTruthy();
    expect(page.querySelector('.primary-navigation a[href="/academie"]')).toBeTruthy();
    expect(page.querySelector('.primary-navigation a[href="/actualites"]')).toBeTruthy();
    expect(page.querySelectorAll('.primary-navigation .navigation-unavailable')).toHaveLength(1);
  });
});
