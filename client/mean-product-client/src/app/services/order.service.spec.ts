import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { OrderService } from './order.service';
import { Order } from '../models/order';

describe('OrderService', () => {
  let service: OrderService;
  let httpMock: HttpTestingController;

  const mockOrder: Order = {
    _id: '1',
    orderId: 'ORD001',
    userId: 101,
    productIds: ['p1', 'p2'],
    totalAmount: 500
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [OrderService]
    });

    service = TestBed.inject(OrderService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create an order (POST)', () => {
    service.createOrder(mockOrder).subscribe((res) => {
      expect(res).toEqual(mockOrder);
    });

    const req = httpMock.expectOne('http://localhost:3000/api/orders');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockOrder);
    req.flush(mockOrder);
  });

  it('should fetch all orders (GET)', () => {
    service.getOrders().subscribe((orders: any) => {
      expect(orders.length).toBe(1);
    });

    const req = httpMock.expectOne('http://localhost:3000/api/orders');
    expect(req.request.method).toBe('GET');
    req.flush([mockOrder]);
  });

  it('should fetch order by id (GET)', () => {
    service.getOrderById('1').subscribe((order) => {
      expect(order._id).toBe('1');
      expect(order.totalAmount).toBe(500);
    });

    const req = httpMock.expectOne('http://localhost:3000/api/orders/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockOrder);
  });

  it('should update an order (PUT)', () => {
    const updatedOrder: Partial<Order> = {
      totalAmount: 600
    };

    service.updateOrder('1', updatedOrder).subscribe((res) => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:3000/api/orders/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedOrder);
    req.flush({ message: 'Order updated' });
  });

  it('should delete an order (DELETE)', () => {
    service.deleteOrder('1').subscribe((res) => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:3000/api/orders/1');
    expect(req.request.method).toBe('DELETE');
    req.flush({ message: 'Order deleted' });
  });
});