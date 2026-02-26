import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { of } from 'rxjs';

import { ProductFormComponent } from './product-form.component';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Product } from 'src/app/models/product';

describe('ProductFormComponent', () => {
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;
  let productServiceSpy: jasmine.SpyObj<ProductService>;
  let routerSpy = { navigate: jasmine.createSpy('navigate') };

  const mockProduct: Product = {
    _id: '1',
    name: 'Test Product',
    price: 100,
    description: 'Test Desc'
  };

  beforeEach(() => {
    productServiceSpy = jasmine.createSpyObj('ProductService', [
      'getProductById',
      'createProduct',
      'updateProduct'
    ]);

    TestBed.configureTestingModule({
      declarations: [ProductFormComponent],
      imports: [ReactiveFormsModule],
      providers: [
        FormBuilder,
        { provide: ProductService, useValue: productServiceSpy },
        { provide: Router, useValue: routerSpy },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { params: {} } } // default = add mode
        }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });

    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should call createProduct on submit (add mode)', () => {
    fixture.detectChanges(); // triggers ngOnInit

    component.productForm.setValue({
      name: 'New Product',
      price: 200,
      description: 'New Desc'
    });

    productServiceSpy.createProduct.and.returnValue(of(mockProduct));

    component.onSubmit();

    expect(productServiceSpy.createProduct).toHaveBeenCalledWith(component.productForm.value);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/dashboard/products']);
  });

  it('should load product in edit mode', () => {
    // override route param to simulate edit mode
    const route = TestBed.inject(ActivatedRoute) as any;
    route.snapshot.params['id'] = '1';

    productServiceSpy.getProductById.and.returnValue(of(mockProduct));

    fixture.detectChanges(); // triggers ngOnInit

    expect(productServiceSpy.getProductById).toHaveBeenCalledWith('1');
    expect(component.productForm.value.name).toBe('Test Product');
  });

  it('should call updateProduct on submit (edit mode)', () => {
    const route = TestBed.inject(ActivatedRoute) as any;
    route.snapshot.params['id'] = '1';

    productServiceSpy.getProductById.and.returnValue(of(mockProduct));
    productServiceSpy.updateProduct.and.returnValue(of(mockProduct));

    fixture.detectChanges(); // ngOnInit with edit mode

    component.productForm.setValue({
      name: 'Updated Product',
      price: 300,
      description: 'Updated Desc'
    });

    component.onSubmit();

    expect(productServiceSpy.updateProduct)
      .toHaveBeenCalledWith('1', component.productForm.value);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/dashboard/products']);
  });
});