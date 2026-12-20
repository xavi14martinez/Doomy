import { TestBed } from '@angular/core/testing';

import { StoreFooter } from './store-footer';

describe('StoreFooter', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreFooter],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(StoreFooter);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the Doomy brand', () => {
    const fixture = TestBed.createComponent(StoreFooter);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('doomy');
  });

  it('should display the marketplace tagline', () => {
    const fixture = TestBed.createComponent(StoreFooter);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Descubre algo nuevo cada día.');
  });

  it('should explain that purchases and payments are simulated', () => {
    const fixture = TestBed.createComponent(StoreFooter);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No se realizan compras ni pagos reales.');
  });
});
