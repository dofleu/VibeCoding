import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeroBlocFigma } from './herobloc-figma';

describe('HeroBlocFigma', () => {
  let component: HeroBlocFigma;
  let fixture: ComponentFixture<HeroBlocFigma>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroBlocFigma],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroBlocFigma);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display custom title', () => {
    component.title = 'Custom Title';
    fixture.detectChanges();
    const titleElement = fixture.nativeElement.querySelector('.title');
    expect(titleElement.textContent).toContain('Custom Title');
  });

  it('should display custom body text', () => {
    component.body = 'Custom body text';
    fixture.detectChanges();
    const bodyElement = fixture.nativeElement.querySelector('.body');
    expect(bodyElement.textContent).toContain('Custom body text');
  });

  it('should display custom price', () => {
    component.price = 99;
    fixture.detectChanges();
    const amountElement = fixture.nativeElement.querySelector('.amount');
    expect(amountElement.textContent).toBe('99');
  });

  it('should display features list', () => {
    component.features = ['Feature 1', 'Feature 2', 'Feature 3'];
    fixture.detectChanges();
    const featureItems = fixture.nativeElement.querySelectorAll('.feature-item');
    expect(featureItems.length).toBe(3);
    expect(featureItems[0].textContent).toContain('Feature 1');
  });

  it('should display card title', () => {
    component.cardTitle = 'Premium Plan';
    fixture.detectChanges();
    const cardTitle = fixture.nativeElement.querySelector('.card-title');
    expect(cardTitle.textContent).toContain('Premium Plan');
  });
});
