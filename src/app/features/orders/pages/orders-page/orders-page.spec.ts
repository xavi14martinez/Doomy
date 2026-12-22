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

  function createOrder(productOverrides: Partial<Product> = {}, quantity = 1) {
    const order = orderService.createOrder(
      [{ product: createProduct(productOverrides), quantity }],
      address,
    );

    if (!order) {
      throw new Error('The test order could not be created.');
    }

    return order;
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

    expect(link.getAttribute('href')).toBe('/catalog');
  });

  it('should display orders through order cards', () => {
    createOrder({}, 2);
    fixture.detectChanges();

    const content = fixture.nativeElement.textContent;

    expect(content).toContain('Mis pedidos');
    expect(content).toContain('Test Smartphone');
    expect(content).toContain('Cantidad: 2');
    expect(fixture.nativeElement.querySelectorAll('app-order-card')).toHaveLength(1);
  });

  it('should display the purchase summary', () => {
    createOrder({}, 2);
    fixture.detectChanges();

    const content = fixture.nativeElement.textContent;

    expect(content).toContain('Pedidos realizados');
    expect(content).toContain('Total acumulado');
    expect(content).toContain('Pedidos entregados');
    expect(content).toContain('$999.98');
  });

  it('should display the order status and delivery location', () => {
    createOrder();
    fixture.detectChanges();

    const content = fixture.nativeElement.textContent;

    expect(content).toContain('En preparación');
    expect(content).toContain('Barcelona');
  });

  it('should link each order to its detail page', () => {
    const order = createOrder();
    fixture.detectChanges();

    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('.order-card__footer a');

    expect(link.getAttribute('href')).toBe(`/orders/${order.id}`);
  });

  it('should display the total number of orders', () => {
    createOrder();
    createOrder({ id: 2, title: 'Test Laptop' });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('2 pedidos');
    expect(fixture.nativeElement.querySelectorAll('app-order-card')).toHaveLength(2);
  });

  it('should filter orders by product name', () => {
    createOrder({ title: 'Smartphone Alpha' });
    createOrder({ id: 2, title: 'Laptop Beta' });
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector(
      '.order-history-filters__search input',
    );

    input.value = 'laptop';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-order-card')).toHaveLength(1);
    expect(fixture.nativeElement.textContent).toContain('Laptop Beta');
    expect(fixture.nativeElement.textContent).not.toContain('Smartphone Alpha');
  });

  it('should search without distinguishing accents', () => {
    createOrder({ title: 'Cámara digital' });
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector(
      '.order-history-filters__search input',
    );

    input.value = 'camara';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-order-card')).toHaveLength(1);
  });

  it('should filter orders by status', () => {
    const first = createOrder();
    const second = createOrder({ id: 2, title: 'Test Laptop' });

    localStorage.setItem(
      'doomy-orders',
      JSON.stringify([
        { ...first, status: 'processing' },
        { ...second, status: 'delivered' },
      ]),
    );

    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      imports: [OrdersPage],
      providers: [provideRouter([])],
    });

    orderService = TestBed.inject(OrderService);
    fixture = TestBed.createComponent(OrdersPage);
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.order-history-filters select',
    );

    select.value = 'delivered';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-order-card')).toHaveLength(1);
    expect(fixture.nativeElement.textContent).toContain('Test Laptop');
  });

  it('should sort orders by total amount', () => {
    createOrder({ price: 100 });
    createOrder({ id: 2, title: 'Expensive Product', price: 900 });
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelectorAll(
      '.order-history-filters select',
    )[1];

    select.value = 'total-desc';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('app-order-card');

    expect(cards[0].textContent).toContain('Expensive Product');
  });

  it('should clear active filters', () => {
    createOrder();
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector(
      '.order-history-filters__search input',
    );

    input.value = 'does-not-exist';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-order-card')).toHaveLength(0);

    const resetButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.orders-page__filtered-empty button',
    );

    resetButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-order-card')).toHaveLength(1);
  });

  it('should show an empty result message when filters match no orders', () => {
    createOrder();
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector(
      '.order-history-filters__search input',
    );

    input.value = 'not-found';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No se han encontrado pedidos');
    expect(fixture.nativeElement.querySelectorAll('app-order-card')).toHaveLength(0);
  });

  it('should paginate when more than six orders exist', () => {
    for (let index = 1; index <= 7; index += 1) {
      createOrder({
        id: index,
        title: `Product ${index}`,
      });
    }

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-order-card')).toHaveLength(6);
    expect(fixture.nativeElement.textContent).toContain('Página 1 de 2');

    const nextButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.orders-page__pagination button:last-child',
    );

    nextButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-order-card')).toHaveLength(1);
    expect(fixture.nativeElement.textContent).toContain('Página 2 de 2');
  });

  it('should reset pagination when the search changes', () => {
    for (let index = 1; index <= 7; index += 1) {
      createOrder({
        id: index,
        title: `Product ${index}`,
      });
    }

    fixture.detectChanges();

    const nextButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.orders-page__pagination button:last-child',
    );

    nextButton.click();
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector(
      '.order-history-filters__search input',
    );

    input.value = 'Product 1';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-order-card')).toHaveLength(1);
    expect(fixture.nativeElement.textContent).toContain('Mostrando 1–1 de 1');
    expect(fixture.nativeElement.querySelector('.orders-page__pagination')).toBeNull();
  });
});
