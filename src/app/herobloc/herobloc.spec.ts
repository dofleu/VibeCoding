import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeroBloc } from './herobloc';

describe('HeroBloc', () => {
  let component: HeroBloc;
  let fixture: ComponentFixture<HeroBloc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroBloc],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroBloc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display default title', () => {
    const titleElement = fixture.nativeElement.querySelector('.herobloc-title');
    expect(titleElement.textContent).toContain('Welcome');
  });

  it('should display custom title', () => {
    component.title = 'My Custom Title';
    fixture.detectChanges();
    const titleElement = fixture.nativeElement.querySelector('.herobloc-title');
    expect(titleElement.textContent).toContain('My Custom Title');
  });

  it('should display default subtitle', () => {
    const subtitleElement = fixture.nativeElement.querySelector(
      '.herobloc-subtitle'
    );
    expect(subtitleElement.textContent).toContain(
      'Create your next amazing project'
    );
  });

  it('should display custom subtitle', () => {
    component.subtitle = 'My Custom Subtitle';
    fixture.detectChanges();
    const subtitleElement = fixture.nativeElement.querySelector(
      '.herobloc-subtitle'
    );
    expect(subtitleElement.textContent).toContain('My Custom Subtitle');
  });

  it('should have correct CTA text', () => {
    const ctaElement = fixture.nativeElement.querySelector('.herobloc-cta');
    expect(ctaElement.textContent).toContain('Get Started');
  });

  it('should have correct CTA link', () => {
    const ctaElement = fixture.nativeElement.querySelector('.herobloc-cta');
    expect(ctaElement.getAttribute('href')).toBe('#');
  });

  it('should apply background color', () => {
    component.backgroundColor = '#ff0000';
    fixture.detectChanges();
    const herobloc = fixture.nativeElement.querySelector('.herobloc');
    expect(herobloc.style.backgroundColor).toBe('rgb(255, 0, 0)');
  });
});
