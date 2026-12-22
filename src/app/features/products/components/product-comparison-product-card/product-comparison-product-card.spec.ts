import { TestBed } from '@angular/core/testing';

import type { Product } from '../../models/product';
import { ProductComparisonProductCard } from './product-comparison-product-card';

describe('ProductComparisonProductCard', () => {
  const product: Product = {
    id: 1,
    title: 'Test product',
    description: 'Test description',
    category: 'beauty',
    price: 19.99,
    stock: 10,
    thumbnail: 'https://example.com/product.jpg',
    brand: 'Test brand',
  };

  const alternative: Product = {
    id: 2,
    title: 'Alternative product',
    description: 'Alternative description',
    category: 'beauty',
    price: 29.99,
    stock: 5,
    thumbnail: 'https://example.com/alternative.jpg',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductComparisonProductCard],
    }).compileComponents();
  });

  function createComponent() {
    const fixture = TestBed.createComponent(ProductComparisonProductCard);

    fixture.componentRef.setInput('product', product);
    fixture.componentRef.setInput('label', 'Producto seleccionado');
    fixture.detectChanges();

    return fixture;
  }

  it('should display the product information', () => {
    const fixture = createComponent();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Producto seleccionado');
    expect(element.textContent).toContain('Test product');
    expect(element.textContent).toContain('Test brand');
    expect(element.querySelector('img')?.getAttribute('src')).toBe(product.thumbnail);
  });

  it('should not display the selector by default', () => {
    const fixture = createComponent();

    expect(fixture.nativeElement.querySelector('select')).toBeNull();
  });

  it('should display available alternatives when selectable', () => {
    const fixture = createComponent();

    fixture.componentRef.setInput('selectable', true);
    fixture.componentRef.setInput('candidates', [alternative]);
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector('select');

    expect(select).not.toBeNull();
    expect(select.textContent).toContain('Alternative product');
    expect(select.value).toBe('2');
  });

  it('should emit the selected product ID', () => {
    const fixture = createComponent();
    const productSelected = vi.fn();

    fixture.componentRef.setInput('selectable', true);
    fixture.componentRef.setInput('candidates', [product, alternative]);
    fixture.detectChanges();

    fixture.componentInstance.productSelected.subscribe(productSelected);

    const select: HTMLSelectElement = fixture.nativeElement.querySelector('select');

    select.value = '2';
    select.dispatchEvent(new Event('change'));

    expect(productSelected).toHaveBeenCalledWith(2);
  });
});
