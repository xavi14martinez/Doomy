import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { ProductDetail } from '../../models/product';
import { ProductInformation } from './product-information';

describe('ProductInformation', () => {
  let fixture: ComponentFixture<ProductInformation>;

  const product: ProductDetail = {
    id: 1,
    title: 'Test Product',
    description: 'A product used for testing.',
    category: 'beauty',
    price: 19.99,
    stock: 10,
    thumbnail: 'https://example.com/thumbnail.jpg',
    brand: 'Test Brand',
    sku: 'TEST-001',
    rating: 4.5,
    discountPercentage: 10,
    tags: ['beauty', 'skincare'],
    images: [],
    warrantyInformation: 'Two years warranty',
    shippingInformation: 'Ships in two days',
    availabilityStatus: 'In Stock',
    returnPolicy: '30 days return policy',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductInformation],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductInformation);
    fixture.componentRef.setInput('product', product);
    fixture.detectChanges();
  });

  it('should display product information', () => {
    expect(fixture.nativeElement.textContent).toContain('Test Product');
    expect(fixture.nativeElement.textContent).toContain('Test Brand');
    expect(fixture.nativeElement.textContent).toContain('TEST-001');
    expect(fixture.nativeElement.textContent).toContain('A product used for testing.');
  });

  it('should display pricing and discount information', () => {
    expect(
      fixture.nativeElement.querySelector('.product-information__price').textContent,
    ).toContain('19.99');
    expect(
      fixture.nativeElement.querySelector('.product-information__discount').textContent,
    ).toContain('10');
  });

  it('should display product tags', () => {
    expect(fixture.nativeElement.querySelectorAll('.product-information__tags li')).toHaveLength(2);
  });

  it('should emit the product when the add-to-cart button is clicked', () => {
    const addToCart = vi.fn();
    fixture.componentInstance.addToCart.subscribe(addToCart);

    fixture.nativeElement.querySelector('.product-information__add-button').click();

    expect(addToCart).toHaveBeenCalledWith(product);
  });

  it('should disable the purchase button when the product is out of stock', () => {
    fixture.componentRef.setInput('product', { ...product, stock: 0 });
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.product-information__add-button',
    );

    expect(button.disabled).toBe(true);
    expect(button.textContent).toContain('Sin stock');
  });

  it('should display cart feedback when provided', () => {
    fixture.componentRef.setInput('cartFeedback', 'Product added to cart.');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Product added to cart.');
    expect(
      fixture.nativeElement.querySelector('.product-information__cart-feedback a'),
    ).not.toBeNull();
  });

  it('should emit the comparison event when clicking the compare button', () => {
    const compareProduct = vi.fn();
    fixture.componentInstance.compareProduct.subscribe(compareProduct);

    fixture.nativeElement.querySelector('.product-information__compare-button').click();

    expect(compareProduct).toHaveBeenCalledOnce();
  });
});
