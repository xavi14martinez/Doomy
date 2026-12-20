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

  it('should display the demo notice in Spanish', () => {
    const fixture = TestBed.createComponent(StoreLayout);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Tienda de demostración');
    expect(fixture.nativeElement.textContent).toContain('No se realizan transacciones reales');
  });

  it('should render the router outlet', () => {
    const fixture = TestBed.createComponent(StoreLayout);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('router-outlet')).not.toBeNull();
  });

  it('should render the shared store header', () => {
    const fixture = TestBed.createComponent(StoreLayout);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-store-header')).not.toBeNull();
  });

  it('should render the shared store footer', () => {
    const fixture = TestBed.createComponent(StoreLayout);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-store-footer')).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain('doomy');
  });
});
