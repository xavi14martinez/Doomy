import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { StoreLayout } from './store-layout';

describe('StoreLayout', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreLayout],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the store brand', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('TechMarket');
  });

  it('should display the main navigation', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('nav')).not.toBeNull();
  });

  it('should display the demo notice', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent.toLowerCase()).toContain('demo');
  });

  it('should render the router outlet', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('router-outlet')).not.toBeNull();
  });

  it('should display the footer', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('footer')).not.toBeNull();
  });
});
