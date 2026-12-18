import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
  });

  it('should render the OAIO home sections', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('.primary-navigation a[aria-current="page"]')?.textContent).toContain(
      'Accueil',
    );
    expect(page.querySelector('h1')?.textContent).toContain('par la pratique');
    expect(page.querySelector<HTMLAnchorElement>('.hero__cta')?.getAttribute('href')).toBe(
      '#approche',
    );
    expect(page.querySelector('#approach-title')?.textContent).toContain('claire et progressive');
    expect(page.querySelectorAll('.approach-card')).toHaveLength(4);
    expect(page.querySelectorAll('.client-logo')).toHaveLength(16);
    expect(page.querySelector('.site-footer')).toBeTruthy();
  });

  it('should open and close the mobile navigation', () => {
    const page = fixture.nativeElement as HTMLElement;
    const toggle = page.querySelector<HTMLButtonElement>('.menu-toggle')!;

    toggle.click();
    fixture.detectChanges();

    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(page.querySelector('.primary-navigation')?.classList).toContain(
      'primary-navigation--open',
    );

    page.querySelector<HTMLAnchorElement>('.primary-navigation a[href="#contact"]')!.click();
    fixture.detectChanges();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  it('should let visitors select a hero slide and control its rotation', () => {
    const page = fixture.nativeElement as HTMLElement;
    const slides = page.querySelectorAll<HTMLButtonElement>('.hero__dot');
    const rotationButton = page.querySelector<HTMLButtonElement>('.hero__pause')!;

    expect(slides).toHaveLength(4);
    slides[1].click();
    fixture.detectChanges();

    expect(page.querySelector('h1')?.textContent).toContain('La transformation');
    expect(slides[1].getAttribute('aria-current')).toBe('true');
    expect(rotationButton.getAttribute('aria-label')).toBe('Relancer le carrousel');

    slides[2].click();
    fixture.detectChanges();

    expect(page.querySelector<HTMLAnchorElement>('.hero__cta')?.getAttribute('href')).toBe(
      '/academie',
    );

    rotationButton.click();
    fixture.detectChanges();

    expect(rotationButton.getAttribute('aria-label')).toBe('Mettre le carrousel en pause');
  });

  it('should allow pausing the client logo carousel', () => {
    const page = fixture.nativeElement as HTMLElement;
    const toggle = page.querySelector<HTMLButtonElement>('.carousel-toggle')!;
    const track = page.querySelector('.client-carousel__track')!;

    toggle.click();
    fixture.detectChanges();

    expect(track.classList).toContain('client-carousel__track--paused');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
  });
});
