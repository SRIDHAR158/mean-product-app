import { TestBed } from '@angular/core/testing';

import { AuthService } from './auth.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('AuthService', () => {
  let service: AuthService;

  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call register API', () => {
    const mockData = { username: 'test', password: '123456' };

    service.register(mockData).subscribe();

    const req = httpMock.expectOne('http://localhost:3000/api/auth/register');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockData);
  });

  it('should call login API', () => {
    const mockData = { username: 'test', password: '123456' };

    service.login(mockData).subscribe();

    const req = httpMock.expectOne('http://localhost:3000/api/auth/login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockData);
  });

  it('should save and get token from localStorage', () => {
    service.saveToken('abc123');
    expect(service.getToken()).toBe('abc123');
  });

  it('should save and get user from localStorage', () => {
    const mockUser = { username: 'john' };
    service.saveUser(mockUser);

    expect(service.getUser()).toEqual(mockUser);
  });

  it('should clear token and user on logout', () => {
    service.saveToken('abc123');
    service.saveUser({ username: 'john' });

    service.logout();

    expect(service.getToken()).toBeNull();
    expect(service.getUser()).toBeNull();
  });

});
