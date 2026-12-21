import { CurrencyPipe, DatePipe } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { vi } from 'vitest';

import type { Product } from '../../../products/models/product';
import type { CartItem } from '../../../cart/models/cart-item';
import type { Order, ShippingAddress } from '../../models/order';
import { OrderInvoiceService } from '../../services/order-invoice.service';
import { OrderService } from '../../services/order.service';
import { OrderDetailPage } from './order-detail-page';

describe('OrderDetailPage', () => {
  let routeParams: BehaviorSubject<ReturnType<typeof convertToParamMap>>;
  let orderService: OrderService;

  const downloadInvoice = vi.fn();

  const address: ShippingAddress = {
    fullName: 'Alex Morgan',
    street: '123 Demo Street',
    city: 'Barcelona',
    postalCode: '08001',
    province: 'Barcelona',
    phone: '600123456',
  };

  /** Creates a product fixture for order detail tests. */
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

  /** Creates a cart item fixture for order detail tests. */
  function createCartItem(productOverrides: Partial<Product> = {}, quantity = 1): CartItem {
    return {
      product: createProduct(productOverrides),
      quantity,
    };
  }

  /** Creates an order using the real order service. */
  function createTestOrder(): Order {
    const order = orderService.createOrder([createCartItem({}, 2)], address);

    if (!order) {
      throw new Error('The test order could not be created.');
    }

    return order;
  }

  beforeEach(async () => {
    routeParams = new BehaviorSubject(convertToParamMap({ id: 'DMY-TEST-12345' }));

    downloadInvoice.mockReset();

    await TestBed.configureTestingModule({
      imports: [OrderDetailPage, CurrencyPipe, DatePipe],
      providers: [
        OrderService,
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: routeParams.asObservable(),
          },
        },
        {
          provide: OrderInvoiceService,
          useValue: {
            downloadInvoice,
          },
        },
      ],
    }).compileComponents();

    orderService = TestBed.inject(OrderService);
  });

  afterEach(() => {
    routeParams.complete();
  });

  it('should create the component', () => {
    const order = createTestOrder();
    routeParams.next(convertToParamMap({ id: order.id }));

    const fixture = TestBed.createComponent(OrderDetailPage);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain(order.id);
  });

  it('should display the order information', () => {
    const order = createTestOrder();
    routeParams.next(convertToParamMap({ id: order.id }));

    const fixture = TestBed.createComponent(OrderDetailPage);
    fixture.detectChanges();

    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain(order.id);
    expect(content).toContain('Test Smartphone');
    expect(content).toContain('Alex Morgan');
    expect(content).toContain('123 Demo Street');
    expect(content).toContain('Barcelona');
    expect(content).toContain('08001');
  });

  it('should display the order totals', () => {
    const order = createTestOrder();
    routeParams.next(convertToParamMap({ id: order.id }));

    const fixture = TestBed.createComponent(OrderDetailPage);
    fixture.detectChanges();

    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain('Resumen del pedido');
    expect(content).toContain('Productos');
    expect(content).toContain('Envío');
    expect(content).toContain('Total pagado');
    expect(content).toContain('999.98');
  });

  it('should provide a link back to the order history', () => {
    const order = createTestOrder();
    routeParams.next(convertToParamMap({ id: order.id }));

    const fixture = TestBed.createComponent(OrderDetailPage);
    fixture.detectChanges();

    const backLink = fixture.nativeElement.querySelector(
      'a[href="/orders"]',
    ) as HTMLAnchorElement | null;

    expect(backLink).not.toBeNull();
  });

  it('should download the invoice for the displayed order', () => {
    const order = createTestOrder();
    routeParams.next(convertToParamMap({ id: order.id }));

    const fixture = TestBed.createComponent(OrderDetailPage);
    fixture.detectChanges();

    const downloadButton = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    expect(downloadButton).not.toBeNull();

    downloadButton.click();

    expect(downloadInvoice).toHaveBeenCalledOnce();
    expect(downloadInvoice).toHaveBeenCalledWith(order);
  });

  it('should display the not found state when the order does not exist', () => {
    routeParams.next(convertToParamMap({ id: 'DMY-UNKNOWN-ORDER' }));

    const fixture = TestBed.createComponent(OrderDetailPage);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('no encontrado');

    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain('no encontrado');
  });
});
