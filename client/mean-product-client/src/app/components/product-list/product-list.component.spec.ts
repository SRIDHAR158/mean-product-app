import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { ProductListComponent } from './product-list.component';
import { ProductService } from '../../services/product.service';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Product } from 'src/app/models/product';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;
  let productServiceSpy: jasmine.SpyObj<ProductService>;

  const mockProducts: Product[] = [
    { _id: '1', name: 'Product 1', price: 100, description: 'Desc 1' },
    { _id: '2', name: 'Product 2', price: 200, description: 'Desc 2' }
  ];

  beforeEach(() => {
    productServiceSpy = jasmine.createSpyObj('ProductService', ['getProducts', 'deleteProduct']);

    TestBed.configureTestingModule({
      declarations: [ProductListComponent],
      providers: [
        { provide: ProductService, useValue: productServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });

    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load products on init', () => {
    productServiceSpy.getProducts.and.returnValue(of(mockProducts));

    component.ngOnInit();

    expect(productServiceSpy.getProducts).toHaveBeenCalled();
    expect(component.products.length).toBe(2);
  });

  it('should delete product and reload list', () => {
    productServiceSpy.deleteProduct.and.returnValue(of({}));
    productServiceSpy.getProducts.and.returnValue(of(mockProducts));

    component.deleteProduct('1');

    expect(productServiceSpy.deleteProduct).toHaveBeenCalledWith('1');
    expect(productServiceSpy.getProducts).toHaveBeenCalled();
  });
});