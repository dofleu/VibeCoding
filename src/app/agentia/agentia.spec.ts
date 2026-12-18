import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Agentia } from './agentia';

describe('Agentia', () => {
  let fixture: ComponentFixture<Agentia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Agentia],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Agentia);
    await fixture.whenStable();
  });

  it('should render the IA & Agents page sections', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('h1')?.textContent).toContain('l’IA adoptée');
    expect(page.querySelectorAll('.challenge-card')).toHaveLength(6);
    expect(page.querySelectorAll('.pillar-card')).toHaveLength(3);
    expect(page.querySelectorAll('.timeline-step')).toHaveLength(4);
    expect(page.querySelectorAll('.agent-card')).toHaveLength(6);
    expect(page.querySelectorAll('.team-grid li')).toHaveLength(9);
  });

  it('should open and close the mobile navigation', () => {
    const page = fixture.nativeElement as HTMLElement;
    const toggle = page.querySelector<HTMLButtonElement>('.menu-toggle')!;

    toggle.click();
    fixture.detectChanges();

    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    page.querySelector<HTMLAnchorElement>('.primary-navigation a[href="#equipe"]')!.click();
    fixture.detectChanges();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
});
