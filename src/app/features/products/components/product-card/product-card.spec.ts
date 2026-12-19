import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';

import { Product } from '../../models/product';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  const product: Product = {
    id: 1,
    title: 'Test Product',
    description: 'A product for testing',
    category: 'beauty',
    price: 19.99,
    stock: 10,
    thumbnail: 'https://example.com/product.jpg',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(ProductCard);

    fixture.componentRef.setInput('product', product);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display product information', () => {
    const fixture = TestBed.createComponent(ProductCard);

    fixture.componentRef.setInput('product', product);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Test Product');
    expect(element.textContent).toContain('A product for testing');
    expect(element.textContent).toContain('beauty');
    expect(element.textContent).toContain('19.99');
    expect(element.textContent).toContain('Stock: 10');
  });

  it('should display an out-of-stock message', () => {
    const fixture = TestBed.createComponent(ProductCard);

    fixture.componentRef.setInput('product', {
      ...product,
      stock: 0,
    });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Sin stock');
  });

  it('should navigate to the product detail page', () => {
    const fixture = TestBed.createComponent(ProductCard);

    fixture.componentRef.setInput('product', product);
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;

    expect(link.getAttribute('href')).toBe('/products/1');
  });
});
