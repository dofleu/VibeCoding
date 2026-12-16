import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Teamadmin } from './teamadmin';

describe('Teamadmin', () => {
  let component: Teamadmin;
  let fixture: ComponentFixture<Teamadmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Teamadmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Teamadmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
