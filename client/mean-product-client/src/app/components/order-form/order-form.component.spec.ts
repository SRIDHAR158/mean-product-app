import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { of } from 'rxjs';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { OrderFormComponent } from './order-form.component';
import { OrderService } from '../../services/order.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('OrderFormComponent', () => {
  let component: OrderFormComponent;
  let fixture: ComponentFixture<OrderFormComponent>;
  let orderServiceSpy: jasmine.SpyObj<OrderService>;
  let routerSpy = { navigate: jasmine.createSpy('navigate') };
  let httpMock: HttpTestingController;

  const mockOrder = {
    _id: '1',
    userId: 1,
    productIds: ['p1', 'p2'],
    totalAmount: 500
  };

  beforeEach(() => {
    orderServiceSpy = jasmine.createSpyObj('OrderService', [
      'getOrderById',
      'createOrder',
      'updateOrder'
    ]);

    TestBed.configureTestingModule({
      declarations: [OrderFormComponent],
      imports: [ReactiveFormsModule, HttpClientTestingModule],
      providers: [
        FormBuilder,
        { provide: OrderService, useValue: orderServiceSpy },
        { provide: Router, useValue: routerSpy },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { params: {} } } // default add mode
        }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });

    fixture = TestBed.createComponent(OrderFormComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should create', fakeAsync(() => {
    fixture.detectChanges();

    // mock users API
    httpMock.expectOne('http://localhost:3000/api/users')
      .flush([{ id: 1, name: 'User1' }]);

    // mock products API
    httpMock.expectOne('http://localhost:3000/api/products')
      .flush([{ _id: 'p1', name: 'Product1' }]);

    tick();
    expect(component).toBeTruthy();
  }));

  it('should call createOrder on submit (add mode)', fakeAsync(() => {
    fixture.detectChanges();

    httpMock.expectOne('http://localhost:3000/api/users').flush([]);
    httpMock.expectOne('http://localhost:3000/api/products').flush([]);

    tick();

    component.orderForm.setValue({
      userId: 1,
      productIds: ['p1'],
      totalAmount: 200
    });

    orderServiceSpy.createOrder.and.returnValue(of({}));

    component.onSubmit();

    expect(orderServiceSpy.createOrder)
      .toHaveBeenCalledWith(component.orderForm.value);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/dashboard/orders']);
  }));

  it('should load order in edit mode', fakeAsync(() => {
    // set route param id
    const route = TestBed.inject(ActivatedRoute) as any;
    route.snapshot.params['id'] = '1';

    orderServiceSpy.getOrderById.and.returnValue(of(mockOrder));

    fixture.detectChanges();

    httpMock.expectOne('http://localhost:3000/api/users').flush([]);
    httpMock.expectOne('http://localhost:3000/api/products').flush([]);

    tick();

    expect(orderServiceSpy.getOrderById).toHaveBeenCalledWith('1');
    expect(component.orderForm.value.userId).toBe(1);
    expect(component.orderForm.value.productIds).toEqual(['p1', 'p2']);
  }));

  it('should call updateOrder on submit (edit mode)', fakeAsync(() => {
    const route = TestBed.inject(ActivatedRoute) as any;
    route.snapshot.params['id'] = '1';

    orderServiceSpy.getOrderById.and.returnValue(of(mockOrder));
    orderServiceSpy.updateOrder.and.returnValue(of({}));

    fixture.detectChanges();

    httpMock.expectOne('http://localhost:3000/api/users').flush([]);
    httpMock.expectOne('http://localhost:3000/api/products').flush([]);

    tick();

    component.orderForm.setValue({
      userId: 1,
      productIds: ['p1'],
      totalAmount: 300
    });

    component.onSubmit();

    expect(orderServiceSpy.updateOrder)
      .toHaveBeenCalledWith('1', component.orderForm.value);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/dashboard/orders']);
  }));
});