import { TestBed } from '@angular/core/testing';

import type { Product } from '../../models/product';
import { ProductComparisonTable } from './product-comparison-table';

describe('ProductComparisonTable', () => {
  const firstProduct: Product = {
    id: 1,
    title: 'First product',
    description: 'First description',
    category: 'beauty',
    price: 19.99,
    stock: 10,
    thumbnail: 'https://example.com/first.jpg',
    brand: 'Brand A',
    rating: 4.5,
    discountPercentage: 10,
    weight: 100,
    dimensions: {
      width: 10,
      height: 20,
      depth: 5,
    },
    warrantyInformation: '2 years',
    shippingInformation: 'Ships in 2 days',
    returnPolicy: '30 days',
  };

  const secondProduct: Product = {
    id: 2,
    title: 'Second product',
    description: 'Second description',
    category: 'beauty',
    price: 29.99,
    stock: 5,
    thumbnail: 'https://example.com/second.jpg',
    brand: 'Brand B',
    rating: 4.8,
    discountPercentage: 15,
    weight: 200,
    dimensions: {
      width: 15,
      height: 25,
      depth: 10,
    },
    warrantyInformation: '3 years',
    shippingInformation: 'Ships in 3 days',
    returnPolicy: '60 days',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductComparisonTable],
    }).compileComponents();
  });

  function createComponent() {
    const fixture = TestBed.createComponent(ProductComparisonTable);

    fixture.componentRef.setInput('firstProduct', firstProduct);
    fixture.componentRef.setInput('secondProduct', secondProduct);
    fixture.detectChanges();

    return fixture;
  }

  it('should display both product names in the table header', () => {
    const fixture = createComponent();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('First product');
    expect(element.textContent).toContain('Second product');
  });

  it('should display the product specifications', () => {
    const fixture = createComponent();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Precio');
    expect(element.textContent).toContain('Descuento');
    expect(element.textContent).toContain('Valoración');
    expect(element.textContent).toContain('Stock');
    expect(element.textContent).toContain('Marca');
    expect(element.textContent).toContain('Peso');
    expect(element.textContent).toContain('Dimensiones');
    expect(element.textContent).toContain('Garantía');
    expect(element.textContent).toContain('Envío');
    expect(element.textContent).toContain('Devoluciones');
  });

  it('should display dimensions for both products', () => {
    const fixture = createComponent();

    expect(fixture.nativeElement.textContent).toContain('10 × 20 × 5 cm');
    expect(fixture.nativeElement.textContent).toContain('15 × 25 × 10 cm');
  });

  it('should display unavailable information when optional data is missing', () => {
    const fixture = TestBed.createComponent(ProductComparisonTable);

    const productWithoutSpecifications: Product = {
      id: 3,
      title: 'Product without specifications',
      description: 'Description',
      category: 'beauty',
      price: 15,
      stock: 0,
      thumbnail: 'https://example.com/empty.jpg',
    };

    fixture.componentRef.setInput('firstProduct', productWithoutSpecifications);
    fixture.componentRef.setInput('secondProduct', secondProduct);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('No disponible');
  });
});
