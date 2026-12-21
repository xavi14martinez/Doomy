import { ComponentFixture, TestBed } from '@angular/core/testing';

import type { ProductDetail } from '../../models/product';
import { ProductGallery } from './product-gallery';

describe('ProductGallery', () => {
  let fixture: ComponentFixture<ProductGallery>;

  const product: ProductDetail = {
    id: 1,
    title: 'Test Product',
    description: 'Product description',
    category: 'beauty',
    price: 19.99,
    stock: 10,
    thumbnail: 'https://example.com/thumbnail.jpg',
    brand: 'Test Brand',
    sku: 'TEST-001',
    rating: 4.5,
    discountPercentage: 10,
    tags: [],
    images: ['https://example.com/image-1.jpg', 'https://example.com/image-2.jpg'],
    warrantyInformation: 'Two years',
    shippingInformation: 'Ships in two days',
    availabilityStatus: 'In Stock',
    returnPolicy: '30 days',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductGallery],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductGallery);
    fixture.componentRef.setInput('product', product);
    fixture.detectChanges();
  });

  it('should display the product thumbnail initially', () => {
    const image: HTMLImageElement = fixture.nativeElement.querySelector('.product-gallery__image');

    expect(image.src).toBe(product.thumbnail);
  });

  it('should display additional image thumbnails', () => {
    expect(fixture.nativeElement.querySelectorAll('.product-gallery__thumb-button')).toHaveLength(
      2,
    );
  });

  it('should emit the selected image URL', () => {
    const selectedImage = vi.fn();
    fixture.componentInstance.imageSelected.subscribe(selectedImage);

    const button: HTMLButtonElement = fixture.nativeElement.querySelectorAll(
      '.product-gallery__thumb-button',
    )[1];

    button.click();

    expect(selectedImage).toHaveBeenCalledWith(product.images[1]);
  });

  it('should display the selected image', () => {
    fixture.componentRef.setInput('selectedImage', product.images[1]);
    fixture.detectChanges();

    const image: HTMLImageElement = fixture.nativeElement.querySelector('.product-gallery__image');

    expect(image.src).toBe(product.images[1]);
  });
});
