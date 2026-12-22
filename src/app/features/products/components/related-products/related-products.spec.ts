import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';

import type { Product } from '../../models/product';
import { RelatedProducts } from './related-products';

describe('RelatedProducts', () => {
  const products: Product[] = [
    {
      id: 2,
      title: 'Related product 1',
      description: 'First related product',
      category: 'beauty',
      price: 19.99,
      stock: 5,
      thumbnail: 'https://example.com/product-1.webp',
    },
    {
      id: 3,
      title: 'Related product 2',
      description: 'Second related product',
      category: 'beauty',
      price: 29.99,
      stock: 8,
      thumbnail: 'https://example.com/product-2.webp',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RelatedProducts],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(RelatedProducts);

    fixture.componentRef.setInput('products', products);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the related products', () => {
    const fixture = TestBed.createComponent(RelatedProducts);

    fixture.componentRef.setInput('products', products);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Productos relacionados');
    expect(fixture.nativeElement.textContent).toContain('Related product 1');
    expect(fixture.nativeElement.textContent).toContain('Related product 2');
  });

  it('should render product cards using grid mode', () => {
    const fixture = TestBed.createComponent(RelatedProducts);

    fixture.componentRef.setInput('products', products);
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('app-product-card');

    expect(cards).toHaveLength(2);
    expect(fixture.nativeElement.querySelectorAll('.product-card--grid')).toHaveLength(2);
  });

  it('should provide a link to the catalogue', () => {
    const fixture = TestBed.createComponent(RelatedProducts);

    fixture.componentRef.setInput('products', products);
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector(
      '.related-products__catalog-link',
    ) as HTMLAnchorElement;

    expect(link.getAttribute('href')).toBe('/catalog');
  });
});
