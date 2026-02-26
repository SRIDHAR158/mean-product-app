import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { Product } from '../models/product';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  const mockProduct: Product = {
    _id: '1',
    name: 'Test Product',
    price: 100,
    description: 'Test description'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });

    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensures no pending requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all products (GET)', () => {
    service.getProducts().subscribe((products) => {
      expect(products.length).toBe(1);
      expect(products[0].name).toBe('Test Product');
    });

    const req = httpMock.expectOne('http://localhost:3000/api/products');
    expect(req.request.method).toBe('GET');
    req.flush([mockProduct]);
  });

  it('should fetch product by id (GET)', () => {
    service.getProductById('1').subscribe((product) => {
      expect(product._id).toBe('1');
    });

    const req = httpMock.expectOne('http://localhost:3000/api/products/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockProduct);
  });

  it('should create a product (POST)', () => {
    service.createProduct(mockProduct).subscribe((product) => {
      expect(product.name).toBe('Test Product');
    });

    const req = httpMock.expectOne('http://localhost:3000/api/products');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockProduct);
    req.flush(mockProduct);
  });

  it('should update a product (PUT)', () => {
    service.updateProduct('1', mockProduct).subscribe((product) => {
      expect(product.price).toBe(100);
    });

    const req = httpMock.expectOne('http://localhost:3000/api/products/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(mockProduct);
    req.flush(mockProduct);
  });

  it('should delete a product (DELETE)', () => {
    service.deleteProduct('1').subscribe((res) => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:3000/api/products/1');
    expect(req.request.method).toBe('DELETE');
    req.flush({ message: 'Deleted' });
  });
});
