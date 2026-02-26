import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';

import { OrderListComponent } from './order-list.component';
import { OrderService } from '../../services/order.service';

describe('OrderListComponent', () => {
  let component: OrderListComponent;
  let fixture: ComponentFixture<OrderListComponent>;
  let orderServiceSpy: jasmine.SpyObj<OrderService>;

  const mockResponse = {
    data: [
      { _id: '1', orderId: 'ORD001', totalAmount: 500 },
      { _id: '2', orderId: 'ORD002', totalAmount: 300 }
    ]
  };

  beforeEach(() => {
    orderServiceSpy = jasmine.createSpyObj('OrderService', ['getOrders', 'deleteOrder']);

    TestBed.configureTestingModule({
      declarations: [OrderListComponent],
      providers: [
        { provide: OrderService, useValue: orderServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });

    fixture = TestBed.createComponent(OrderListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load orders on init', () => {
    orderServiceSpy.getOrders.and.returnValue(of(mockResponse as any));

    component.ngOnInit();

    expect(orderServiceSpy.getOrders).toHaveBeenCalled();
    expect(component.orders.length).toBe(2);
    expect(component.orders[0].orderId).toBe('ORD001');
  });

  it('should delete order and reload list', () => {
    spyOn(window, 'confirm').and.returnValue(true);

    orderServiceSpy.deleteOrder.and.returnValue(of({}));
    orderServiceSpy.getOrders.and.returnValue(of(mockResponse as any));

    component.deleteOrder('1');

    expect(orderServiceSpy.deleteOrder).toHaveBeenCalledWith('1');
    expect(orderServiceSpy.getOrders).toHaveBeenCalled();
  });

  it('should NOT delete if user cancels confirmation', () => {
    spyOn(window, 'confirm').and.returnValue(false);

    component.deleteOrder('1');

    expect(orderServiceSpy.deleteOrder).not.toHaveBeenCalled();
  });
});