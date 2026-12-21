import { TestBed } from '@angular/core/testing';
import { jsPDF } from 'jspdf';

import type { Product } from '../../products/models/product';
import type { Order, ShippingAddress } from '../models/order';
import { OrderInvoiceService } from './order-invoice.service';

describe('OrderInvoiceService', () => {
  let service: OrderInvoiceService;

  const address: ShippingAddress = {
    fullName: 'Alex Morgan',
    street: '123 Demo Street',
    city: 'Barcelona',
    postalCode: '08001',
    province: 'Barcelona',
    phone: '600123456',
  };

  /** Creates a product fixture for invoice tests. */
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

  /** Creates an order fixture with configurable product lines. */
  function createOrder(itemCount = 1): Order {
    const items = Array.from({ length: itemCount }, (_, index) => ({
      product: createProduct({
        id: index + 1,
        title: `Test Product ${index + 1}`,
      }),
      quantity: 1,
    }));

    const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);

    return {
      id: 'DMY-TEST-12345',
      createdAt: '2026-12-21T00:00:00.000Z',
      status: 'processing',
      items,
      address,
      subtotal,
      shipping: 0,
      total: subtotal,
    };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [OrderInvoiceService],
    });

    service = TestBed.inject(OrderInvoiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a PDF document for an order', () => {
    const document = service.createInvoice(createOrder());

    expect(document).toBeTruthy();
    expect(typeof document.save).toBe('function');
    expect(typeof document.getNumberOfPages).toBe('function');
    expect(document.getNumberOfPages()).toBe(1);
  });

  it('should create additional pages when the invoice contains many products', () => {
    const document = service.createInvoice(createOrder(40));

    expect(document.getNumberOfPages()).toBeGreaterThan(1);
  });

  it('should download the generated invoice with the order identifier', () => {
    const order = createOrder();
    const saveSpy = vi.fn();

    const fakeDocument = {
      save: saveSpy,
    } as unknown as jsPDF;

    vi.spyOn(service, 'createInvoice').mockReturnValue(fakeDocument);

    service.downloadInvoice(order);

    expect(saveSpy).toHaveBeenCalledOnce();
    expect(saveSpy).toHaveBeenCalledWith(`factura-${order.id}.pdf`);
  });
});
