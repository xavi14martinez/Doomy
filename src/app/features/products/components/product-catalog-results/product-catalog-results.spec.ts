import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';

import type { Product } from '../../models/product';
import { ProductCatalogResults } from './product-catalog-results';

describe('ProductCatalogResults', () => {
  const products: Product[] = [
    {
      id: 1,
      title: 'Test Product',
      description: 'A product for testing',
      category: 'beauty',
      price: 19.99,
      stock: 10,
      thumbnail: 'https://example.com/product.jpg',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCatalogResults],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(ProductCatalogResults);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the loader while the initial products are loading', () => {
    const fixture = TestBed.createComponent(ProductCatalogResults);

    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Cargando productos...');
  });

  it('should display the error state', () => {
    const fixture = TestBed.createComponent(ProductCatalogResults);

    fixture.componentRef.setInput('error', 'No se pudieron cargar los productos.');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No se pudieron cargar los productos.');
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeTruthy();
  });

  it('should display the empty state when there are no products', () => {
    const fixture = TestBed.createComponent(ProductCatalogResults);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No hay productos disponibles.');
  });

  it('should display a search-specific empty state', () => {
    const fixture = TestBed.createComponent(ProductCatalogResults);

    fixture.componentRef.setInput('searchTerm', 'phone');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No hay resultados para tu búsqueda.');
  });

  it('should display the products returned by the parent', () => {
    const fixture = TestBed.createComponent(ProductCatalogResults);

    fixture.componentRef.setInput('products', products);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Test Product');
    expect(fixture.nativeElement.textContent).toContain('19.99');
  });

  it('should apply the grid layout when the grid view is selected', () => {
    const fixture = TestBed.createComponent(ProductCatalogResults);

    fixture.componentRef.setInput('products', products);
    fixture.componentRef.setInput('viewMode', 'grid');
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('.product-catalog-results__items--grid'),
    ).toBeTruthy();
  });

  it('should keep displaying products while a new request is loading', () => {
    const fixture = TestBed.createComponent(ProductCatalogResults);

    fixture.componentRef.setInput('products', products);
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Test Product');
    expect(
      fixture.nativeElement.querySelector('.product-catalog-results__items--updating'),
    ).toBeTruthy();
  });
});
