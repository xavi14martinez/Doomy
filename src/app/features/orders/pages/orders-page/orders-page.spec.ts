import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import type { Product } from '../../../products/models/product';
import type { ShippingAddress } from '../../models/order';
import { OrderService } from '../../services/order.service';
import { OrdersPage } from './orders-page';

describe('OrdersPage', () => {
  let fixture: ComponentFixture<OrdersPage>;
  let orderService: OrderService;

  const address: ShippingAddress = {
    fullName: 'Alex Morgan',
    street: '123 Demo Street',
    city: 'Barcelona',
    postalCode: '08001',
    province: 'Barcelona',
    phone: '600123456',
  };

  /** Creates a product fixture for order history tests. */
  function createProduct(overrides: Partial<Product> = {}): Product {
    return {
      id: 1,
      title: 'Test Smartphone',
      description: 'A smartphone for testing purposes.',
      category: 'smartphones',
      price: 499.99,
      stock: 10,
      thumbnail: 'https://example.com/smartphone.jpg',
      ...overrides,
    };
  }

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [OrdersPage],
      providers: [provideRouter([])],
    }).compileComponents();

    orderService = TestBed.inject(OrderService);
    fixture = TestBed.createComponent(OrdersPage);
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display an empty state when there are no orders', () => {
    expect(fixture.nativeElement.textContent).toContain('Todavía no tienes pedidos');
    expect(fixture.nativeElement.querySelector('.orders-page__empty')).not.toBeNull();
  });

  it('should provide a link to the catalogue in the empty state', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('.orders-page__empty a');

    expect(link).not.toBeNull();
    expect(link.getAttribute('href')).toBe('/catalog');
  });

  it('should display the customers orders and their products', () => {
    orderService.createOrder(
      [
        {
          product: createProduct(),
          quantity: 2,
        },
      ],
      address,
    );

    fixture.detectChanges();

    const content = fixture.nativeElement.textContent;

    expect(content).toContain('Mis pedidos');
    expect(content).toContain('Test Smartphone');
    expect(content).toContain('DMY-');
    expect(content).toContain('Cantidad: 2');
  });

  it('should display the order status and delivery location', () => {
    orderService.createOrder(
      [
        {
          product: createProduct(),
          quantity: 1,
        },
      ],
      address,
    );

    fixture.detectChanges();

    const content = fixture.nativeElement.textContent;

    expect(content).toContain('En preparación');
    expect(content).toContain('Barcelona');
  });

  it('should link each order to its detail page', () => {
    const order = orderService.createOrder(
      [
        {
          product: createProduct(),
          quantity: 1,
        },
      ],
      address,
    );

    fixture.detectChanges();

    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('.order-card__footer a');

    expect(link).not.toBeNull();
    expect(link.getAttribute('href')).toBe(`/orders/${order?.id}`);
  });

  it('should display the number of saved orders', () => {
    orderService.createOrder(
      [
        {
          product: createProduct(),
          quantity: 1,
        },
      ],
      address,
    );

    orderService.createOrder(
      [
        {
          product: createProduct({
            id: 2,
            title: 'Test Laptop',
          }),
          quantity: 1,
        },
      ],
      address,
    );

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('2 pedidos');
    expect(fixture.nativeElement.querySelectorAll('.order-card')).toHaveLength(2);
  });
});
