import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { LoginComponent } from './login.component';
import { AuthService } from '../../services/auth.service';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let router: Router;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['login', 'saveToken', 'saveUser']);

    await TestBed.configureTestingModule({
      declarations: [LoginComponent],
      imports: [
        ReactiveFormsModule,
        FormsModule,
        RouterTestingModule,
        HttpClientTestingModule
      ],
      providers: [
        { provide: AuthService, useValue: authServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);

    spyOn(router, 'navigate'); // spy navigation
    fixture.detectChanges();
  });

  it('should create login component', () => {
    expect(component).toBeTruthy();
  });

  it('should call authService.login on submit', () => {
    component.loginForm.setValue({
      username: 'test',
      password: '123456'
    });

    authServiceSpy.login.and.returnValue(of({ token: 'fake-token' }));

    component.onSubmit();

    expect(authServiceSpy.login).toHaveBeenCalledWith({
      username: 'test',
      password: '123456'
    });
  });

  it('should navigate to dashboard on successful login', () => {
    component.loginForm.setValue({
      username: 'test',
      password: '123456'
    });

    authServiceSpy.login.and.returnValue(
      of({
        token: 'fake-token',
        user: { username: 'test' },
        message: 'Login successful'
      })
    );

    component.onSubmit();

    expect(authServiceSpy.saveToken).toHaveBeenCalledWith('fake-token');
    expect(authServiceSpy.saveUser).toHaveBeenCalledWith({ username: 'test' });
    expect(router.navigate).toHaveBeenCalledWith(['/dashboard']);
  });

  it('should show error message on login failure', () => {
    component.loginForm.setValue({
      username: 'wrong',
      password: 'wrong123'
    });

    const errorResponse = {
      error: { message: 'Invalid credentials' }
    };

    authServiceSpy.login.and.returnValue(
      throwError(() => errorResponse)
    );

    component.onSubmit();

    expect(component.error).toBe('Invalid credentials');
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('should not call login if form is invalid', () => {
    component.loginForm.setValue({
      username: '',
      password: ''
    });

    component.onSubmit();

    expect(authServiceSpy.login).not.toHaveBeenCalled();
  });


});